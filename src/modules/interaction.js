import * as THREE from 'three';

export class InteractionManager {
  constructor(sceneManager, dataBars) {
    this.sceneManager = sceneManager;
    this.dataBars = dataBars;
    this.raycaster = new THREE.Raycaster();
    this.mouse = new THREE.Vector2();
    this.hoveredBar = null;
    this.onHoverCallback = null;
    this.onHoverOutCallback = null;

    this.setupEventListeners();
  }

  setupEventListeners() {
    const renderer = this.sceneManager.getRenderer();
    
    renderer.domElement.addEventListener('mousemove', (e) => {
      this.onMouseMove(e);
    });

    renderer.domElement.addEventListener('mouseleave', () => {
      this.clearHover();
    });
  }

  onMouseMove(event) {
    const rect = this.sceneManager.getRenderer().domElement.getBoundingClientRect();
    
    this.mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    this.mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

    this.checkIntersections(event);
  }

  checkIntersections(event) {
    const camera = this.sceneManager.getCamera();
    const bars = this.dataBars.getAllBars();

    this.raycaster.setFromCamera(this.mouse, camera);
    const intersects = this.raycaster.intersectObjects(bars);

    if (intersects.length > 0) {
      const intersectedBar = intersects[0].object;
      const countryId = intersectedBar.userData.countryId;

      if (this.hoveredBar !== countryId) {
        this.clearHover();
        
        this.hoveredBar = countryId;
        this.dataBars.highlightBar(countryId);
        
        if (this.onHoverCallback) {
          this.onHoverCallback(intersectedBar.userData.data, event);
        }
      }
    } else {
      this.clearHover();
    }
  }

  clearHover() {
    if (this.hoveredBar) {
      this.dataBars.unhighlightBar(this.hoveredBar);
      
      if (this.onHoverOutCallback) {
        this.onHoverOutCallback();
      }
      
      this.hoveredBar = null;
    }
  }

  onHover(callback) {
    this.onHoverCallback = callback;
  }

  onHoverOut(callback) {
    this.onHoverOutCallback = callback;
  }

  getMousePosition() {
    return { ...this.mouse };
  }
}