import * as d3 from 'd3'
import { getCountryData } from '../data/countries.js'

export function latLngToVector3(lat, lng, radius) {
  const phi = (90 - lat) * (Math.PI / 180)
  const theta = (lng + 180) * (Math.PI / 180)

  const x = -radius * Math.sin(phi) * Math.cos(theta)
  const y = radius * Math.cos(phi)
  const z = radius * Math.sin(phi) * Math.sin(theta)

  return { x, y, z }
}

export function createScales() {
  const countries = getCountryData()

  const gdpExtent = d3.extent(countries, d => d.gdp)
  const populationExtent = d3.extent(countries, d => d.population)
  const areaExtent = d3.extent(countries, d => d.area)
  const densityExtent = d3.extent(countries, d => d.density)

  const heightScale = d3.scaleLinear()
    .range([0.1, 0.8])

  const colorScale = d3.scaleLinear()
    .domain(densityExtent)
    .range(['#2255ff', '#ff4444'])

  return {
    heightScale,
    colorScale,
    gdpExtent,
    populationExtent,
    areaExtent,
    densityExtent
  }
}

export function getHeightScale(dimension, scales) {
  const { heightScale, gdpExtent, populationExtent, areaExtent } = scales

  switch (dimension) {
    case 'gdp':
      return heightScale.domain(gdpExtent)
    case 'population':
      return heightScale.domain(populationExtent)
    case 'area':
      return heightScale.domain(areaExtent)
    default:
      return heightScale.domain(gdpExtent)
  }
}

export function formatNumber(num) {
  if (num >= 1000000000000) {
    return (num / 1000000000000).toFixed(2) + ' 万亿美元'
  } else if (num >= 1000000) {
    return (num / 1000000).toFixed(2) + ' 百万'
  } else if (num >= 1000) {
    return (num / 1000).toFixed(2) + ' 千'
  }
  return num.toFixed(2)
}
