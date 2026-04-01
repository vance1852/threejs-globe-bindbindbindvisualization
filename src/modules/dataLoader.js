import * as d3 from 'd3';
import { countryStatistics } from '../data/countryData.js';
import { generateCountryBorders } from '../data/geoData.js';

export class DataLoader {
  constructor() {
    this.countryData = null;
    this.countryBorders = null;
    this.scales = {};
  }

  async loadAllData() {
    try {
      this.countryBorders = generateCountryBorders();
      this.countryData = countryStatistics;
      
      this.calculateScales();
      
      return {
        countryData: this.countryData,
        countryBorders: this.countryBorders,
        scales: this.scales
      };
    } catch (error) {
      console.error('Error loading data:', error);
      throw error;
    }
  }

  calculateScales() {
    const values = Object.values(this.countryData);
    
    this.scales.gdp = d3.scaleLinear()
      .domain(d3.extent(values, d => d.gdp))
      .range([0.1, 1.5]);

    this.scales.population = d3.scaleLinear()
      .domain(d3.extent(values, d => d.population))
      .range([0.1, 1.5]);

    this.scales.area = d3.scaleLinear()
      .domain(d3.extent(values, d => d.area))
      .range([0.1, 1.5]);

    const densityExtent = d3.extent(values, d => d.populationDensity);
    this.scales.color = d3.scaleSequential()
      .domain([densityExtent[0], Math.min(densityExtent[1], 500)])
      .interpolator(d3.interpolateRdYlBu);
  }

  getHeight(value, dimension) {
    return this.scales[dimension] ? this.scales[dimension](value) : 0.5;
  }

  getColor(density) {
    return this.scales.color(density);
  }

  getCountryData(countryId) {
    return this.countryData[countryId];
  }

  latLngToVector3(lat, lng, radius) {
    const phi = (90 - lat) * (Math.PI / 180);
    const theta = (lng + 180) * (Math.PI / 180);

    const x = -radius * Math.sin(phi) * Math.cos(theta);
    const y = radius * Math.cos(phi);
    const z = radius * Math.sin(phi) * Math.sin(theta);

    return { x, y, z };
  }
}