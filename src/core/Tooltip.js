import { formatNumber } from '../utils/dataProcessor.js'

export class Tooltip {
  constructor(element) {
    this.element = element
    this.currentCountry = null
  }

  show(country, clientX, clientY) {
    this.currentCountry = country

    const content = `
      <h3>${country.name}</h3>
      <div class="data-row">
        <span class="data-label">GDP:</span>
        <span class="data-value">${formatNumber(country.gdp)}</span>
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
        <span class="data-value">${country.density.toFixed(2)} 人/km²</span>
      </div>
    `

    this.element.innerHTML = content
    this.element.style.left = clientX + 'px'
    this.element.style.top = clientY - 10 + 'px'
    this.element.classList.add('visible')
  }

  hide() {
    this.currentCountry = null
    this.element.classList.remove('visible')
  }

  updatePosition(clientX, clientY) {
    if (this.currentCountry) {
      this.element.style.left = clientX + 'px'
      this.element.style.top = clientY - 10 + 'px'
    }
  }
}
