import React from "react";
import { Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";

const BackgroundMusic: React.FC = () => {
  const frame = useCurrentFrame();
  const vol = interpolate(
    frame,
    [0, 12, 100, 106, 120, 128, 855, 900],
    [0, 0.36, 0.36, 0.78, 0.78, 0.42, 0.42, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <Audio
      src={staticFile("intro-motion-mobile.mp4")}
      loop
      volume={vol}
    />
  );
};

type SfxCue = {
  from: number;
  file: "click.wav" | "pop.wav" | "tick.wav" | "whoosh.wav" | "ping.wav" | "chime.wav" | "thump.wav";
  volume?: number;
};

const SFX_CUES: SfxCue[] = [
  // Act 1: Bento chat + ticks + pattern interrupts + ramen flash
  { from: 14, file: "ping.wav", volume: 0.42 },
  { from: 38, file: "ping.wav", volume: 0.48 },
  { from: 56, file: "tick.wav", volume: 0.25 },
  { from: 74, file: "thump.wav", volume: 0.58 },
  { from: 88, file: "thump.wav", volume: 0.52 },
  { from: 103, file: "whoosh.wav", volume: 0.60 },

  // Act 2: Macro typing "Mie Jebew" + pop-out + tap + ribbon wipe
  { from: 128, file: "click.wav", volume: 0.32 },
  { from: 132, file: "click.wav", volume: 0.30 },
  { from: 136, file: "click.wav", volume: 0.34 },
  { from: 140, file: "click.wav", volume: 0.28 },
  { from: 144, file: "click.wav", volume: 0.32 },
  { from: 148, file: "click.wav", volume: 0.30 },
  { from: 152, file: "click.wav", volume: 0.34 },
  { from: 156, file: "click.wav", volume: 0.32 },
  { from: 175, file: "pop.wav", volume: 0.52 },
  { from: 214, file: "click.wav", volume: 0.48 },
  { from: 222, file: "whoosh.wav", volume: 0.62 },

  // Act 3: Semicircle wheel tap, step, mascot random orbit ticks, pop-out, gold circle wipe
  { from: 268, file: "click.wav", volume: 0.48 },
  { from: 274, file: "tick.wav", volume: 0.42 },
  { from: 282, file: "tick.wav", volume: 0.36 },
  { from: 318, file: "pop.wav", volume: 0.55 },
  { from: 324, file: "tick.wav", volume: 0.42 },
  { from: 330, file: "tick.wav", volume: 0.42 },
  { from: 336, file: "tick.wav", volume: 0.42 },
  { from: 342, file: "tick.wav", volume: 0.40 },
  { from: 349, file: "tick.wav", volume: 0.38 },
  { from: 357, file: "tick.wav", volume: 0.36 },
  { from: 367, file: "tick.wav", volume: 0.34 },
  { from: 378, file: "tick.wav", volume: 0.30 },
  { from: 388, file: "pop.wav", volume: 0.56 },
  { from: 430, file: "click.wav", volume: 0.50 },
  { from: 434, file: "whoosh.wav", volume: 0.65 },

  // Act 4: Spicy level taps + kepedesan pop + checkout sheet + confirmation chime
  { from: 464, file: "click.wav", volume: 0.45 },
  { from: 482, file: "click.wav", volume: 0.48 },
  { from: 500, file: "thump.wav", volume: 0.50 },
  { from: 502, file: "pop.wav", volume: 0.56 },
  { from: 514, file: "pop.wav", volume: 0.40 },
  { from: 530, file: "whoosh.wav", volume: 0.52 },
  { from: 564, file: "click.wav", volume: 0.46 },
  { from: 567, file: "chime.wav", volume: 0.60 },

  // Act 5: 2-beat contrast flips + Owner Bento widgets pop
  { from: 600, file: "thump.wav", volume: 0.52 },
  { from: 622, file: "thump.wav", volume: 0.56 },
  { from: 644, file: "whoosh.wav", volume: 0.56 },
  { from: 668, file: "pop.wav", volume: 0.44 },
  { from: 682, file: "pop.wav", volume: 0.44 },
  { from: 696, file: "pop.wav", volume: 0.44 },
  { from: 710, file: "pop.wav", volume: 0.44 },
  { from: 726, file: "click.wav", volume: 0.45 },

  // Act 6: 3-beat rapid punch + 3-phone fan-out + finale chime
  { from: 780, file: "thump.wav", volume: 0.55 },
  { from: 792, file: "thump.wav", volume: 0.58 },
  { from: 804, file: "thump.wav", volume: 0.62 },
  { from: 816, file: "whoosh.wav", volume: 0.65 },
  { from: 834, file: "chime.wav", volume: 0.64 },
];

export const SoundTrack: React.FC = () => {
  return (
    <>
      <BackgroundMusic />
      {SFX_CUES.map((cue, idx) => (
        <Sequence key={`${cue.file}-${cue.from}-${idx}`} from={cue.from} durationInFrames={30} layout="none">
          <Audio src={staticFile(`sfx/${cue.file}`)} volume={cue.volume ?? 0.5} />
        </Sequence>
      ))}
    </>
  );
};
