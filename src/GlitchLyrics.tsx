import React from "react";
import { AbsoluteFill, useCurrentFrame, random } from "remotion";
import { GlitchText } from "./Glitch/GlitchText";
import { sampleGlitchLyrics, GlitchLyricLine } from "./Glitch/glitchLyricsData";
import { z } from "zod";

export const glitchLyricsSchema = z.object({
  backgroundColor: z.string(),
  fontSize: z.number(),
  glitchIntensity: z.number(),
});

export const GlitchLyrics: React.FC<z.infer<typeof glitchLyricsSchema>> = ({
  backgroundColor = "#000000",
  fontSize = 60,
  glitchIntensity = 1,
}) => {
  const frame = useCurrentFrame();

  // Random background noise
  const noiseOpacity = random(Math.floor(frame / 2)) * 0.05;

  return (
    <AbsoluteFill style={{ backgroundColor }}>
      {/* Subtle background noise */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background: `repeating-linear-gradient(
            0deg,
            transparent 0px,
            rgba(255,255,255,${noiseOpacity}) 2px,
            transparent 4px
          )`,
          pointerEvents: "none",
          mixBlendMode: "overlay",
        }}
      />

      {/* Random scanlines */}
      {random(frame) > 0.95 && (
        <div
          style={{
            position: "absolute",
            top: random(frame + 1) * 1080,
            left: 0,
            width: "100%",
            height: 3,
            background: "rgba(255,255,255,0.3)",
            boxShadow: "0 0 20px rgba(255,255,255,0.5)",
            pointerEvents: "none",
          }}
        />
      )}

      {/* Vignette effect */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background: "radial-gradient(circle, transparent 40%, rgba(0,0,0,0.7) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Glitch lyrics */}
      {sampleGlitchLyrics.map((lyric: GlitchLyricLine, index: number) => {
        return (
          <GlitchText
            key={index}
            text={lyric.text}
            x={lyric.x}
            y={lyric.y}
            startFrame={lyric.startFrame}
            endFrame={lyric.endFrame}
            fontSize={fontSize}
            glitchIntensity={glitchIntensity}
            formDuration={20}
          />
        );
      })}
    </AbsoluteFill>
  );
};
