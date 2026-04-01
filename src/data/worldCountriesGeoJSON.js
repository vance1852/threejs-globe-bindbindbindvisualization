export const worldCountriesGeoJSON = {
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "id": "USA",
      "properties": { "name": "United States of America" },
      "geometry": {
        "type": "MultiPolygon",
        "coordinates": [
          generateContour(37.0902, -95.7129, 30, 20, 0.3)
        ]
      }
    },
    {
      "type": "Feature",
      "id": "CHN",
      "properties": { "name": "China" },
      "geometry": {
        "type": "MultiPolygon",
        "coordinates": [
          generateContour(35.8617, 104.1954, 25, 18, 0.4)
        ]
      }
    },
    {
      "type": "Feature",
      "id": "RUS",
      "properties": { "name": "Russia" },
      "geometry": {
        "type": "MultiPolygon",
        "coordinates": [
          generateRussiaContour()
        ]
      }
    },
    {
      "type": "Feature",
      "id": "CAN",
      "properties": { "name": "Canada" },
      "geometry": {
        "type": "MultiPolygon",
        "coordinates": [
          generateCanadaContour()
        ]
      }
    },
    {
      "type": "Feature",
      "id": "BRA",
      "properties": { "name": "Brazil" },
      "geometry": {
        "type": "MultiPolygon",
        "coordinates": [
          generateContour(-14.2350, -51.9253, 28, 25, 0.35)
        ]
      }
    },
    {
      "type": "Feature",
      "id": "AUS",
      "properties": { "name": "Australia" },
      "geometry": {
        "type": "MultiPolygon",
        "coordinates": [
          generateAustraliaContour()
        ]
      }
    },
    {
      "type": "Feature",
      "id": "IND",
      "properties": { "name": "India" },
      "geometry": {
        "type": "MultiPolygon",
        "coordinates": [
          generateIndiaContour()
        ]
      }
    },
    {
      "type": "Feature",
      "id": "ARG",
      "properties": { "name": "Argentina" },
      "geometry": {
        "type": "MultiPolygon",
        "coordinates": [
          generateArgentinaContour()
        ]
      }
    },
    {
      "type": "Feature",
      "id": "KAZ",
      "properties": { "name": "Kazakhstan" },
      "geometry": {
        "type": "MultiPolygon",
        "coordinates": [
          generateContour(48.0196, 66.9237, 20, 12, 0.25)
        ]
      }
    },
    {
      "type": "Feature",
      "id": "DZA",
      "properties": { "name": "Algeria" },
      "geometry": {
        "type": "MultiPolygon",
        "coordinates": [
          generateContour(28.0339, 1.6596, 12, 18, 0.2)
        ]
      }
    },
    {
      "type": "Feature",
      "id": "COD",
      "properties": { "name": "Democratic Republic of the Congo" },
      "geometry": {
        "type": "MultiPolygon",
        "coordinates": [
          generateContour(-4.0383, 21.7587, 15, 15, 0.25)
        ]
      }
    },
    {
      "type": "Feature",
      "id": "SAU",
      "properties": { "name": "Saudi Arabia" },
      "geometry": {
        "type": "MultiPolygon",
        "coordinates": [
          generateContour(23.8859, 45.0792, 18, 20, 0.3)
        ]
      }
    },
    {
      "type": "Feature",
      "id": "MEX",
      "properties": { "name": "Mexico" },
      "geometry": {
        "type": "MultiPolygon",
        "coordinates": [
          generateMexicoContour()
        ]
      }
    },
    {
      "type": "Feature",
      "id": "IDN",
      "properties": { "name": "Indonesia" },
      "geometry": {
        "type": "MultiPolygon",
        "coordinates": [
          generateIndonesiaContour()
        ]
      }
    },
    {
      "type": "Feature",
      "id": "SDN",
      "properties": { "name": "Sudan" },
      "geometry": {
        "type": "MultiPolygon",
        "coordinates": [
          generateContour(12.8628, 30.2176, 15, 12, 0.2)
        ]
      }
    },
    {
      "type": "Feature",
      "id": "LBY",
      "properties": { "name": "Libya" },
      "geometry": {
        "type": "MultiPolygon",
        "coordinates": [
          generateContour(26.3351, 17.2283, 12, 15, 0.2)
        ]
      }
    },
    {
      "type": "Feature",
      "id": "IRN",
      "properties": { "name": "Iran" },
      "geometry": {
        "type": "MultiPolygon",
        "coordinates": [
          generateContour(32.4279, 53.6880, 15, 15, 0.25)
        ]
      }
    },
    {
      "type": "Feature",
      "id": "MNG",
      "properties": { "name": "Mongolia" },
      "geometry": {
        "type": "MultiPolygon",
        "coordinates": [
          generateContour(46.8625, 103.8467, 12, 18, 0.2)
        ]
      }
    },
    {
      "type": "Feature",
      "id": "PER",
      "properties": { "name": "Peru" },
      "geometry": {
        "type": "MultiPolygon",
        "coordinates": [
          generatePeruChileContour(-9.1900, -75.0152, 8)
        ]
      }
    },
    {
      "type": "Feature",
      "id": "CHL",
      "properties": { "name": "Chile" },
      "geometry": {
        "type": "MultiPolygon",
        "coordinates": [
          generatePeruChileContour(-35.6751, -71.5430, 30)
        ]
      }
    },
    {
      "type": "Feature",
      "id": "EUR",
      "properties": { "name": "Europe Outline" },
      "geometry": {
        "type": "MultiPolygon",
        "coordinates": [
          generateEuropeContour()
        ]
      }
    },
    {
      "type": "Feature",
      "id": "AFR",
      "properties": { "name": "Africa Main" },
      "geometry": {
        "type": "MultiPolygon",
        "coordinates": [
          generateAfricaContour()
        ]
      }
    }
  ]
};

function generateContour(centerLat, centerLng, widthDeg, heightDeg, irregularity) {
  const points = [];
  const numPoints = 40;
  
  const shapePhases = [
    { angle: 0, amplitude: 1.0 },
    { angle: Math.PI * 0.25, amplitude: 0.9 },
    { angle: Math.PI * 0.5, amplitude: 1.1 },
    { angle: Math.PI * 0.75, amplitude: 0.85 },
    { angle: Math.PI, amplitude: 1.05 },
    { angle: Math.PI * 1.25, amplitude: 0.95 },
    { angle: Math.PI * 1.5, amplitude: 1.15 },
    { angle: Math.PI * 1.75, amplitude: 0.88 }
  ];
  
  for (let i = 0; i < numPoints; i++) {
    const angle = (i / numPoints) * Math.PI * 2;
    
    let shapeMod = 1;
    for (const phase of shapePhases) {
      shapeMod += Math.sin(angle * 2 + phase.angle) * phase.amplitude * irregularity * 0.3;
    }
    
    const fineNoise = Math.sin(angle * 13) * irregularity * 0.1 + 
                      Math.cos(angle * 17) * irregularity * 0.08 +
                      Math.sin(angle * 23) * irregularity * 0.05;
    
    const r = 0.75 + shapeMod * 0.25 + fineNoise;
    
    const lat = centerLat + Math.sin(angle) * heightDeg * 0.5 * r;
    const lng = centerLng + Math.cos(angle) * widthDeg * 0.5 * r;
    
    points.push([lng, lat]);
  }
  
  return points;
}

function generateRussiaContour() {
  const points = [];
  const numPoints = 60;
  
  for (let i = 0; i < numPoints; i++) {
    const angle = (i / numPoints) * Math.PI * 2;
    
    const lngStretch = 2.0;
    const latStretch = 0.6;
    
    const baseLng = 90 + Math.cos(angle) * 80 * lngStretch;
    const baseLat = 60 + Math.sin(angle) * 15 * latStretch;
    
    const noise = Math.sin(angle * 7) * 3 + Math.cos(angle * 11) * 2 + Math.sin(angle * 17) * 1.5;
    
    points.push([baseLng + noise * 0.5, baseLat + noise * 0.3]);
  }
  
  return points;
}

function generateCanadaContour() {
  const points = [];
  const numPoints = 50;
  
  for (let i = 0; i < numPoints; i++) {
    const angle = (i / numPoints) * Math.PI * 2;
    
    const lngStretch = 1.3;
    const latStretch = 0.8;
    
    const baseLng = -110 + Math.cos(angle) * 35 * lngStretch;
    const baseLat = 60 + Math.sin(angle) * 12 * latStretch;
    
    const fjordNoise = Math.sin(angle * 9) * 2 + Math.cos(angle * 13) * 1.5;
    const articNoise = (angle > Math.PI * 0.3 && angle < Math.PI * 0.7) ? Math.sin(angle * 5) * 3 : 0;
    
    points.push([baseLng + fjordNoise, baseLat + articNoise]);
  }
  
  return points;
}

function generateAustraliaContour() {
  const points = [];
  const numPoints = 45;
  
  for (let i = 0; i < numPoints; i++) {
    const angle = (i / numPoints) * Math.PI * 2;
    
    const isTop = angle > Math.PI * 0.8 && angle < Math.PI * 1.2;
    const gulfBump = isTop ? Math.sin((angle - Math.PI) * 5) * 5 : 0;
    
    const baseLng = 134 + Math.cos(angle) * 20;
    const baseLat = -26 + Math.sin(angle) * 13 - gulfBump;
    
    const noise = Math.sin(angle * 8) * 1.5 + Math.cos(angle * 12) * 1;
    
    points.push([baseLng + noise, baseLat + noise * 0.5]);
  }
  
  return points;
}

function generateIndiaContour() {
  const points = [];
  const numPoints = 40;
  
  for (let i = 0; i < numPoints; i++) {
    const angle = (i / numPoints) * Math.PI * 2;
    
    const isSouth = angle > Math.PI * 0.4 && angle < Math.PI * 0.9;
    const taper = isSouth ? 0.6 : 1;
    const point = isSouth ? Math.sin((angle - Math.PI * 0.65) * 4) * 3 : 0;
    
    const baseLng = 79 + Math.cos(angle) * 14 * taper;
    const baseLat = 23 + Math.sin(angle) * 12 - point;
    
    const noise = Math.sin(angle * 7) * 1.2;
    
    points.push([baseLng + noise, baseLat + noise * 0.5]);
  }
  
  return points;
}

function generateArgentinaContour() {
  const points = [];
  const numPoints = 35;
  
  for (let i = 0; i < numPoints; i++) {
    const progress = i / numPoints;
    const angle = progress * Math.PI * 2;
    
    const taper = 1 - progress * 0.7;
    
    const baseLng = -65 + Math.cos(angle + Math.PI * 0.2) * 8 * taper;
    const baseLat = -35 + Math.sin(angle + Math.PI * 0.2) * 18;
    
    const noise = Math.sin(angle * 6) * 1.5;
    
    points.push([baseLng + noise, baseLat + noise * 0.3]);
  }
  
  return points;
}

function generateMexicoContour() {
  const points = [];
  const numPoints = 35;
  
  for (let i = 0; i < numPoints; i++) {
    const angle = (i / numPoints) * Math.PI * 2;
    
    const isBaja = angle > Math.PI * 1.3 && angle < Math.PI * 1.7;
    const bajaNarrow = isBaja ? 0.3 : 1;
    
    const baseLng = -102 + Math.cos(angle + 0.5) * 12 * bajaNarrow;
    const baseLat = 24 + Math.sin(angle + 0.5) * 8;
    
    const noise = Math.sin(angle * 7) * 1.2;
    
    points.push([baseLng + noise, baseLat + noise * 0.4]);
  }
  
  return points;
}

function generateIndonesiaContour() {
  const points = [];
  const numPoints = 30;
  
  for (let i = 0; i < numPoints; i++) {
    const angle = (i / numPoints) * Math.PI * 2;
    
    const baseLng = 114 + Math.cos(angle) * 18;
    const baseLat = -1 + Math.sin(angle) * 6;
    
    const islandNoise = Math.sin(angle * 11) * 2 + Math.cos(angle * 7) * 1.5;
    
    points.push([baseLng + islandNoise, baseLat + islandNoise * 0.3]);
  }
  
  return points;
}

function generatePeruChileContour(centerLat, centerLng, height) {
  const points = [];
  const numPoints = 30;
  
  for (let i = 0; i < numPoints; i++) {
    const angle = (i / numPoints) * Math.PI * 2;
    
    const baseLng = centerLng + Math.cos(angle) * 3;
    const baseLat = centerLat + Math.sin(angle) * height;
    
    const andesNoise = Math.sin(angle * 8) * 0.8;
    
    points.push([baseLng + andesNoise, baseLat]);
  }
  
  return points;
}

function generateEuropeContour() {
  const points = [];
  const numPoints = 50;
  
  for (let i = 0; i < numPoints; i++) {
    const angle = (i / numPoints) * Math.PI * 2;
    
    const baseLng = 15 + Math.cos(angle - 0.3) * 18;
    const baseLat = 50 + Math.sin(angle - 0.3) * 10;
    
    const scandinaviaBump = (angle > Math.PI * 0.2 && angle < Math.PI * 0.5) ? 
      Math.sin((angle - Math.PI * 0.35) * 6) * 4 : 0;
    
    const iberiaBump = (angle > Math.PI * 0.9 && angle < Math.PI * 1.2) ? 3 : 0;
    
    const fjordsNoise = Math.sin(angle * 9) * 1.5;
    
    points.push([baseLng + fjordsNoise - iberiaBump, baseLat + scandinaviaBump]);
  }
  
  return points;
}

function generateAfricaContour() {
  const points = [];
  const numPoints = 50;
  
  for (let i = 0; i < numPoints; i++) {
    const angle = (i / numPoints) * Math.PI * 2;
    
    const baseLng = 18 + Math.cos(angle) * 25;
    const baseLat = 7 + Math.sin(angle) * 18;
    
    const hornBump = (angle > Math.PI * 0.6 && angle < Math.PI * 0.85) ? 
      Math.sin((angle - Math.PI * 0.7) * 8) * 4 : 0;
    
    const bulge = (angle > Math.PI * 1.3 && angle < Math.PI * 1.6) ? 3 : 0;
    
    const noise = Math.sin(angle * 7) * 1.5;
    
    points.push([baseLng + noise + hornBump, baseLat + noise * 0.5 + bulge]);
  }
  
  return points;
}