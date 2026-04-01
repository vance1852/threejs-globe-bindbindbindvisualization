export function generateRealisticContinents(globeRadius) {
  const continents = [];
  
  continents.push({
    name: 'North America',
    outlines: [
      generateNorthAmerica()
    ]
  });
  
  continents.push({
    name: 'South America',
    outlines: [
      generateSouthAmerica()
    ]
  });
  
  continents.push({
    name: 'Europe',
    outlines: [
      generateEurope()
    ]
  });
  
  continents.push({
    name: 'Africa',
    outlines: [
      generateAfrica()
    ]
  });
  
  continents.push({
    name: 'Asia',
    outlines: [
      generateAsia()
    ]
  });
  
  continents.push({
    name: 'Australia',
    outlines: [
      generateAustralia()
    ]
  });

  return continents;
}

function generateNorthAmerica() {
  const points = [];
  const controlPoints = [
    { lat: 70, lng: -170 },
    { lat: 72, lng: -140 },
    { lat: 75, lng: -110 },
    { lat: 70, lng: -80 },
    { lat: 60, lng: -65 },
    { lat: 50, lng: -55 },
    { lat: 45, lng: -60 },
    { lat: 30, lng: -80 },
    { lat: 25, lng: -100 },
    { lat: 30, lng: -120 },
    { lat: 45, lng: -130 },
    { lat: 60, lng: -150 },
    { lat: 65, lng: -165 }
  ];

  return interpolatePoints(controlPoints, 8);
}

function generateSouthAmerica() {
  const controlPoints = [
    { lat: 12, lng: -70 },
    { lat: 5, lng: -50 },
    { lat: -10, lng: -35 },
    { lat: -25, lng: -45 },
    { lat: -40, lng: -60 },
    { lat: -50, lng: -70 },
    { lat: -52, lng: -75 },
    { lat: -40, lng: -75 },
    { lat: -20, lng: -70 },
    { lat: 0, lng: -80 },
    { lat: 10, lng: -78 }
  ];

  return interpolatePoints(controlPoints, 6);
}

function generateEurope() {
  const controlPoints = [
    { lat: 70, lng: 30 },
    { lat: 65, lng: 40 },
    { lat: 55, lng: 30 },
    { lat: 45, lng: 40 },
    { lat: 35, lng: 25 },
    { lat: 40, lng: -10 },
    { lat: 50, lng: -10 },
    { lat: 60, lng: 5 },
    { lat: 65, lng: 15 }
  ];

  return interpolatePoints(controlPoints, 5);
}

function generateAfrica() {
  const controlPoints = [
    { lat: 35, lng: -5 },
    { lat: 30, lng: 35 },
    { lat: 10, lng: 50 },
    { lat: -10, lng: 40 },
    { lat: -30, lng: 30 },
    { lat: -35, lng: 18 },
    { lat: -20, lng: 10 },
    { lat: 5, lng: -10 },
    { lat: 20, lng: -15 },
    { lat: 30, lng: -8 }
  ];

  return interpolatePoints(controlPoints, 6);
}

function generateAsia() {
  const controlPoints = [
    { lat: 70, lng: 40 },
    { lat: 70, lng: 100 },
    { lat: 75, lng: 140 },
    { lat: 60, lng: 180 },
    { lat: 45, lng: 140 },
    { lat: 30, lng: 120 },
    { lat: 10, lng: 105 },
    { lat: 20, lng: 70 },
    { lat: 25, lng: 50 },
    { lat: 40, lng: 35 },
    { lat: 55, lng: 45 }
  ];

  return interpolatePoints(controlPoints, 8);
}

function generateAustralia() {
  const controlPoints = [
    { lat: -12, lng: 130 },
    { lat: -12, lng: 145 },
    { lat: -25, lng: 153 },
    { lat: -40, lng: 148 },
    { lat: -38, lng: 138 },
    { lat: -32, lng: 115 },
    { lat: -22, lng: 114 },
    { lat: -15, lng: 125 }
  ];

  return interpolatePoints(controlPoints, 5);
}

function interpolatePoints(controlPoints, detailLevel) {
  const points = [];
  
  for (let i = 0; i < controlPoints.length; i++) {
    const curr = controlPoints[i];
    const next = controlPoints[(i + 1) % controlPoints.length];
    
    for (let s = 0; s <= detailLevel; s++) {
      const t = s / detailLevel;
      
      const lat = curr.lat + (next.lat - curr.lat) * t;
      const lng = curr.lng + (next.lng - curr.lng) * t;
      
      const noise = (Math.sin(i * 7 + s * 3) * 2 + Math.cos(i * 11 + s * 5) * 1.5);
      
      points.push([lng + noise * 0.3, lat + noise * 0.2]);
    }
  }
  
  return points;
}