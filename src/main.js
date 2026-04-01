import { SceneManager } from './modules/sceneManager.js';
import { DataLoader } from './modules/dataLoader.js';
import { Globe } from './modules/globe.js';
import { DataBars } from './modules/dataBars.js';
import { InteractionManager } from './modules/interaction.js';
import { UIManager } from './modules/ui.js';

class App {
  constructor() {
    this.container = document.getElementById('canvas-container');
    this.sceneManager = null;
    this.dataLoader = null;
    this.globe = null;
    this.dataBars = null;
    this.interactionManager = null;
    this.uiManager = null;

    this.init();
  }

  async init() {
    try {
      this.sceneManager = new SceneManager(this.container);
      this.dataLoader = new DataLoader();

      const { countryData } = await this.dataLoader.loadAllData();

      this.globe = new Globe(this.sceneManager, this.dataLoader);

      this.dataBars = new DataBars(
        this.sceneManager, 
        this.dataLoader, 
        this.globe.getGlobeRadius()
      );
      this.dataBars.createBars(countryData);

      this.interactionManager = new InteractionManager(
        this.sceneManager,
        this.dataBars
      );

      this.uiManager = new UIManager((dimension) => {
        this.dataBars.switchDimension(dimension);
      });

      this.setupInteractionHandlers();

      this.uiManager.hideLoading();

      console.log('🌍 3D Globe Visualization initialized successfully!');
    } catch (error) {
      console.error('Error initializing application:', error);
      document.querySelector('.loading-text').textContent = '加载失败，请刷新页面重试';
    }
  }

  setupInteractionHandlers() {
    this.interactionManager.onHover((data, event) => {
      this.uiManager.showTooltip(data, event);
    });

    this.interactionManager.onHoverOut(() => {
      this.uiManager.hideTooltip();
    });

    this.sceneManager.getRenderer().domElement.addEventListener('mousemove', (event) => {
      if (this.interactionManager.hoveredBar) {
        this.uiManager.updateTooltipPosition(event);
      }
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new App();
});