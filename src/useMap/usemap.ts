import { useMemo } from "react"
import type { GeoJSON, GeoJSONInput, Tile } from "./types"
import { getBoundingBox, latToTileY, lonToTileX } from "./latLon"


export const ZOOM_LEVELS_DICT: { [description: string]: number } = {
  "Todo el mundo en un tile": 0,
  "Continentes": 1,
  "Países grandes": 2,
  "Regiones o estados grandes": 3,
  "Regiones medianas": 4,
  "Provincias / estados": 5,
  "Ciudades grandes": 6,
  "Ciudades": 7,
  "Barrios grandes": 8,
  "Barrios / pueblos": 9,
  "Calles principales": 10,
  "Calles / bloques": 11,
  "Calles locales": 12,
  "Detalle de calles": 13,
  "Detalle de calles + edificios": 14,
  "Detalle de edificios": 15,
  "Detalle de edificios + objetos": 16,
  "Detalle muy fino": 17,
  "Detalle máximo de OSM": 18,
  "Solo algunos servicios lo soportan": 19
}

export function getMapCenter(tiles: { offsetX: number; offsetY: number }[]) {
  const minX = Math.min(...tiles.map(t => t.offsetX))
  const maxX = Math.max(...tiles.map(t => t.offsetX))
  const minY = Math.min(...tiles.map(t => t.offsetY))
  const maxY = Math.max(...tiles.map(t => t.offsetY))

  return {
    x: (minX + maxX + 1) * 256 / 2,
    y: (minY + maxY + 1) * 256 / 2
  }
}


  export function useTileUrls(geojson: GeoJSONInput | null, zoom: number) {
  return useMemo(() => {
    if (!geojson) return []

    const fc: GeoJSON =
      geojson.type === "Feature"
        ? { type: "FeatureCollection", features: [geojson] }
        : geojson

    const bbox = getBoundingBox(fc)

    const minX = lonToTileX(bbox.minLon, zoom)
    const maxX = lonToTileX(bbox.maxLon, zoom)
    const minY = latToTileY(bbox.maxLat, zoom)
    const maxY = latToTileY(bbox.minLat, zoom)

    const tiles: Tile[] = []

    for (let x = minX; x <= maxX; x++) {
      for (let y = minY; y <= maxY; y++) {
        tiles.push({
          x,
          y,
          z: zoom,
          url: `https://tile.openstreetmap.org/${zoom}/${x}/${y}.png`,
          offsetX: x - minX, // <--- nuevo
          offsetY: y - minY  // <--- nuevo
        })
      }
    }

    return tiles
  }, [geojson, zoom])
}