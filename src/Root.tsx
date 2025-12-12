import { Composition } from "remotion";
import { HelloWorld, myCompSchema } from "./HelloWorld";
import { Logo, myCompSchema2 } from "./HelloWorld/Logo";
import { Lyrics, lyricsSchema } from "./Lyrics";
import { GlitchLyrics, glitchLyricsSchema } from "./GlitchLyrics";

// Each <Composition> is an entry in the sidebar!

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        // You can take the "id" to render a video:
        // npx remotion render HelloWorld
        id="HelloWorld"
        component={HelloWorld}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
        // You can override these props for each render:
        // https://www.remotion.dev/docs/parametrized-rendering
        schema={myCompSchema}
        defaultProps={{
          titleText: "Welcome to Remotion",
          titleColor: "#000000",
          logoColor1: "#91EAE4",
          logoColor2: "#86A8E7",
        }}
      />

      {/* Mount any React component to make it show up in the sidebar and work on it individually! */}
      <Composition
        id="OnlyLogo"
        component={Logo}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
        schema={myCompSchema2}
        defaultProps={{
          logoColor1: "#91dAE2" as const,
          logoColor2: "#86A8E7" as const,
        }}
      />

      {/* Lyrics composition with manuscript paper style */}
      <Composition
        id="Lyrics"
        component={Lyrics}
        durationInFrames={3000}
        fps={30}
        width={1920}
        height={1080}
        schema={lyricsSchema}
        defaultProps={{
          backgroundColor: "#f5f5dc",
          gridLineColor: "#c0c0c0",
          textColor: "#333333",
          cellSize: 50,
        }}
      />

      {/* Glitch Lyrics composition - Distorted, noise-filled text animation */}
      <Composition
        id="GlitchLyrics"
        component={GlitchLyrics}
        durationInFrames={2760}
        fps={30}
        width={1920}
        height={1080}
        schema={glitchLyricsSchema}
        defaultProps={{
          backgroundColor: "#000000",
          fontSize: 60,
          glitchIntensity: 1,
        }}
      />
    </>
  );
};
