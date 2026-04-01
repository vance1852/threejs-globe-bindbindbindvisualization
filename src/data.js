const mockCountries = [
  {
    id: "USA",
    name: "美国",
    nameEn: "United States of America",
    lon: -98.0,
    lat: 38.0,
    gdp: 25462700,
    population: 331900000,
    area: 9833517,
  },
  {
    id: "CHN",
    name: "中国",
    nameEn: "China",
    lon: 116.4,
    lat: 39.9,
    gdp: 17963170,
    population: 1412000000,
    area: 9596960,
  },
  {
    id: "JPN",
    name: "日本",
    nameEn: "Japan",
    lon: 139.7,
    lat: 35.7,
    gdp: 4231143,
    population: 125700000,
    area: 377975,
  },
  {
    id: "DEU",
    name: "德国",
    nameEn: "Germany",
    lon: 13.4,
    lat: 52.5,
    gdp: 4072192,
    population: 83200000,
    area: 357114,
  },
  {
    id: "IND",
    name: "印度",
    nameEn: "India",
    lon: 77.2,
    lat: 28.6,
    gdp: 3534743,
    population: 1408000000,
    area: 3287263,
  },
  {
    id: "GBR",
    name: "英国",
    nameEn: "United Kingdom",
    lon: -0.1,
    lat: 51.5,
    gdp: 3158938,
    population: 67300000,
    area: 243610,
  },
  {
    id: "FRA",
    name: "法国",
    nameEn: "France",
    lon: 2.4,
    lat: 48.9,
    gdp: 2922989,
    population: 67700000,
    area: 640679,
  },
  {
    id: "BRA",
    name: "巴西",
    nameEn: "Brazil",
    lon: -47.9,
    lat: -15.8,
    gdp: 1920096,
    population: 214300000,
    area: 8515767,
  },
  {
    id: "ITA",
    name: "意大利",
    nameEn: "Italy",
    lon: 12.5,
    lat: 41.9,
    gdp: 2006780,
    population: 59100000,
    area: 301338,
  },
  {
    id: "CAN",
    name: "加拿大",
    nameEn: "Canada",
    lon: -75.7,
    lat: 45.4,
    gdp: 1988699,
    population: 38200000,
    area: 9984670,
  },
  {
    id: "KOR",
    name: "韩国",
    nameEn: "South Korea",
    lon: 127.0,
    lat: 37.5,
    gdp: 1810963,
    population: 51800000,
    area: 100210,
  },
  {
    id: "RUS",
    name: "俄罗斯",
    nameEn: "Russia",
    lon: 37.6,
    lat: 55.8,
    gdp: 1780000,
    population: 144100000,
    area: 17098242,
  },
  {
    id: "AUS",
    name: "澳大利亚",
    nameEn: "Australia",
    lon: 149.1,
    lat: -35.3,
    gdp: 1675419,
    population: 25700000,
    area: 7692024,
  },
  {
    id: "ESP",
    name: "西班牙",
    nameEn: "Spain",
    lon: -3.7,
    lat: 40.4,
    gdp: 1493442,
    population: 47400000,
    area: 505990,
  },
  {
    id: "MEX",
    name: "墨西哥",
    nameEn: "Mexico",
    lon: -99.1,
    lat: 19.4,
    gdp: 1411615,
    population: 128900000,
    area: 1964375,
  },
  {
    id: "IDN",
    name: "印度尼西亚",
    nameEn: "Indonesia",
    lon: 106.8,
    lat: -6.2,
    gdp: 1289429,
    population: 273500000,
    area: 1904569,
  },
  {
    id: "NLD",
    name: "荷兰",
    nameEn: "Netherlands",
    lon: 4.9,
    lat: 52.4,
    gdp: 1012692,
    population: 17500000,
    area: 41543,
  },
  {
    id: "SAU",
    name: "沙特阿拉伯",
    nameEn: "Saudi Arabia",
    lon: 46.7,
    lat: 24.7,
    gdp: 1108149,
    population: 35900000,
    area: 2149690,
  },
  {
    id: "TUR",
    name: "土耳其",
    nameEn: "Turkey",
    lon: 32.9,
    lat: 39.9,
    gdp: 905988,
    population: 84800000,
    area: 783562,
  },
  {
    id: "ARG",
    name: "阿根廷",
    nameEn: "Argentina",
    lon: -58.4,
    lat: -34.6,
    gdp: 488214,
    population: 45800000,
    area: 2780400,
  }
];

function calculateDerivedData(countries) {
  return countries.map((country) => ({
    ...country,
    populationDensity: country.population / country.area,
  }));
}

export const countryData = calculateDerivedData(mockCountries);

export function getExtent(data, key) {
  const values = data.map((d) => d[key]);
  return [Math.min(...values), Math.max(...values)];
}

export function formatNumber(num) {
  if (num >= 1000000000) {
    return (num / 1000000000).toFixed(2) + "B";
  } else if (num >= 1000000) {
    return (num / 1000000).toFixed(2) + "M";
  } else if (num >= 1000) {
    return (num / 1000).toFixed(2) + "K";
  }
  return num.toFixed(2);
}

export function formatGDP(gdp) {
  return "$" + formatNumber(gdp);
}

export async function loadGeoJSON() {
  try {
    const response = await fetch(
      "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json",
    );
    const topojsonData = await response.json();
    return topojsonData;
  } catch (error) {
    console.warn("无法从 CDN 加载 GeoJSON，使用内置数据", error);
    return generateSimpleGeoJSON();
  }
}

function generateSimpleGeoJSON() {
  const features = mockCountries.map((country) => ({
    type: "Feature",
    properties: {
      name: country.name,
      id: country.id,
    },
    geometry: {
      type: "Point",
      coordinates: [country.lon, country.lat],
    },
  }));

  return {
    type: "Topology",
    objects: {
      countries: {
        type: "GeometryCollection",
        geometries: features.map((f) => ({
          type: "Point",
          coordinates: f.geometry.coordinates,
          properties: f.properties,
        })),
      },
    },
  };
}
