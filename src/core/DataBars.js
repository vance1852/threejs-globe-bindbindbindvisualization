import * as THREE from "three";
import { getCountryData } from "../data/countries.js";
import {
  latLngToVector3,
  createScales,
  getHeightScale,
} from "../utils/dataProcessor.js";

export class DataBars {
  constructor(globeRadius) {
    this.globeRadius = globeRadius;
    this.group = new THREE.Group();
    this.bars = [];
    this.currentDimension = "gdp";
    this.scales = createScales();
    this.animationProgress = {};

    this.createBars();
  }

  createBars() {
    const countries = getCountryData();
    const heightScale = getHeightScale(this.currentDimension, this.scales);

    countries.forEach((country) => {
      const position = latLngToVector3(
        country.lat,
        country.lng,
        this.globeRadius,
      );
      const targetHeight = heightScale(country[this.currentDimension]);

      const barGeometry = new THREE.CylinderGeometry(0.015, 0.02, 1, 8);
      const barMaterial = new THREE.MeshPhongMaterial({
        color: this.scales.colorScale(country.density),
        transparent: true,
        opacity: 0.9,
      });

      const bar = new THREE.Mesh(barGeometry, barMaterial);

      const normal = new THREE.Vector3(
        position.x,
        position.y,
        position.z,
      ).normalize();

      bar.position.copy(normal.clone().multiplyScalar(this.globeRadius));
      bar.lookAt(new THREE.Vector3(0, 0, 0));
      bar.rotateX(Math.PI / 2);
      bar.scale.y = 0.01;
      bar.position.add(normal.clone().multiplyScalar(0.005));

      bar.userData = {
        country,
        targetHeight,
        currentHeight: 0.01,
        startHeight: 0.01,
        normal,
      };

      this.animationProgress[country.id] = 0;
      this.bars.push(bar);
      this.group.add(bar);
    });
  }

  updateDimension(dimension) {
    if (this.currentDimension === dimension) return;

    this.currentDimension = dimension;
    const heightScale = getHeightScale(dimension, this.scales);

    this.bars.forEach((bar) => {
      const country = bar.userData.country;
      bar.userData.targetHeight = heightScale(country[dimension]);
      bar.userData.startHeight = bar.userData.currentHeight;
      this.animationProgress[country.id] = 0;
    });
  }

  animate(deltaTime = 0.016) {
    this.bars.forEach((bar) => {
      const countryId = bar.userData.country.id;
      if (this.animationProgress[countryId] < 1) {
        this.animationProgress[countryId] += deltaTime * 2;

        const t = Math.min(this.animationProgress[countryId], 1);
        const easeT = this.easeInOutCubic(t);

        bar.userData.currentHeight =
          bar.userData.startHeight +
          (bar.userData.targetHeight - bar.userData.startHeight) * easeT;

        const newHeight = Math.max(bar.userData.currentHeight, 0.01);
        bar.scale.y = newHeight;

        const normal = bar.userData.normal;
        const basePosition = normal.clone().multiplyScalar(this.globeRadius);
        bar.position.copy(basePosition);
        bar.position.add(normal.clone().multiplyScalar(newHeight / 2));
      }
    });
  }

  easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  getBars() {
    return this.bars;
  }

  getMesh() {
    return this.group;
  }
}
