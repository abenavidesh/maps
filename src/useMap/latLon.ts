import type { BoundingBox, GeoJSON } from "./types"

export function lonToTileX(lon: number, zoom: number): number {
    return Math.floor(((lon + 180) / 360) * Math.pow(2, zoom))
  }
  
  export function latToTileY(lat: number, zoom: number): number {
    const rad = (lat * Math.PI) / 180
  
    return Math.floor(
      ((1 - Math.log(Math.tan(rad) + 1 / Math.cos(rad)) / Math.PI) / 2) *
        Math.pow(2, zoom)
    )
  }

  export function getBoundingBox(geojson: GeoJSON): BoundingBox {
    let minLat = Infinity
    let minLon = Infinity
    let maxLat = -Infinity
    let maxLon = -Infinity
  
    const processCoords = (coords: any): void => {
      coords.forEach((c: any) => {
        if (Array.isArray(c[0])) {
          processCoords(c)
        } else {
          const [lon, lat] = c
  
          minLat = Math.min(minLat, lat)
          minLon = Math.min(minLon, lon)
          maxLat = Math.max(maxLat, lat)
          maxLon = Math.max(maxLon, lon)
        }
      })
    }
  
    geojson.features.forEach((feature) => {
      processCoords(feature.geometry.coordinates)
    })
  
    return { minLat, minLon, maxLat, maxLon }
  }