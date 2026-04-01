import { SceneManager } from "./src/scene.js";
import { Globe } from "./src/globe.js";
import { DataBars } from "./src/dataBars.js";
import { Controls } from "./src/controls.js";
import { UIManager } from "./src/ui.js";
import { loadGeoJSON, countryData } from "./src/data.js";

class App {
  constructor() {
    this.sceneManager = null;
    this.globe = null;
    this.dataBars = null;
    this.controls = null;
    this.uiManager = null;
    this.isInitialized = false;

    this.init();
  }

  async init() {
    try {
      const container = document.getElementById("globe-container");

      this.uiManager = new UIManager();
      this.sceneManager = new SceneManager(container);
      this.globe = new Globe(1.5);
      this.dataBars = new DataBars(this.globe.getRadius());

      this.sceneManager.add(this.globe.getGroup());
      this.globe.getGroup().add(this.dataBars.getGroup());

      this.dataBars.createBars();

      const geoJSONData = await loadGeoJSON();
      await this.globe.loadAndDrawCountries(geoJSONData);

      this.controls = new Controls(
        this.sceneManager.getCamera(),
        this.sceneManager.getRenderer(),
        this.globe.getGroup(),
      );

      const barMeshes = this.dataBars.getBars().map((bar) => bar.mesh);
      const countryMeshes = this.globe.getCountryMeshes();
      this.controls.setInteractiveObjects([...barMeshes, ...countryMeshes]);

      this.controls.onHover = (object, point) =>
        this.handleHover(object, point);

      this.uiManager.setDimensionChangeListener((dimension) => {
        this.dataBars.switchDimension(dimension);
      });

      this.setupEventListeners();

      this.isInitialized = true;
      this.uiManager.hideLoading();

      this.startAnimation();
    } catch (error) {
      console.error("初始化失败:", error);
      this.uiManager.hideLoading();
    }
  }

  findCountryByName(name) {
    return countryData.find(
      (c) => c.name === name || c.id === name || c.nameEn === name,
    );
  }

  handleHover(object, point) {
    if (object && object.userData.country) {
      const countryFromGeo = object.userData.country;

      const matchedCountry =
        this.findCountryByName(countryFromGeo.name) ||
        this.findCountryByName(countryFromGeo.id);

      if (matchedCountry) {
        this.dataBars.highlightBar(matchedCountry.id);

        const mouseEvent = this.lastMouseEvent;
        if (mouseEvent) {
          this.uiManager.showTooltip(
            matchedCountry,
            mouseEvent.clientX,
            mouseEvent.clientY,
          );
        }
      } else {
        this.dataBars.resetHighlights();
        this.uiManager.hideTooltip();
      }
    } else {
      this.dataBars.resetHighlights();
      this.uiManager.hideTooltip();
    }
  }

  setupEventListeners() {
    window.addEventListener("mousemove", (event) => {
      this.lastMouseEvent = event;
    });
  }

  startAnimation() {
    this.sceneManager.startAnimation(() => {
      this.update();
    });
  }

  update() {
    if (!this.isInitialized) return;

    if (this.controls) {
      this.controls.update();
    }

    if (this.dataBars) {
      this.dataBars.updateAnimations(0.025);
    }
  }

  dispose() {
    if (this.sceneManager) {
      this.sceneManager.dispose();
    }
    if (this.controls) {
      this.controls.dispose();
    }
  }
}

window.addEventListener("DOMContentLoaded", () => {
  const app = new App();

  window.addEventListener("beforeunload", () => {
    if (app) {
      app.dispose();
    }
  });
});
