import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";

interface VerticalLyricProps {
  text: string;
  x: number;
  y: number;
  startFrame: number;
  endFrame: number;
  fadeInDuration?: number;
  fadeOutDuration?: number;
  cellSize?: number;
  gridLineColor?: string;
  textColor?: string;
  backgroundColor?: string;
}

export const VerticalLyric: React.FC<VerticalLyricProps> = ({
  text,
  x,
  y,
  startFrame,
  endFrame,
  fadeInDuration = 15,
  fadeOutDuration = 15,
  cellSize = 50,
  gridLineColor = "#d0d0d0",
  textColor = "#333333",
  backgroundColor = "#faf8f3",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Calculate opacity based on current frame
  const opacity = interpolate(
    frame,
    [
      startFrame,
      startFrame + fadeInDuration,
      endFrame - fadeOutDuration,
      endFrame,
    ],
    [0, 1, 1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  // Don't render if outside of time range
  if (frame < startFrame || frame > endFrame) {
    return null;
  }

  const charCount = text.length;
  const gridHeight = charCount * cellSize;
  const fontSize = cellSize * 0.7; // Font size is 70% of cell size

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        opacity: opacity,
      }}
    >
      {/* Manuscript grid cells for this line */}
      <svg
        width={cellSize}
        height={gridHeight}
        style={{ position: "absolute", top: 0, left: 0 }}
      >
        <rect
          x={0}
          y={0}
          width={cellSize}
          height={gridHeight}
          fill={backgroundColor}
        />
        {/* Draw horizontal lines for each character cell */}
        {Array.from({ length: charCount + 1 }).map((_, i) => (
          <line
            key={`h-${i}`}
            x1={0}
            y1={i * cellSize}
            x2={cellSize}
            y2={i * cellSize}
            stroke={gridLineColor}
            strokeWidth={1}
          />
        ))}
        {/* Draw vertical borders */}
        <line
          x1={0}
          y1={0}
          x2={0}
          y2={gridHeight}
          stroke={gridLineColor}
          strokeWidth={1}
        />
        <line
          x1={cellSize}
          y1={0}
          x2={cellSize}
          y2={gridHeight}
          stroke={gridLineColor}
          strokeWidth={1}
        />
      </svg>

      {/* Text positioned in cells */}
      <div
        style={{
          position: "absolute",
          left: cellSize / 2,
          top: 0,
          writingMode: "vertical-rl",
          textOrientation: "upright",
          fontSize: `${fontSize}px`,
          color: textColor,
          fontFamily: "'Noto Sans JP', 'MS Gothic', 'Yu Gothic', sans-serif",
          fontWeight: 500,
          lineHeight: `${cellSize}px`,
          letterSpacing: "0",
          whiteSpace: "nowrap",
          transform: "translateX(-50%)",
          paddingTop: `${(cellSize - fontSize) / 2}px`,
        }}
      >
        {text}
      </div>
    </div>
  );
};
