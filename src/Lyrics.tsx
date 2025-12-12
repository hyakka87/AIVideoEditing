import React from "react";
import { AbsoluteFill } from "remotion";
import { VerticalLyric } from "./Lyrics/VerticalLyric";
import { sampleLyrics, LyricLine } from "./Lyrics/lyricsData";
import { z } from "zod";

export const lyricsSchema = z.object({
  backgroundColor: z.string(),
  gridLineColor: z.string(),
  textColor: z.string(),
  cellSize: z.number(),
});

export const Lyrics: React.FC<z.infer<typeof lyricsSchema>> = ({
  backgroundColor = "#f5f5dc",
  gridLineColor = "#c0c0c0",
  textColor = "#333333",
  cellSize = 50,
}) => {
  const maxCharsPerLine = 20; // 一行20字詰め

  return (
    <AbsoluteFill style={{ backgroundColor: "#ffffff" }}>
      {/* Lyrics with individual manuscript cells at random positions */}
      {sampleLyrics.map((lyric: LyricLine, index: number) => {
        return (
          <VerticalLyric
            key={index}
            text={lyric.text}
            x={lyric.x}
            y={lyric.y}
            startFrame={lyric.startFrame}
            endFrame={lyric.endFrame}
            cellSize={cellSize}
            gridLineColor={gridLineColor}
            textColor={textColor}
            backgroundColor={backgroundColor}
          />
        );
      })}
    </AbsoluteFill>
  );
};
