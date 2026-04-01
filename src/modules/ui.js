export class UIManager {
  constructor(onDimensionChange) {
    this.tooltip = document.getElementById('tooltip');
    this.loading = document.getElementById('loading');
    this.dimensionButtons = document.querySelectorAll('.dimension-btn');
    this.onDimensionChange = onDimensionChange;

    this.setupEventListeners();
  }

  setupEventListeners() {
    this.dimensionButtons.forEach(button => {
      button.addEventListener('click', () => {
        const dimension = button.dataset.dimension;
        this.setActiveButton(dimension);
        if (this.onDimensionChange) {
          this.onDimensionChange(dimension);
        }
      });
    });
  }

  setActiveButton(dimension) {
    this.dimensionButtons.forEach(btn => {
      btn.classList.remove('active');
      if (btn.dataset.dimension === dimension) {
        btn.classList.add('active');
      }
    });
  }

  showTooltip(data, event) {
    if (!this.tooltip) return;

    const dimensionLabels = {
      gdp: 'GDP',
      population: '人口',
      area: '面积'
    };

    const dimensionUnits = {
      gdp: '万亿美元',
      population: '亿',
      area: '万平方公里'
    };

    const html = `
      <h3>${data.name}</h3>
      <div class="tooltip-row">
        <span class="tooltip-label">💰 GDP:</span>
        <span class="tooltip-value">${data.gdp} 万亿美元</span>
      </div>
      <div class="tooltip-row">
        <span class="tooltip-label">👥 人口:</span>
        <span class="tooltip-value">${data.population} 亿</span>
      </div>
      <div class="tooltip-row">
        <span class="tooltip-label">📐 面积:</span>
        <span class="tooltip-value">${data.area} 万平方公里</span>
      </div>
      <div class="tooltip-row">
        <span class="tooltip-label">🏘️ 人口密度:</span>
        <span class="tooltip-value">${data.populationDensity} 人/km²</span>
      </div>
      <div class="tooltip-row">
        <span class="tooltip-label">📍 坐标:</span>
        <span class="tooltip-value">${data.lat.toFixed(2)}°, ${data.lng.toFixed(2)}°</span>
      </div>
    `;

    this.tooltip.innerHTML = html;
    this.tooltip.classList.add('visible');

    this.updateTooltipPosition(event);
  }

  updateTooltipPosition(event) {
    if (!this.tooltip) return;

    const padding = 15;
    let x = event.clientX + padding;
    let y = event.clientY + padding;

    const tooltipRect = this.tooltip.getBoundingClientRect();
    
    if (x + tooltipRect.width > window.innerWidth) {
      x = event.clientX - tooltipRect.width - padding;
    }
    if (y + tooltipRect.height > window.innerHeight) {
      y = event.clientY - tooltipRect.height - padding;
    }

    this.tooltip.style.left = `${x}px`;
    this.tooltip.style.top = `${y}px`;
  }

  hideTooltip() {
    if (this.tooltip) {
      this.tooltip.classList.remove('visible');
    }
  }

  hideLoading() {
    if (this.loading) {
      this.loading.style.display = 'none';
    }
  }

  showLoading() {
    if (this.loading) {
      this.loading.style.display = 'block';
    }
  }
}