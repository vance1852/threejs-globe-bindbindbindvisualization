import * as THREE from 'three';
import * as d3 from 'd3';
import { Globe } from './globe.js';
import { countryData, getExtent } from './data.js';

export class DataBars {
  constructor(globeRadius) {
    this.globeRadius = globeRadius;
    this.group = new THREE.Group();
    this.bars = [];
    this.currentDimension = 'gdp';
    this.animationProgress = {};
    
    this.heightScale = null;
    this.colorScale = null;
    
    this.initScales();
  }
  
  initScales() {
    const densityExtent = getExtent(countryData, 'populationDensity');
    
    this.colorScale = d3.scaleLinear()
      .domain(densityExtent)
      .range(['#4080ff', '#ff4040'])
      .interpolate(d3.interpolateRgb);
  }
  
  updateHeightScale(dimension) {
    const extent = getExtent(countryData, dimension);
    const maxHeight = 1.5;
    
    this.heightScale = d3.scaleLog()
      .domain([Math.max(extent[0] * 0.1, 1), extent[1]])
      .range([0.1, maxHeight]);
  }
  
  createBars() {
    this.updateHeightScale(this.currentDimension);
    
    countryData.forEach((country, index) => {
      const bar = this.createBar(country, index);
      this.bars.push(bar);
      this.group.add(bar.mesh);
      this.animationProgress[country.id] = 1;
    });
  }
  
  createBar(country, index) {
    const baseRadius = this.globeRadius;
    const height = this.heightScale(country[this.currentDimension]);
    const barRadius = 0.03;
    
    const position = Globe.latLonToVector3(country.lat, country.lon, baseRadius + height / 2);
    
    const geometry = new THREE.CylinderGeometry(barRadius, barRadius, height, 16);
    const color = new THREE.Color(this.colorScale(country.populationDensity));
    
    const material = new THREE.MeshPhongMaterial({
      color: color,
      emissive: color.clone().multiplyScalar(0.3),
      shininess: 50,
      transparent: true,
      opacity: 0.9
    });
    
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.copy(position);
    
    const normal = position.clone().normalize();
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), normal);
    
    mesh.userData = {
      country: country,
      targetHeight: height,
      currentHeight: height,
      basePosition: position.clone().normalize().multiplyScalar(baseRadius)
    };
    
    return {
      mesh: mesh,
      country: country,
      targetHeight: height,
      currentHeight: height
    };
  }
  
  switchDimension(dimension) {
    this.currentDimension = dimension;
    this.updateHeightScale(dimension);
    
    this.bars.forEach(barData => {
      const country = barData.country;
      const newHeight = this.heightScale(country[dimension]);
      
      barData.targetHeight = newHeight;
      barData.mesh.userData.targetHeight = newHeight;
      this.animationProgress[country.id] = 0;
    });
  }
  
  updateAnimations(delta = 0.03) {
    this.bars.forEach(barData => {
      const countryId = barData.country.id;
      const progress = this.animationProgress[countryId];
      
      if (progress < 1) {
        this.animationProgress[countryId] = Math.min(progress + delta, 1);
        
        const t = this.easeInOutCubic(this.animationProgress[countryId]);
        const newHeight = barData.currentHeight + (barData.targetHeight - barData.currentHeight) * t;
        
        this.updateBarHeight(barData, newHeight);
        
        if (this.animationProgress[countryId] >= 1) {
          barData.currentHeight = barData.targetHeight;
        }
      }
    });
  }
  
  updateBarHeight(barData, height) {
    const mesh = barData.mesh;
    const baseRadius = this.globeRadius;
    const country = barData.country;
    
    mesh.geometry.dispose();
    const barRadius = 0.03;
    mesh.geometry = new THREE.CylinderGeometry(barRadius, barRadius, height, 16);
    
    const newPosition = Globe.latLonToVector3(country.lat, country.lon, baseRadius + height / 2);
    mesh.position.copy(newPosition);
  }
  
  easeInOutCubic(t) {
    return t < 0.5
      ? 4 * t * t * t
      : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }
  
  highlightBar(countryId) {
    this.bars.forEach(barData => {
      const mesh = barData.mesh;
      if (barData.country.id === countryId) {
        mesh.material.emissive.setHex(0x404040);
        mesh.scale.set(1.1, 1.1, 1.1);
      } else {
        mesh.material.emissive.copy(mesh.material.color.clone().multiplyScalar(0.3));
        mesh.scale.set(1, 1, 1);
      }
    });
  }
  
  resetHighlights() {
    this.bars.forEach(barData => {
      const mesh = barData.mesh;
      mesh.material.emissive.copy(mesh.material.color.clone().multiplyScalar(0.3));
      mesh.scale.set(1, 1, 1);
    });
  }
  
  getGroup() {
    return this.group;
  }
  
  getBars() {
    return this.bars;
  }
  
  getCurrentDimension() {
    return this.currentDimension;
  }
}
