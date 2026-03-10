import { useTileUrls } from "./useMap/usemap"
import costaRicaGeoJSON from "./maps/10806.json"
import type { GeoJSON, GeoJSONInput } from "./useMap/types"
import { geoJsonToSvgPaths } from "./useMap/usemaps/mapSvg"
import { MapOverlay } from "./useMap/usemaps/MapOverlay"

function App() {
  const zoom = 13 // esto puede cambiar dinámicamente
  const tiles = useTileUrls(costaRicaGeoJSON as unknown as GeoJSONInput, zoom)

  // Evitar errores si tiles aún no se calcularon
  if (!tiles.length) return <div>Cargando mapa...</div>

  // Calcular los offsets mínimos de tiles para normalizar coordenadas
  const minX = Math.min(...tiles.map(t => t.x))
  const minY = Math.min(...tiles.map(t => t.y))
  const maxX = Math.max(...tiles.map(t => t.x))
  const maxY = Math.max(...tiles.map(t => t.y))
  const tileOriginX = minX * 256
  const tileOriginY = minY * 256

  // Convertir el GeoJSON a paths SVG relativos a los tiles
  const fc =
    (costaRicaGeoJSON as unknown as GeoJSONInput).type === "Feature"
      ? { type: "FeatureCollection", features: [costaRicaGeoJSON as any] }
      : (costaRicaGeoJSON as unknown as GeoJSONInput)

  const paths = geoJsonToSvgPaths(fc as unknown as GeoJSON, zoom, tileOriginX, tileOriginY)

  // Calcular tamaño del SVG (tamaño total del mapa en píxeles)
  const width = (maxX - minX + 1) * 256
  const height = (maxY - minY + 1) * 256

  return (
    <div style={{ position: "relative", width, height }}>
      {/* Renderizar tiles */}
      {tiles.map(t => (
        <img
          key={`${t.x}-${t.y}`}
          src={t.url}
          style={{
            WebkitUserSelect: "none",
            MozUserSelect: "none",
            msUserSelect: "none",  
            position: "absolute",
            left: (t.x - minX) * 256,
            top: (t.y - minY) * 256,
            width: 256,
            height: 256
          }}
        />
      ))}
      <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", zIndex: 800 }}></div>
      {/* Renderizar SVG encima */}
      <MapOverlay
        paths={paths}
        width={width}
        height={height}
        onSegmentClick={(properties) => console.log("Click en segmento:", properties)}
        onSegmentMouseEnter={(properties) => console.log("Mouse enter en segmento:", properties)}
        onSegmentMouseLeave={(properties) => console.log("Mouse leave en segmento:", properties)}
/>    </div>
  )
}

export default App