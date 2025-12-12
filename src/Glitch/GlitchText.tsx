import React from "react";
import { interpolate, useCurrentFrame, random } from "remotion";

interface GlitchTextProps {
  text: string;
  x: number;
  y: number;
  startFrame: number;
  endFrame: number;
  formDuration?: number;
  glitchIntensity?: number;
  fontSize?: number;
}

export const GlitchText: React.FC<GlitchTextProps> = ({
  text,
  x,
  y,
  startFrame,
  endFrame,
  formDuration = 20,
  glitchIntensity = 1,
  fontSize = 60,
}) => {
  const frame = useCurrentFrame();

  // Don't render if outside of time range
  if (frame < startFrame || frame > endFrame) {
    return null;
  }

  const localFrame = frame - startFrame;

  // Formation animation (0 to 1)
  const formation = interpolate(
    localFrame,
    [0, formDuration],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  // Fade out at the end
  const fadeOutDuration = 15;
  const opacity = interpolate(
    frame,
    [endFrame - fadeOutDuration, endFrame],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  // Glitch effects - more intense during formation
  const glitchAmount = (1 - formation) * glitchIntensity;

  // Random seed based on text for consistency
  const seed = text.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);

  // RGB channel shift
  const rgbShift = glitchAmount * 5 * Math.sin(frame * 0.5 + seed);

  // Random glitch spikes
  const glitchSpike = random(seed + Math.floor(frame / 3)) > 0.7 ? random(seed + frame) * glitchAmount * 20 : 0;

  // Distortion
  const distortion = glitchAmount * 100;

  // Scanline movement
  const scanlineY = ((frame * 10) % 1080);

  // Noise reveal effect
  const noiseReveal = 1 - formation;

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        opacity: opacity,
      }}
    >
      {/* Main text with glitch effects */}
      <div
        style={{
          position: "relative",
          fontSize: `${fontSize}px`,
          fontFamily: "'Arial Black', 'MS Gothic', sans-serif",
          fontWeight: 900,
          letterSpacing: "0.05em",
          color: "#ffffff",
          textShadow: "2px 2px 4px rgba(0,0,0,0.8)",
        }}
      >
        {/* Red channel */}
        <div
          style={{
            position: "absolute",
            color: "#ff0000",
            mixBlendMode: "screen",
            transform: `translate(${-rgbShift - glitchSpike}px, 0)`,
            opacity: 0.8,
            filter: `blur(${glitchAmount}px)`,
          }}
        >
          {text}
        </div>

        {/* Green channel */}
        <div
          style={{
            position: "absolute",
            color: "#00ff00",
            mixBlendMode: "screen",
            transform: `translate(0, ${rgbShift / 2}px)`,
            opacity: 0.8,
            filter: `blur(${glitchAmount * 0.5}px)`,
          }}
        >
          {text}
        </div>

        {/* Blue channel */}
        <div
          style={{
            position: "absolute",
            color: "#0000ff",
            mixBlendMode: "screen",
            transform: `translate(${rgbShift + glitchSpike}px, 0)`,
            opacity: 0.8,
            filter: `blur(${glitchAmount}px)`,
          }}
        >
          {text}
        </div>

        {/* Main white text */}
        <div
          style={{
            position: "relative",
            color: "#ffffff",
            filter: `contrast(${1 + glitchAmount * 0.5}) brightness(${1 + glitchAmount * 0.3})`,
            transform: `scaleX(${1 + glitchSpike * 0.01})`,
          }}
        >
          {text}
        </div>

        {/* Noise overlay during formation */}
        {noiseReveal > 0.1 && (
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              background: `repeating-linear-gradient(
                0deg,
                rgba(255,255,255,${noiseReveal * 0.3}) 0px,
                rgba(0,0,0,${noiseReveal * 0.3}) 2px,
                rgba(255,255,255,${noiseReveal * 0.3}) 4px
              )`,
              pointerEvents: "none",
              mixBlendMode: "overlay",
            }}
          />
        )}
      </div>

      {/* Scanline effect */}
      {glitchAmount > 0.3 && (
        <div
          style={{
            position: "absolute",
            top: scanlineY % 100,
            left: -20,
            width: "120%",
            height: 2,
            background: "rgba(255,255,255,0.5)",
            boxShadow: "0 0 10px rgba(255,255,255,0.8)",
            pointerEvents: "none",
          }}
        />
      )}
    </div>
  );
};
