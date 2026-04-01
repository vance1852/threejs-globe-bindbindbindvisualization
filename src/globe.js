import * as THREE from "three";
import * as d3 from "d3";
import * as topojson from "topojson-client";

export class Globe {
  constructor(radius = 1.5) {
    this.radius = radius;
    this.group = new THREE.Group();
    this.globeMesh = null;
    this.borderGroup = new THREE.Group();
    this.countryMeshes = [];
    this.rotationY = 0;

    this.init();
  }

  init() {
    this.createGlobe();
    this.createWireframe();
    this.group.add(this.borderGroup);
  }

  createGlobe() {
    const geometry = new THREE.SphereGeometry(this.radius, 64, 64);

    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");

    const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    gradient.addColorStop(0, "#1a2a4a");
    gradient.addColorStop(0.5, "#0a1a3a");
    gradient.addColorStop(1, "#1a2a4a");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = "rgba(100, 150, 255, 0.1)";
    ctx.lineWidth = 1;
    for (let i = 0; i < canvas.width; i += 50) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, canvas.height);
      ctx.stroke();
    }
    for (let i = 0; i < canvas.height; i += 50) {
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(canvas.width, i);
      ctx.stroke();
    }

    const texture = new THREE.CanvasTexture(canvas);

    const material = new THREE.MeshPhongMaterial({
      map: texture,
      transparent: true,
      opacity: 0.9,
      shininess: 30,
    });

    this.globeMesh = new THREE.Mesh(geometry, material);
    this.group.add(this.globeMesh);
  }

  createWireframe() {
    const geometry = new THREE.SphereGeometry(this.radius * 1.001, 32, 32);
    const material = new THREE.MeshBasicMaterial({
      color: 0x4060a0,
      wireframe: true,
      transparent: true,
      opacity: 0.15,
    });
    const wireframe = new THREE.Mesh(geometry, material);
    this.group.add(wireframe);
  }

  static latLonToVector3(lat, lon, radius) {
    const phi = (90 - lat) * (Math.PI / 180);
    const theta = (lon + 180) * (Math.PI / 180);

    const x = -radius * Math.sin(phi) * Math.cos(theta);
    const y = radius * Math.cos(phi);
    const z = radius * Math.sin(phi) * Math.sin(theta);

    return new THREE.Vector3(x, y, z);
  }

  static createCountryBorders(geoJSON, radius) {
    const group = new THREE.Group();

    return group;
  }

  async loadAndDrawCountries(geoJSONData) {
    try {
      if (
        !geoJSONData ||
        !geoJSONData.objects ||
        !geoJSONData.objects.countries
      ) {
        console.warn("GeoJSON 数据格式不正确");
        return;
      }

      const countries = topojson.feature(
        geoJSONData,
        geoJSONData.objects.countries,
      );

      countries.features.forEach((feature) => {
        this.drawCountry(feature);
      });
    } catch (error) {
      console.error("绘制国家边界失败:", error);
    }
  }

  drawCountry(feature) {
    const { geometry } = feature;

    if (!geometry) return;

    if (geometry.type === "Polygon") {
      this.drawPolygon(geometry.coordinates, feature.properties);
    } else if (geometry.type === "MultiPolygon") {
      geometry.coordinates.forEach((coords) => {
        this.drawPolygon(coords, feature.properties);
      });
    }
  }

  drawPolygon(coordinates, properties) {
    coordinates.forEach((ring) => {
      if (ring.length < 3) return;

      const points = [];

      for (let i = 0; i < ring.length; i++) {
        const [lon, lat] = ring[i];
        const vec = Globe.latLonToVector3(lat, lon, this.radius * 1.002);
        points.push(vec);
      }

      const geometry = new THREE.BufferGeometry().setFromPoints(points);

      const lineMaterial = new THREE.LineBasicMaterial({
        color: 0x6090ff,
        transparent: true,
        opacity: 0.8,
      });

      const line = new THREE.Line(geometry, lineMaterial);
      this.borderGroup.add(line);

      const fillGeometry = new THREE.BufferGeometry();
      const fillPositions = [];

      for (let i = 0; i < points.length - 1; i++) {
        fillPositions.push(
          points[0].x,
          points[0].y,
          points[0].z,
          points[i].x,
          points[i].y,
          points[i].z,
          points[i + 1].x,
          points[i + 1].y,
          points[i + 1].z,
        );
      }

      fillGeometry.setAttribute(
        "position",
        new THREE.Float32BufferAttribute(fillPositions, 3),
      );
      fillGeometry.computeVertexNormals();

      const fillMaterial = new THREE.MeshPhongMaterial({
        color: 0x1a3a5a,
        transparent: true,
        opacity: 0.6,
        side: THREE.DoubleSide,
      });

      const fillMesh = new THREE.Mesh(fillGeometry, fillMaterial);
      fillMesh.userData = { country: properties };
      this.borderGroup.add(fillMesh);
      this.countryMeshes.push(fillMesh);
    });
  }

  updateRotation(speed = 0.0005) {
    this.rotationY += speed;
    this.group.rotation.y = this.rotationY;
  }

  setRotation(y) {
    this.rotationY = y;
    this.group.rotation.y = y;
  }

  getGroup() {
    return this.group;
  }

  getRadius() {
    return this.radius;
  }

  getCountryMeshes() {
    return this.countryMeshes;
  }
}
