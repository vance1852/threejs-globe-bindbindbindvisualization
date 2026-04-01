import * as THREE from 'three';

export class Controls {
  constructor(camera, renderer, globeGroup) {
    this.camera = camera;
    this.renderer = renderer;
    this.globeGroup = globeGroup;
    
    this.isDragging = false;
    this.previousMousePosition = { x: 0, y: 0 };
    this.targetRotation = { x: 0, y: 0 };
    this.currentRotation = { x: 0, y: 0 };
    
    this.minDistance = 3;
    this.maxDistance = 10;
    
    this.raycaster = new THREE.Raycaster();
    this.mouse = new THREE.Vector2();
    
    this.onHover = null;
    this.onClick = null;
    this.interactiveObjects = [];
    
    this.init();
  }
  
  init() {
    const canvas = this.renderer.domElement;
    
    canvas.addEventListener('mousedown', this.onMouseDown.bind(this), false);
    canvas.addEventListener('mousemove', this.onMouseMove.bind(this), false);
    canvas.addEventListener('mouseup', this.onMouseUp.bind(this), false);
    canvas.addEventListener('mouseleave', this.onMouseUp.bind(this), false);
    canvas.addEventListener('wheel', this.onMouseWheel.bind(this), false);
    
    canvas.addEventListener('touchstart', this.onTouchStart.bind(this), false);
    canvas.addEventListener('touchmove', this.onTouchMove.bind(this), false);
    canvas.addEventListener('touchend', this.onTouchEnd.bind(this), false);
    
    canvas.style.cursor = 'grab';
  }
  
  onMouseDown(event) {
    this.isDragging = true;
    this.previousMousePosition = {
      x: event.clientX,
      y: event.clientY
    };
    this.renderer.domElement.style.cursor = 'grabbing';
  }
  
  onMouseMove(event) {
    const rect = this.renderer.domElement.getBoundingClientRect();
    
    this.mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    this.mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    
    if (this.isDragging) {
      const deltaX = event.clientX - this.previousMousePosition.x;
      const deltaY = event.clientY - this.previousMousePosition.y;
      
      this.targetRotation.y += deltaX * 0.005;
      this.targetRotation.x += deltaY * 0.005;
      
      this.targetRotation.x = Math.max(-Math.PI / 3, Math.min(Math.PI / 3, this.targetRotation.x));
      
      this.previousMousePosition = {
        x: event.clientX,
        y: event.clientY
      };
    }
    
    this.checkHover();
  }
  
  onMouseUp() {
    this.isDragging = false;
    this.renderer.domElement.style.cursor = 'grab';
  }
  
  onMouseWheel(event) {
    event.preventDefault();
    
    const delta = event.deltaY * 0.005;
    const currentDistance = this.camera.position.length();
    const newDistance = Math.max(this.minDistance, Math.min(this.maxDistance, currentDistance + delta));
    
    const direction = this.camera.position.clone().normalize();
    this.camera.position.copy(direction.multiplyScalar(newDistance));
  }
  
  onTouchStart(event) {
    if (event.touches.length === 1) {
      this.isDragging = true;
      this.previousMousePosition = {
        x: event.touches[0].clientX,
        y: event.touches[0].clientY
      };
    }
  }
  
  onTouchMove(event) {
    if (this.isDragging && event.touches.length === 1) {
      const deltaX = event.touches[0].clientX - this.previousMousePosition.x;
      const deltaY = event.touches[0].clientY - this.previousMousePosition.y;
      
      this.targetRotation.y += deltaX * 0.005;
      this.targetRotation.x += deltaY * 0.005;
      
      this.targetRotation.x = Math.max(-Math.PI / 3, Math.min(Math.PI / 3, this.targetRotation.x));
      
      this.previousMousePosition = {
        x: event.touches[0].clientX,
        y: event.touches[0].clientY
      };
    }
  }
  
  onTouchEnd() {
    this.isDragging = false;
  }
  
  checkHover() {
    if (this.interactiveObjects.length === 0) return;
    
    this.raycaster.setFromCamera(this.mouse, this.camera);
    const intersects = this.raycaster.intersectObjects(this.interactiveObjects);
    
    if (intersects.length > 0) {
      const object = intersects[0].object;
      if (this.onHover) {
        this.onHover(object, intersects[0].point);
      }
      this.renderer.domElement.style.cursor = this.isDragging ? 'grabbing' : 'pointer';
    } else {
      if (this.onHover) {
        this.onHover(null, null);
      }
      this.renderer.domElement.style.cursor = this.isDragging ? 'grabbing' : 'grab';
    }
  }
  
  setInteractiveObjects(objects) {
    this.interactiveObjects = objects;
  }
  
  update() {
    const smoothing = 0.1;
    this.currentRotation.x += (this.targetRotation.x - this.currentRotation.x) * smoothing;
    this.currentRotation.y += (this.targetRotation.y - this.currentRotation.y) * smoothing;
    
    this.globeGroup.rotation.x = this.currentRotation.x;
    this.globeGroup.rotation.y = this.currentRotation.y;
  }
  
  getCurrentRotation() {
    return this.currentRotation;
  }
  
  dispose() {
    const canvas = this.renderer.domElement;
    
    canvas.removeEventListener('mousedown', this.onMouseDown.bind(this));
    canvas.removeEventListener('mousemove', this.onMouseMove.bind(this));
    canvas.removeEventListener('mouseup', this.onMouseUp.bind(this));
    canvas.removeEventListener('mouseleave', this.onMouseUp.bind(this));
    canvas.removeEventListener('wheel', this.onMouseWheel.bind(this));
    
    canvas.removeEventListener('touchstart', this.onTouchStart.bind(this));
    canvas.removeEventListener('touchmove', this.onTouchMove.bind(this));
    canvas.removeEventListener('touchend', this.onTouchEnd.bind(this));
  }
}
