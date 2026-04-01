import { formatNumber, formatGDP } from './data.js';

export class UIManager {
  constructor() {
    this.tooltip = document.getElementById('tooltip');
    this.tooltipContent = document.getElementById('tooltip-content');
    this.loadingElement = document.getElementById('loading');
    this.dimensionSelect = document.getElementById('dimension-select');
    
    this.onDimensionChange = null;
    
    this.init();
  }
  
  init() {
    if (this.dimensionSelect) {
      this.dimensionSelect.addEventListener('change', (event) => {
        if (this.onDimensionChange) {
          this.onDimensionChange(event.target.value);
        }
      });
    }
  }
  
  showTooltip(country, screenX, screenY) {
    if (!this.tooltip || !this.tooltipContent) return;
    
    this.tooltipContent.innerHTML = `
      <h3>${country.name}</h3>
      <div class="data-row">
        <span class="data-label">GDP:</span>
        <span class="data-value">${formatGDP(country.gdp)}</span>
      </div>
      <div class="data-row">
        <span class="data-label">人口:</span>
        <span class="data-value">${formatNumber(country.population)}</span>
      </div>
      <div class="data-row">
        <span class="data-label">面积:</span>
        <span class="data-value">${formatNumber(country.area)} km²</span>
      </div>
      <div class="data-row">
        <span class="data-label">人口密度:</span>
        <span class="data-value">${country.populationDensity.toFixed(2)} 人/km²</span>
      </div>
    `;
    
    this.tooltip.style.left = `${screenX + 15}px`;
    this.tooltip.style.top = `${screenY + 15}px`;
    this.tooltip.classList.remove('hidden');
    
    const tooltipRect = this.tooltip.getBoundingClientRect();
    const windowWidth = window.innerWidth;
    const windowHeight = window.innerHeight;
    
    if (screenX + tooltipRect.width + 15 > windowWidth) {
      this.tooltip.style.left = `${screenX - tooltipRect.width - 15}px`;
    }
    if (screenY + tooltipRect.height + 15 > windowHeight) {
      this.tooltip.style.top = `${screenY - tooltipRect.height - 15}px`;
    }
  }
  
  hideTooltip() {
    if (this.tooltip) {
      this.tooltip.classList.add('hidden');
    }
  }
  
  showLoading() {
    if (this.loadingElement) {
      this.loadingElement.classList.remove('hidden');
    }
  }
  
  hideLoading() {
    if (this.loadingElement) {
      this.loadingElement.classList.add('hidden');
    }
  }
  
  setDimensionChangeListener(callback) {
    this.onDimensionChange = callback;
  }
  
  getSelectedDimension() {
    return this.dimensionSelect ? this.dimensionSelect.value : 'gdp';
  }
}
