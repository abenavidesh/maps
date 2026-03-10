import React from "react"
import type { SvgPath } from "./mapSvg"

interface MapOverlayProps {
  paths: SvgPath[]
  width: number
  height: number
  onSegmentClick?: (index: { [key: string]: any; } | undefined) => void // callback opcional
  onSegmentMouseEnter?: (properties: { [key: string]: any }) => void // callback opcional
  onSegmentMouseLeave?: (properties: { [key: string]: any }) => void // callback opcional
}

export const MapOverlay: React.FC<MapOverlayProps> = ({
  paths,
  width,
  height,
  onSegmentClick,
  onSegmentMouseEnter,
  onSegmentMouseLeave
}) => {
  return (
    <svg
      width={width}
      height={height}
      style={{ position: "absolute", top: 0, left: 0, pointerEvents: "auto", zIndex: 9000 }}
    >
      {paths.map((p, i) => (
        <path
          key={i}
          d={p.d}
          stroke="red"
          strokeWidth={2}
          fill="rgba(255,0,0,0.2)"
          onClick={() => onSegmentClick?.(p.properties)}
          style={{ cursor: onSegmentClick ? "pointer" : "default" }}
          onMouseEnter={() => onSegmentMouseEnter?.(p?.properties as { [key: string]: any } | undefined ?? {} as { [key: string]: any })}
          onMouseLeave={() => onSegmentMouseLeave?.(p?.properties as { [key: string]: any } | undefined ?? {} as { [key: string]: any })}
        />
      ))}
    </svg>
  )
}