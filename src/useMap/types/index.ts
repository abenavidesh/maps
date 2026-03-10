export interface Tile {
  x: number
  y: number
  z: number
  url: string
  offsetX: number
  offsetY: number
}

export interface BoundingBox {
  minLat: number
  minLon: number
  maxLat: number
  maxLon: number
}

export type Position = [number, number] | [number, number, number] // lon, lat, (opcional alt)

export interface Geometry {
  type:
    | "Point"
    | "LineString"
    | "Polygon"
    | "MultiPolygon"
    | "MultiLineString"
    | "MultiPoint"
    | "GeometryCollection"
  coordinates?: any // Puede ser más específico si se prefiere: Position | Position[] | Position[][] | Position[][][]
  geometries?: Geometry[] // Solo para GeometryCollection
}

export type Feature = {
  type: "Feature"
  properties?: { [key: string]: any }
  geometry: Geometry
}

export type GeoJSON = {
  type: "FeatureCollection"
  features: Feature[]
}

export type GeoJSONInput = Feature | GeoJSON