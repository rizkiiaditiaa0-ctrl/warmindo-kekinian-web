import React from "react";
import { Composition } from "remotion";
import { WarmindoPitch } from "./WarmindoPitch";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="WarmindoPitch"
      component={WarmindoPitch}
      durationInFrames={900}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
