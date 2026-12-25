import type { CSSProperties } from "react";

export const COLORS = {
  bg: "#16100D",
  bgElevated: "#221713",
  bgDeep: "#0B0705",
  glassTop: "rgba(255, 246, 236, 0.14)",
  glassBot: "rgba(255, 246, 236, 0.05)",
  glassBorder: "rgba(255, 244, 230, 0.22)",
  crimson: "#C81018",
  gold: "#F5B731",
  amber: "#EA7A24",
  wa: "#167A40",
  ink: "#FFF8EE",
  inkSub: "#E3D5CA",
  inkMuted: "#C9B8AC",
  inkOnGold: "#1A110D",
  danger: "#E33B44",
} as const;

export const FONTS = {
  display: '"Arial Rounded MT Bold", "Segoe UI", system-ui, sans-serif',
  body: '"Segoe UI", system-ui, -apple-system, sans-serif',
  kr: '"Malgun Gothic", "Segoe UI", sans-serif',
} as const;

export const glassCardStyle: CSSProperties = {
  background: `linear-gradient(180deg, ${COLORS.glassTop} 0%, ${COLORS.glassBot} 100%)`,
  border: `1.5px solid ${COLORS.glassBorder}`,
  backdropFilter: "blur(24px)",
  WebkitBackdropFilter: "blur(24px)",
  boxShadow: "inset 0 1px 0 rgba(255,248,238,0.20), 0 18px 48px rgba(0,0,0,0.42)",
};

export const goldGradient = "linear-gradient(90deg, #F7C948 0%, #EA7A24 100%)";

export const fullStageStyle: CSSProperties = {
  position: "absolute",
  inset: 0,
  backgroundColor: COLORS.bg,
  color: COLORS.ink,
  fontFamily: FONTS.body,
  overflow: "hidden",
};
