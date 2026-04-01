export function generateCountryBorders() {
  const borders = [];
  
  const countries = [
    { id: 'USA', points: generatePolygonPoints(37.0902, -95.7129, 20, 25) },
    { id: 'CHN', points: generatePolygonPoints(35.8617, 104.1954, 25, 20) },
    { id: 'JPN', points: generatePolygonPoints(36.2048, 138.2529, 5, 8) },
    { id: 'DEU', points: generatePolygonPoints(51.1657, 10.4515, 6, 5) },
    { id: 'IND', points: generatePolygonPoints(20.5937, 78.9629, 15, 18) },
    { id: 'GBR', points: generatePolygonPoints(55.3781, -3.4360, 6, 4) },
    { id: 'FRA', points: generatePolygonPoints(46.2276, 2.2137, 9, 9) },
    { id: 'RUS', points: generatePolygonPoints(61.5240, 105.3188, 50, 25) },
    { id: 'CAN', points: generatePolygonPoints(56.1304, -106.3468, 30, 25) },
    { id: 'ITA', points: generatePolygonPoints(41.8719, 12.5674, 5, 10) },
    { id: 'BRA', points: generatePolygonPoints(-14.2350, -51.9253, 25, 25) },
    { id: 'AUS', points: generatePolygonPoints(-25.2744, 133.7751, 25, 20) },
    { id: 'KOR', points: generatePolygonPoints(35.9078, 127.7669, 3, 5) },
    { id: 'MEX', points: generatePolygonPoints(23.6345, -102.5528, 15, 12) },
    { id: 'ESP', points: generatePolygonPoints(40.4637, -3.7492, 8, 9) },
    { id: 'IDN', points: generatePolygonPoints(-0.7893, 113.9213, 12, 18) },
    { id: 'NLD', points: generatePolygonPoints(52.1326, 5.2913, 3, 2) },
    { id: 'SAU', points: generatePolygonPoints(23.8859, 45.0792, 18, 20) },
    { id: 'TUR', points: generatePolygonPoints(38.9637, 35.2433, 8, 5) },
    { id: 'CHE', points: generatePolygonPoints(46.8182, 8.2275, 3, 2) },
    { id: 'POL', points: generatePolygonPoints(51.9194, 19.1451, 6, 6) },
    { id: 'ARG', points: generatePolygonPoints(-38.4161, -63.6167, 15, 30) },
    { id: 'SWE', points: generatePolygonPoints(60.1282, 18.6435, 6, 15) },
    { id: 'NOR', points: generatePolygonPoints(60.4720, 8.4689, 5, 15) },
    { id: 'BEL', points: generatePolygonPoints(50.5039, 4.4699, 2, 2) },
    { id: 'AUT', points: generatePolygonPoints(47.5162, 14.5501, 4, 4) },
    { id: 'THA', points: generatePolygonPoints(15.8700, 100.9925, 7, 10) },
    { id: 'IRN', points: generatePolygonPoints(32.4279, 53.6880, 15, 15) },
    { id: 'ZAF', points: generatePolygonPoints(-30.5595, 22.9375, 12, 10) },
    { id: 'EGY', points: generatePolygonPoints(26.8206, 30.8025, 12, 12) },
    { id: 'NGA', points: generatePolygonPoints(9.0820, 8.6753, 8, 10) },
    { id: 'MYS', points: generatePolygonPoints(4.2105, 101.9758, 5, 8) },
    { id: 'PHL', points: generatePolygonPoints(12.8797, 121.7740, 5, 10) },
    { id: 'COL', points: generatePolygonPoints(4.5709, -74.2973, 6, 10) },
    { id: 'CHL', points: generatePolygonPoints(-35.6751, -71.5430, 3, 30) },
    { id: 'FIN', points: generatePolygonPoints(61.9241, 25.7482, 8, 10) },
    { id: 'PRT', points: generatePolygonPoints(39.3999, -8.2245, 3, 6) },
    { id: 'DNK', points: generatePolygonPoints(56.2639, 9.5018, 3, 4) },
    { id: 'ISR', points: generatePolygonPoints(31.0461, 34.8516, 2, 2) },
    { id: 'SGP', points: generatePolygonPoints(1.3521, 103.8198, 1, 1) },
    { id: 'NZL', points: generatePolygonPoints(-40.9006, 174.8860, 6, 10) },
    { id: 'IRL', points: generatePolygonPoints(53.1424, -7.6921, 3, 4) },
    { id: 'CZE', points: generatePolygonPoints(49.8175, 15.4730, 4, 3) },
    { id: 'ROU', points: generatePolygonPoints(45.9432, 24.9668, 5, 4) },
    { id: 'PER', points: generatePolygonPoints(-9.1900, -75.0152, 8, 12) },
    { id: 'VNM', points: generatePolygonPoints(14.0583, 108.2772, 5, 15) },
    { id: 'UKR', points: generatePolygonPoints(48.3794, 31.1656, 10, 15) },
    { id: 'PAK', points: generatePolygonPoints(30.3753, 69.3451, 10, 15) },
    { id: 'BGD', points: generatePolygonPoints(23.6850, 90.3563, 5, 5) }
  ];

  return countries;
}

function generatePolygonPoints(centerLat, centerLng, widthDeg, heightDeg) {
  const points = [];
  const numPoints = 16;
  
  for (let i = 0; i < numPoints; i++) {
    const angle = (i / numPoints) * Math.PI * 2;
    const noise = (Math.sin(angle * 3) + Math.cos(angle * 5)) * 0.2;
    const r = 0.7 + noise * 0.3;
    
    const lat = centerLat + Math.sin(angle) * heightDeg * 0.5 * r;
    const lng = centerLng + Math.cos(angle) * widthDeg * 0.5 * r;
    
    points.push([lng, lat]);
  }
  
  return points;
}