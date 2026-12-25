import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { SoundTrack } from "./components/SoundTrack";
import { Act1MomentHook } from "./scenes/Act1MomentHook";
import { Act2MacroSearch } from "./scenes/Act2MacroSearch";
import { Act3SemicircleWheel } from "./scenes/Act3SemicircleWheel";
import { Act4RacikCheckout } from "./scenes/Act4RacikCheckout";
import { Act5OwnerBento } from "./scenes/Act5OwnerBento";
import { Act6FinaleFanOut } from "./scenes/Act6FinaleFanOut";

// Master 30-second (900 frames @ 30fps, 1080x1920) agency-grade pitch commercial
export const WarmindoPitch: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#16100D" }}>
      <SoundTrack />

      <Sequence from={0} durationInFrames={120}>
        <Act1MomentHook />
      </Sequence>

      <Sequence from={120} durationInFrames={120}>
        <Act2MacroSearch />
      </Sequence>

      <Sequence from={240} durationInFrames={210}>
        <Act3SemicircleWheel />
      </Sequence>

      <Sequence from={450} durationInFrames={150}>
        <Act4RacikCheckout />
      </Sequence>

      <Sequence from={600} durationInFrames={180}>
        <Act5OwnerBento />
      </Sequence>

      <Sequence from={780} durationInFrames={120}>
        <Act6FinaleFanOut />
      </Sequence>
    </AbsoluteFill>
  );
};
