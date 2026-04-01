import * as THREE from 'three'

export class Controls {
  constructor(camera, container) {
    this.camera = camera
    this.container = container

    this.isDragging = false
    this.previousMousePosition = { x: 0, y: 0 }
    this.rotation = { x: 0, y: 0 }
    this.targetRotation = { x: 0, y: 0 }
    this.distance = 5
    this.targetDistance = 5

    this.autoRotate = true
    this.autoRotateSpeed = 0.002

    this.init()
  }

  init() {
    this.container.addEventListener('mousedown', this.onMouseDown.bind(this))
    this.container.addEventListener('mousemove', this.onMouseMove.bind(this))
    this.container.addEventListener('mouseup', this.onMouseUp.bind(this))
    this.container.addEventListener('mouseleave', this.onMouseUp.bind(this))
    this.container.addEventListener('wheel', this.onWheel.bind(this), { passive: true })
  }

  onMouseDown(event) {
    this.isDragging = true
    this.autoRotate = false
    this.previousMousePosition = {
      x: event.clientX,
      y: event.clientY
    }
  }

  onMouseMove(event) {
    if (!this.isDragging) return

    const deltaX = event.clientX - this.previousMousePosition.x
    const deltaY = event.clientY - this.previousMousePosition.y

    this.targetRotation.y += deltaX * 0.005
    this.targetRotation.x += deltaY * 0.005

    this.targetRotation.x = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, this.targetRotation.x))

    this.previousMousePosition = {
      x: event.clientX,
      y: event.clientY
    }
  }

  onMouseUp() {
    this.isDragging = false
  }

  onWheel(event) {
    event.preventDefault()
    this.targetDistance += event.deltaY * 0.002
    this.targetDistance = Math.max(2.5, Math.min(10, this.targetDistance))
  }

  update() {
    if (this.autoRotate) {
      this.targetRotation.y += this.autoRotateSpeed
    }

    this.rotation.x += (this.targetRotation.x - this.rotation.x) * 0.1
    this.rotation.y += (this.targetRotation.y - this.rotation.y) * 0.1
    this.distance += (this.targetDistance - this.distance) * 0.1

    this.camera.position.x = Math.sin(this.rotation.y) * Math.cos(this.rotation.x) * this.distance
    this.camera.position.y = Math.sin(this.rotation.x) * this.distance
    this.camera.position.z = Math.cos(this.rotation.y) * Math.cos(this.rotation.x) * this.distance

    this.camera.lookAt(0, 0, 0)
  }
}
