import * as THREE from "three";

export class DataBars {
  constructor(sceneManager, dataLoader, globeRadius) {
    this.sceneManager = sceneManager;
    this.dataLoader = dataLoader;
    this.globeRadius = globeRadius;
    this.bars = new Map();
    this.currentDimension = "gdp";
    this.animationDuration = 800;
    this.instancedBars = null;
    this.barData = [];

    this.barsGroup = new THREE.Group();
    this.sceneManager.addToGlobe(this.barsGroup);
  }

  createBars(countryData) {
    const entries = Object.entries(countryData);
    this.barData = entries.map(([countryId, data]) => ({
      countryId,
      data,
      targetHeight: 0,
      currentHeight: 0,
      startHeight: 0,
      isAnimating: false,
      animationProgress: 1,
      animationStartTime: 0,
    }));

    this.createIndividualBars(entries);

    this.sceneManager.addAnimationCallback(() => this.updateAnimations());
  }

  createIndividualBars(entries) {
    entries.forEach(([countryId, data], index) => {
      const height = this.dataLoader.getHeight(
        data[this.currentDimension],
        this.currentDimension,
      );
      this.barData[index].currentHeight = height;
      this.barData[index].targetHeight = height;

      const color = this.dataLoader.getColor(data.populationDensity);

      const barRadius = 0.018 + Math.min(data.gdp, 5) * 0.004;
      const geometry = new THREE.CylinderGeometry(
        barRadius,
        barRadius * 1.15,
        1,
        5,
      );
      geometry.translate(0, 0.5, 0);

      const material = new THREE.MeshPhongMaterial({
        color: new THREE.Color(color),
        transparent: true,
        opacity: 0.8,
        emissive: new THREE.Color(color),
        emissiveIntensity: 0.15,
      });

      const bar = new THREE.Mesh(geometry, material);

      const position = this.dataLoader.latLngToVector3(
        data.lat,
        data.lng,
        this.globeRadius,
      );
      bar.position.set(position.x, position.y, position.z);

      const direction = new THREE.Vector3(
        position.x,
        position.y,
        position.z,
      ).normalize();
      bar.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction);

      bar.scale.y = height;
      bar.userData = this.barData[index];

      this.bars.set(countryId, bar);
      this.barsGroup.add(bar);
    });
  }

  switchDimension(dimension) {
    if (dimension === this.currentDimension) return;

    this.currentDimension = dimension;

    this.barData.forEach((barInfo, index) => {
      const targetHeight = this.dataLoader.getHeight(
        barInfo.data[dimension],
        dimension,
      );

      barInfo.targetHeight = targetHeight;
      barInfo.startHeight = barInfo.currentHeight;
      barInfo.isAnimating = true;
      barInfo.animationProgress = 0;
      barInfo.animationStartTime = Date.now();
    });
  }

  updateAnimations() {
    const now = Date.now();

    this.barData.forEach((barInfo) => {
      if (!barInfo.isAnimating) return;

      const elapsed = now - barInfo.animationStartTime;
      const progress = Math.min(elapsed / this.animationDuration, 1);

      const easedProgress = this.easeInOutCubic(progress);

      const newHeight =
        barInfo.startHeight +
        (barInfo.targetHeight - barInfo.startHeight) * easedProgress;

      const bar = this.bars.get(barInfo.countryId);
      if (bar) {
        bar.scale.y = newHeight;
      }
      barInfo.currentHeight = newHeight;

      if (progress >= 1) {
        barInfo.isAnimating = false;
        barInfo.animationProgress = 1;
      }
    });
  }

  easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  highlightBar(countryId) {
    const bar = this.bars.get(countryId);
    if (bar) {
      bar.material.emissiveIntensity = 0.5;
      bar.scale.x = bar.scale.z = 1.15;
    }
  }

  unhighlightBar(countryId) {
    const bar = this.bars.get(countryId);
    if (bar) {
      bar.material.emissiveIntensity = 0.15;
      bar.scale.x = bar.scale.z = 1;
    }
  }

  getAllBars() {
    return Array.from(this.bars.values());
  }

  getBar(countryId) {
    return this.bars.get(countryId);
  }
}
