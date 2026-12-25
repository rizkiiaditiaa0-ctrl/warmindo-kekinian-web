import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../theme";

type TapRippleProps = {
  triggerFrame: number;
  x: number;
  y: number;
  color?: string;
  size?: number;
};

export const TapRipple: React.FC<TapRippleProps> = ({
  triggerFrame,
  x,
  y,
  color = COLORS.gold,
  size = 110,
}) => {
  const frame = useCurrentFrame();
  const local = frame - triggerFrame;
  if (local < 0 || local > 22) return null;

  const ringScale = interpolate(local, [0, 20], [0.28, 1.65], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const ringOpacity = interpolate(local, [0, 4, 20], [0.2, 0.95, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dotScale = interpolate(local, [0, 5, 16], [0.6, 1.05, 0.5], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dotOpacity = interpolate(local, [0, 3, 16], [0.3, 0.95, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: size,
        height: size,
        marginLeft: -size / 2,
        marginTop: -size / 2,
        pointerEvents: "none",
        zIndex: 60,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "50%",
          border: `4px solid ${color}`,
          scale: ringScale,
          opacity: ringOpacity,
          boxShadow: `0 0 24px ${color}`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          width: size * 0.38,
          height: size * 0.38,
          marginLeft: (-size * 0.38) / 2,
          marginTop: (-size * 0.38) / 2,
          borderRadius: "50%",
          backgroundColor: color,
          scale: dotScale,
          opacity: dotOpacity,
          boxShadow: `0 0 18px ${color}`,
        }}
      />
    </div>
  );
};
