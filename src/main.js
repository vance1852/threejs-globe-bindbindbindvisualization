import { SceneManager } from './core/SceneManager.js'
import { Globe } from './core/Globe.js'
import { DataBars } from './core/DataBars.js'
import { Controls } from './core/Controls.js'
import { Tooltip } from './core/Tooltip.js'
import './styles.css'

class App {
  constructor() {
    this.container = document.getElementById('globe-container')
    this.tooltipElement = document.getElementById('tooltip')
    this.dimensionSelect = document.getElementById('dimension-select')

    this.sceneManager = null
    this.globe = null
    this.dataBars = null
    this.controls = null
    this.tooltip = null

    this.init()
    this.animate()
  }

  init() {
    this.sceneManager = new SceneManager(this.container)
    
    this.globe = new Globe()
    this.sceneManager.add(this.globe.getMesh())

    this.dataBars = new DataBars(this.globe.getRadius())
    this.sceneManager.add(this.dataBars.getMesh())

    this.controls = new Controls(this.sceneManager.camera, this.container)

    this.tooltip = new Tooltip(this.tooltipElement)

    this.setupEventListeners()
  }

  setupEventListeners() {
    this.dimensionSelect.addEventListener('change', (e) => {
      this.dataBars.updateDimension(e.target.value)
    })

    this.container.addEventListener('mousemove', (e) => {
      this.sceneManager.updateMouse(e.clientX, e.clientY)
      
      const intersects = this.sceneManager.intersectObjects(this.dataBars.getBars())
      
      if (intersects.length > 0) {
        const country = intersects[0].object.userData.country
        this.tooltip.show(country, e.clientX, e.clientY)
        this.container.style.cursor = 'pointer'
      } else {
        this.tooltip.hide()
        this.container.style.cursor = 'grab'
      }
    })

    this.container.addEventListener('mouseleave', () => {
      this.tooltip.hide()
    })
  }

  animate() {
    requestAnimationFrame(() => this.animate())

    this.controls.update()
    this.dataBars.animate()
    
    this.sceneManager.render()
  }
}

window.addEventListener('DOMContentLoaded', () => {
  new App()
})
