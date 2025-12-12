import React from "react";
import { AbsoluteFill } from "remotion";

interface ManuscriptGridProps {
  rows?: number;
  columns?: number;
  cellSize?: number;
  lineColor?: string;
  backgroundColor?: string;
}

export const ManuscriptGrid: React.FC<ManuscriptGridProps> = ({
  rows = 20,
  columns = 15,
  cellSize = 50,
  lineColor = "#d0d0d0",
  backgroundColor = "#faf8f3",
}) => {
  const width = columns * cellSize;
  const height = rows * cellSize;

  // Calculate centering offsets
  const offsetX = (1920 - width) / 2;
  const offsetY = (1080 - height) / 2;

  return (
    <AbsoluteFill style={{ backgroundColor }}>
      <svg
        width={1920}
        height={1080}
        style={{ position: "absolute", top: 0, left: 0 }}
      >
        <g transform={`translate(${offsetX}, ${offsetY})`}>
          {/* Draw vertical lines */}
          {Array.from({ length: columns + 1 }).map((_, i) => (
            <line
              key={`v-${i}`}
              x1={i * cellSize}
              y1={0}
              x2={i * cellSize}
              y2={height}
              stroke={lineColor}
              strokeWidth={i % 5 === 0 ? 2 : 1}
            />
          ))}

          {/* Draw horizontal lines */}
          {Array.from({ length: rows + 1 }).map((_, i) => (
            <line
              key={`h-${i}`}
              x1={0}
              y1={i * cellSize}
              x2={width}
              y2={i * cellSize}
              stroke={lineColor}
              strokeWidth={i % 5 === 0 ? 2 : 1}
            />
          ))}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
