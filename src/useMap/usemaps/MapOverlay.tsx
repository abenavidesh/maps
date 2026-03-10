import type { SvgPath } from "./mapSvg"

export const MapOverlay = ({
  paths,
  width,
  height
}: {
  paths: SvgPath[]
  width: number
  height: number
}) => {
  return (
    <svg
      width={width}
      height={height}
      style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
    >
      {paths.map((p, i) => (
        <path
          key={i}
          d={p.d}
          stroke="red"
          strokeWidth={2}
          fill="rgba(255,0,0,0.2)"
        />
      ))}
    </svg>
  )
}