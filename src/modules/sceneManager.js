import * as THREE from "three";

export class SceneManager {
  constructor(container) {
    this.container = container;
    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.globeGroup = null;
    this.animationCallbacks = [];
    this.isDragging = false;
    this.previousMousePosition = { x: 0, y: 0 };
    this.rotationVelocity = { x: 0, y: 0 };
    this.autoRotate = true;

    this.init();
  }

  init() {
    this.createScene();
    this.createCamera();
    this.createRenderer();
    this.createLighting();
    this.createGlobeGroup();
    this.setupEventListeners();
    this.animate();
  }

  createScene() {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x0a0a1a);

    const starGeometry = new THREE.BufferGeometry();
    const starCount = 1500;
    const positions = new Float32Array(starCount * 3);

    for (let i = 0; i < starCount * 3; i += 3) {
      const radius = 40 + Math.random() * 40;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI;

      positions[i] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i + 2] = radius * Math.cos(phi);
    }

    starGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3),
    );
    const starMaterial = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.15,
      transparent: true,
      opacity: 0.7,
    });
    const stars = new THREE.Points(starGeometry, starMaterial);
    this.scene.add(stars);
  }

  createCamera() {
    const aspect = window.innerWidth / window.innerHeight;
    this.camera = new THREE.PerspectiveCamera(45, aspect, 0.1, 1000);
    this.camera.position.z = 6;
  }

  createRenderer() {
    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
    });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(window.devicePixelRatio);
    this.container.appendChild(this.renderer.domElement);
  }

  createLighting() {
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    this.scene.add(ambientLight);

    const mainLight = new THREE.DirectionalLight(0xffffff, 1);
    mainLight.position.set(5, 3, 5);
    this.scene.add(mainLight);

    const fillLight = new THREE.DirectionalLight(0x00ffff, 0.3);
    fillLight.position.set(-5, -3, -5);
    this.scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xff6600, 0.2);
    rimLight.position.set(0, 5, -5);
    this.scene.add(rimLight);
  }

  createGlobeGroup() {
    this.globeGroup = new THREE.Group();
    this.scene.add(this.globeGroup);
  }

  addToGlobe(object) {
    this.globeGroup.add(object);
  }

  removeFromGlobe(object) {
    this.globeGroup.remove(object);
  }

  setupEventListeners() {
    this.renderer.domElement.addEventListener("mousedown", (e) =>
      this.onMouseDown(e),
    );
    this.renderer.domElement.addEventListener("mousemove", (e) =>
      this.onMouseMove(e),
    );
    this.renderer.domElement.addEventListener("mouseup", () =>
      this.onMouseUp(),
    );
    this.renderer.domElement.addEventListener("mouseleave", () =>
      this.onMouseUp(),
    );
    this.renderer.domElement.addEventListener("wheel", (e) => this.onWheel(e), {
      passive: false,
    });
    window.addEventListener("resize", () => this.onResize());
  }

  onMouseDown(event) {
    this.isDragging = true;
    this.autoRotate = false;
    this.previousMousePosition = {
      x: event.clientX,
      y: event.clientY,
    };
  }

  onMouseMove(event) {
    if (!this.isDragging) return;

    const deltaMove = {
      x: event.clientX - this.previousMousePosition.x,
      y: event.clientY - this.previousMousePosition.y,
    };

    this.rotationVelocity = {
      x: deltaMove.y * 0.005,
      y: deltaMove.x * 0.005,
    };

    this.globeGroup.rotation.x += this.rotationVelocity.x;
    this.globeGroup.rotation.y += this.rotationVelocity.y;

    this.globeGroup.rotation.x = Math.max(
      -Math.PI / 2,
      Math.min(Math.PI / 2, this.globeGroup.rotation.x),
    );

    this.previousMousePosition = {
      x: event.clientX,
      y: event.clientY,
    };
  }

  onMouseUp() {
    this.isDragging = false;
  }

  onWheel(event) {
    event.preventDefault();
    const zoomSpeed = 0.002;
    const minDistance = 3;
    const maxDistance = 12;

    const direction = new THREE.Vector3();
    this.camera.getWorldDirection(direction);

    const newZ = this.camera.position.z + event.deltaY * zoomSpeed;
    this.camera.position.z = Math.max(minDistance, Math.min(maxDistance, newZ));
  }

  onResize() {
    const width = window.innerWidth;
    const height = window.innerHeight;

    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();

    this.renderer.setSize(width, height);
  }

  addAnimationCallback(callback) {
    this.animationCallbacks.push(callback);
  }

  animate() {
    requestAnimationFrame(() => this.animate());

    if (this.autoRotate) {
      this.globeGroup.rotation.y += 0.001;
    } else if (!this.isDragging) {
      this.globeGroup.rotation.y += this.rotationVelocity.y;
      this.globeGroup.rotation.x += this.rotationVelocity.x;

      this.rotationVelocity.y *= 0.95;
      this.rotationVelocity.x *= 0.95;

      if (
        Math.abs(this.rotationVelocity.y) < 0.0001 &&
        Math.abs(this.rotationVelocity.x) < 0.0001
      ) {
        this.autoRotate = true;
      }
    }

    this.globeGroup.rotation.x = Math.max(
      -Math.PI / 2,
      Math.min(Math.PI / 2, this.globeGroup.rotation.x),
    );

    this.animationCallbacks.forEach((callback) => callback());

    this.renderer.render(this.scene, this.camera);
  }

  getScene() {
    return this.scene;
  }

  getCamera() {
    return this.camera;
  }

  getRenderer() {
    return this.renderer;
  }

  getGlobeGroup() {
    return this.globeGroup;
  }
}
