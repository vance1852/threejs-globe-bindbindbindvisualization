import * as THREE from "three";

export class Globe {
  constructor(radius = 1.5) {
    this.radius = radius;
    this.group = new THREE.Group();
    this.globeMesh = null;
    this.borders = new THREE.Group();

    this.createGlobe();
    this.createBorders();

    this.group.add(this.borders);
  }

  createGlobe() {
    const geometry = new THREE.SphereGeometry(this.radius, 64, 64);
    const material = new THREE.MeshPhongMaterial({
      color: 0x0d1b2a,
      transparent: true,
      opacity: 0.95,
      shininess: 5,
    });

    this.globeMesh = new THREE.Mesh(geometry, material);
    this.group.add(this.globeMesh);

    const atmosphereGeometry = new THREE.SphereGeometry(
      this.radius * 1.02,
      64,
      64,
    );
    const atmosphereMaterial = new THREE.MeshPhongMaterial({
      color: 0x4488ff,
      transparent: true,
      opacity: 0.1,
      side: THREE.BackSide,
    });
    const atmosphere = new THREE.Mesh(atmosphereGeometry, atmosphereMaterial);
    this.group.add(atmosphere);

    const gridGeometry = new THREE.SphereGeometry(this.radius * 1.001, 32, 32);
    const gridMaterial = new THREE.MeshBasicMaterial({
      color: 0x224488,
      transparent: true,
      opacity: 0.15,
      wireframe: true,
    });
    const grid = new THREE.Mesh(gridGeometry, gridMaterial);
    this.group.add(grid);
  }

  createBorders() {
    const continents = this.getRealWorldOutlines();

    continents.forEach((continent) => {
      continent.coordinates.forEach((polygon) => {
        const points = polygon.map((coord) => {
          const { x, y, z } = this.latLngToVector3(coord[1], coord[0]);
          return new THREE.Vector3(x, y, z);
        });

        const geometry = new THREE.BufferGeometry().setFromPoints(points);
        const material = new THREE.LineBasicMaterial({
          color: 0x44aaff,
          transparent: true,
          opacity: 0.7,
        });

        const line = new THREE.Line(geometry, material);
        this.borders.add(line);
      });
    });
  }

  latLngToVector3(lat, lng) {
    const phi = (90 - lat) * (Math.PI / 180);
    const theta = (lng + 180) * (Math.PI / 180);

    const x = -this.radius * Math.sin(phi) * Math.cos(theta);
    const y = this.radius * Math.cos(phi);
    const z = this.radius * Math.sin(phi) * Math.sin(theta);

    return { x, y, z };
  }

  getRealWorldOutlines() {
    return [
      {
        name: "北美洲",
        coordinates: [
          this.generateContour([
            [60, -140],
            [70, -130],
            [75, -100],
            [70, -70],
            [55, -60],
            [50, -70],
            [45, -80],
            [30, -85],
            [25, -100],
            [30, -120],
            [45, -130],
            [60, -140],
          ]),
        ],
      },
      {
        name: "南美洲",
        coordinates: [
          this.generateContour([
            [10, -75],
            [0, -75],
            [-10, -70],
            [-20, -70],
            [-35, -55],
            [-50, -70],
            [-55, -70],
            [-40, -70],
            [-20, -65],
            [0, -50],
            [10, -65],
            [10, -75],
          ]),
        ],
      },
      {
        name: "欧洲",
        coordinates: [
          this.generateContour([
            [35, -10],
            [45, -10],
            [55, 0],
            [70, 30],
            [65, 40],
            [55, 30],
            [45, 30],
            [40, 20],
            [35, 0],
            [35, -10],
          ]),
        ],
      },
      {
        name: "非洲",
        coordinates: [
          this.generateContour([
            [35, -15],
            [35, 35],
            [10, 50],
            [0, 40],
            [-10, 15],
            [-35, 20],
            [-35, 15],
            [-10, 0],
            [5, -15],
            [35, -15],
          ]),
        ],
      },
      {
        name: "亚洲",
        coordinates: [
          this.generateContour([
            [35, 30],
            [45, 35],
            [60, 50],
            [70, 80],
            [70, 140],
            [55, 170],
            [30, 140],
            [10, 110],
            [10, 80],
            [25, 50],
            [35, 30],
          ]),
          this.generateContour([
            [25, 105],
            [35, 110],
            [45, 130],
            [40, 145],
            [30, 145],
            [25, 130],
            [25, 105],
          ]),
        ],
      },
      {
        name: "澳大利亚",
        coordinates: [
          this.generateContour([
            [-10, 115],
            [-15, 130],
            [-25, 150],
            [-35, 140],
            [-35, 115],
            [-25, 110],
            [-15, 115],
            [-10, 115],
          ]),
        ],
      },
      {
        name: "格陵兰",
        coordinates: [
          this.generateContour([
            [60, -55],
            [70, -50],
            [80, -40],
            [78, -60],
            [70, -70],
            [62, -60],
            [60, -55],
          ]),
        ],
      },
      {
        name: "冰岛",
        coordinates: [
          this.generateContour([
            [63, -25],
            [65, -22],
            [66, -18],
            [65, -14],
            [64, -16],
            [63, -22],
            [63, -25],
          ]),
        ],
      },
      {
        name: "日本",
        coordinates: [
          this.generateContour([
            [30, 130],
            [35, 135],
            [40, 140],
            [42, 142],
            [40, 145],
            [35, 140],
            [32, 135],
            [30, 130],
          ]),
        ],
      },
      {
        name: "新西兰",
        coordinates: [
          this.generateContour([
            [-35, 166],
            [-40, 170],
            [-45, 168],
            [-47, 170],
            [-43, 172],
            [-40, 175],
            [-36, 174],
            [-35, 166],
          ]),
        ],
      },
      {
        name: "不列颠群岛",
        coordinates: [
          this.generateContour([
            [50, -10],
            [55, -8],
            [59, -5],
            [58, 0],
            [55, -2],
            [52, -5],
            [50, -6],
            [50, -10],
          ]),
        ],
      },
      {
        name: "马达加斯加",
        coordinates: [
          this.generateContour([
            [-10, 48],
            [-15, 49],
            [-20, 48],
            [-25, 46],
            [-22, 47],
            [-18, 49],
            [-12, 49],
            [-10, 48],
          ]),
        ],
      },
    ];
  }

  generateContour(points) {
    const refined = [];
    for (let i = 0; i < points.length - 1; i++) {
      const p1 = points[i];
      const p2 = points[i + 1];
      refined.push(p1);
      for (let t = 0.2; t < 1; t += 0.2) {
        const lng = p1[0] + (p2[0] - p1[0]) * t + (Math.random() - 0.5) * 1.5;
        const lat = p1[1] + (p2[1] - p1[1]) * t + (Math.random() - 0.5) * 1.5;
        refined.push([lat, lng]);
      }
    }
    refined.push(points[points.length - 1]);
    return refined;
  }

  getMesh() {
    return this.group;
  }

  getRadius() {
    return this.radius;
  }
}
