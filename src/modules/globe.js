import * as THREE from 'three';
import { generateRealisticContinents } from '../data/realContinents.js';

export class Globe {
  constructor(sceneManager, dataLoader) {
    this.sceneManager = sceneManager;
    this.dataLoader = dataLoader;
    this.globeRadius = 2;
    this.globeMesh = null;
    this.instancedLandDots = null;
    
    this.createGlobe();
    this.createOptimizedContinents();
  }

  createGlobe() {
    const globeGeometry = new THREE.SphereGeometry(this.globeRadius, 64, 64);
    const globeMaterial = new THREE.MeshPhongMaterial({
      color: 0x0a192f,
      transparent: true,
      opacity: 0.95,
      shininess: 15
    });

    this.globeMesh = new THREE.Mesh(globeGeometry, globeMaterial);
    this.sceneManager.addToGlobe(this.globeMesh);

    const atmosphereGeometry = new THREE.SphereGeometry(this.globeRadius * 1.06, 32, 32);
    const atmosphereMaterial = new THREE.MeshPhongMaterial({
      color: 0x00b4d8,
      transparent: true,
      opacity: 0.12,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending
    });
    const atmosphere = new THREE.Mesh(atmosphereGeometry, atmosphereMaterial);
    this.sceneManager.addToGlobe(atmosphere);
  }

  createOptimizedContinents() {
    const continents = generateRealisticContinents(this.globeRadius);
    const allBorderVertices = [];
    const landDotPositions = [];
    const dotColors = [
      new THREE.Color(0x2d6a4f),
      new THREE.Color(0x40916c),
      new THREE.Color(0x52b788),
      new THREE.Color(0x74c69d)
    ];

    continents.forEach(continent => {
      continent.outlines.forEach(outline => {
        const borderVertices = this.getContourVertices(outline);
        allBorderVertices.push(...borderVertices);
        this.collectLandDotPositions(outline, landDotPositions);
      });
    });

    this.createCombinedBorders(allBorderVertices);
    this.createInstancedLandDots(landDotPositions, dotColors);
  }

  getContourVertices(outline) {
    const vertices = [];
    const segmentCount = 1;

    for (let i = 0; i < outline.length - 1; i++) {
      const [lng1, lat1] = outline[i];
      const [lng2, lat2] = outline[i + 1];

      for (let s = 0; s <= segmentCount; s++) {
        const t = s / segmentCount;
        const interpolated = this.geodesicInterpolate(lat1, lng1, lat2, lng2, t);
        const pos = this.dataLoader.latLngToVector3(
          interpolated.lat, 
          interpolated.lng, 
          this.globeRadius * 1.004
        );
        vertices.push(pos.x, pos.y, pos.z);
      }
    }

    return vertices;
  }

  collectLandDotPositions(outline, positions) {
    for (let i = 0; i < outline.length; i += 2) {
      const [lng, lat] = outline[i];
      
      for (let j = 0; j < 4; j++) {
        const angle = (j / 4) * Math.PI * 2;
        const dist = 0.3 + Math.random() * 1;
        
        const sampleLat = lat + Math.sin(angle) * dist;
        const sampleLng = lng + Math.cos(angle) * dist;
        
        const pos = this.dataLoader.latLngToVector3(
          sampleLat, sampleLng, this.globeRadius * 1.001
        );
        positions.push(pos);
      }
    }
  }

  createCombinedBorders(vertices) {
    if (vertices.length < 9) return;

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));

    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0x80ed99,
      transparent: true,
      opacity: 0.85
    });

    const lines = new THREE.LineSegments(geometry, lineMaterial);
    this.sceneManager.addToGlobe(lines);
  }

  createInstancedLandDots(positions, colors) {
    if (positions.length === 0) return;

    const dotGeometry = new THREE.CircleGeometry(0.02, 4);
    const dotMaterial = new THREE.MeshBasicMaterial({
      transparent: true,
      opacity: 0.6,
      side: THREE.DoubleSide
    });

    this.instancedLandDots = new THREE.InstancedMesh(
      dotGeometry, 
      dotMaterial, 
      positions.length
    );

    const dummy = new THREE.Object3D();
    const center = new THREE.Vector3(0, 0, 0);

    positions.forEach((pos, index) => {
      dummy.position.set(pos.x, pos.y, pos.z);
      dummy.lookAt(center);
      dummy.rotateZ(Math.random() * Math.PI);
      dummy.updateMatrix();
      
      this.instancedLandDots.setMatrixAt(index, dummy.matrix);
      this.instancedLandDots.setColorAt(index, colors[index % colors.length]);
    });

    this.instancedLandDots.instanceMatrix.setUsage(THREE.StaticDrawUsage);
    this.sceneManager.addToGlobe(this.instancedLandDots);
  }

  geodesicInterpolate(lat1, lng1, lat2, lng2, t) {
    const phi1 = lat1 * Math.PI / 180;
    const lambda1 = lng1 * Math.PI / 180;
    const phi2 = lat2 * Math.PI / 180;
    const lambda2 = lng2 * Math.PI / 180;

    const deltaLambda = lambda2 - lambda1;
    
    const cosPhi1 = Math.cos(phi1);
    const cosPhi2 = Math.cos(phi2);
    const sinPhi1 = Math.sin(phi1);
    const sinPhi2 = Math.sin(phi2);

    const d = Math.acos(
      sinPhi1 * sinPhi2 + cosPhi1 * cosPhi2 * Math.cos(deltaLambda)
    );

    if (d === 0) {
      return { lat: lat1, lng: lng1 };
    }

    const sinD = Math.sin(d);
    const A = Math.sin((1 - t) * d) / sinD;
    const B = Math.sin(t * d) / sinD;

    const x = A * cosPhi1 * Math.cos(lambda1) + B * cosPhi2 * Math.cos(lambda2);
    const y = A * cosPhi1 * Math.sin(lambda1) + B * cosPhi2 * Math.sin(lambda2);
    const z = A * sinPhi1 + B * sinPhi2;

    const lat = Math.atan2(z, Math.sqrt(x * x + y * y)) * 180 / Math.PI;
    const lng = Math.atan2(y, x) * 180 / Math.PI;

    return { lat, lng };
  }

  getGlobeRadius() {
    return this.globeRadius;
  }

  getGlobeMesh() {
    return this.globeMesh;
  }
}