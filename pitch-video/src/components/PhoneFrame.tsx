import React from "react";
import { COLORS } from "../theme";

type PhoneFrameProps = {
  width?: number;
  height?: number;
  blurred?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
};

export const PhoneFrame: React.FC<PhoneFrameProps> = ({
  width = 760,
  height = 1320,
  blurred = 0,
  children,
  style,
}) => {
  return (
    <div
      style={{
        width,
        height,
        borderRadius: 68,
        padding: 16,
        background:
          "linear-gradient(155deg, rgba(255,246,236,0.28) 0%, rgba(255,246,236,0.06) 44%, rgba(245,183,49,0.24) 100%)",
        boxShadow:
          "0 44px 110px rgba(0,0,0,0.72), inset 0 1.5px 2px rgba(255,248,238,0.38)",
        position: "relative",
        flexShrink: 0,
        filter: blurred > 0.1 ? `blur(${blurred.toFixed(1)}px)` : undefined,
        ...style,
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: 54,
          backgroundColor: COLORS.bg,
          position: "relative",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Dynamic Island Pill */}
        <div
          style={{
            position: "absolute",
            top: 16,
            left: "50%",
            width: 148,
            height: 32,
            marginLeft: -74,
            borderRadius: 16,
            backgroundColor: "#070403",
            zIndex: 45,
            boxShadow: "inset 0 0 0 1px rgba(255,248,238,0.08)",
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
            paddingRight: 12,
          }}
        >
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              backgroundColor: "#1E1A2E",
              border: "1px solid rgba(130,150,255,0.25)",
            }}
          />
        </div>
        {children}
      </div>
    </div>
  );
};
