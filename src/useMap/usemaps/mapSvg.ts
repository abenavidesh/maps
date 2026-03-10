import type { Feature, GeoJSON } from "../types";

export type SvgPoint = { x: number; y: number }
export type SvgPath = { d: string, properties?: { [key: string]: any } | undefined }

export function projectPoint(
  lon: number,
  lat: number,
  zoom: number,
  tileOriginX: number,
  tileOriginY: number
): SvgPoint {
  const tileX = ((lon + 180) / 360) * Math.pow(2, zoom) * 256
  const tileY =
    ((1 -
      Math.log(Math.tan((lat * Math.PI) / 180) +
        1 / Math.cos((lat * Math.PI) / 180)) /
        Math.PI) /
      2) *
    Math.pow(2, zoom) *
    256

  return { x: tileX - tileOriginX, y: tileY - tileOriginY }
}

function coordsToSvgPath(coords: [number, number][], zoom: number, tileOriginX: number, tileOriginY: number) {
  if (!coords.length) return ""
  const start = projectPoint(coords[0][0], coords[0][1], zoom, tileOriginX, tileOriginY)
  let d = `M ${start.x} ${start.y}`
  for (let i = 1; i < coords.length; i++) {
    const p = projectPoint(coords[i][0], coords[i][1], zoom, tileOriginX, tileOriginY)
    d += ` L ${p.x} ${p.y}`
  }
  d += " Z" // cerrar path
  return d
}

function extractCoords(feature: Feature): [number, number][][] {
  const geom = feature.geometry
  switch (geom.type) {
    case "Polygon":
      return geom.coordinates as [number, number][][]
    case "MultiPolygon":
      return geom.coordinates.flat() as [number, number][][]
    default:
      return [] as [number, number][][]
  }
}

export function geoJsonToSvgPaths(
  geojson: GeoJSON,
  zoom: number,
  tileOriginX: number,
  tileOriginY: number
): SvgPath[] & { properties?: { [key: string]: any } }[] {
  const paths: SvgPath[] & { properties?: { [key: string]: any } }[] = []

  geojson.features.forEach(feature => {
    const polygons = extractCoords(feature)
    polygons.forEach(polygon => {
      const d = coordsToSvgPath(polygon, zoom, tileOriginX, tileOriginY)
      if (d) paths.push({ d, properties: feature.properties })
    })
  })

  return paths
}