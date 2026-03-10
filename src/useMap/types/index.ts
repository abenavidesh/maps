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

export type Geometry =
  | { type: "Point"; coordinates: Position }
  | { type: "MultiPoint"; coordinates: Position[] }
  | { type: "LineString"; coordinates: Position[] }
  | { type: "MultiLineString"; coordinates: Position[][] }
  | { type: "Polygon"; coordinates: Position[][] }
  | { type: "MultiPolygon"; coordinates: Position[][][] }
  | { type: "GeometryCollection"; geometries: Geometry[] }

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