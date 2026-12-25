import React from "react";
import {
  AbsoluteFill,
  CanvasImage,
  Easing,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { PhoneFrame } from "../components/PhoneFrame";
import { TapRipple } from "../components/TapRipple";
import { COLORS, FONTS, fullStageStyle, glassCardStyle, goldGradient } from "../theme";

const TYPED_TARGET = "Mie Jebew";

const FLOAT_DISHES = [
  { img: "mie-jebew-mentai.jpg", x: -40, y: 260, size: 170, drift: -22 },
  { img: "es-blend.jpg", x: 920, y: 310, size: 185, drift: 26 },
  { img: "seblak.jpg", x: 890, y: 1380, size: 195, drift: -24 },
  { img: "dimsum-mentai.jpg", x: -30, y: 1460, size: 165, drift: 20 },
];

export const Act2MacroSearch: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Letter-by-letter typing (local frames 8..38)
  const charsShown = Math.floor(
    interpolate(frame, [8, 38], [0, TYPED_TARGET.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const typedText = TYPED_TARGET.slice(0, charsShown);
  const cursorVisible = Math.floor(frame / 7) % 2 === 0 || frame < 44;

  // Camera zoom: macro close-up on search bar (0..54) -> pull out + rack-focus pop-out (54..120)
  const camScale = interpolate(frame, [0, 48, 66, 120], [1.42, 1.38, 1.0, 1.03], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const camY = interpolate(frame, [0, 48, 66, 120], [260, 240, 0, -10], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const camRotY = interpolate(frame, [0, 48, 66], [-7, -5, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const camRotX = interpolate(frame, [0, 48, 66], [6, 4, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  // Rack-focus blur on background phone while top result pops out
  const phoneBlur = interpolate(frame, [52, 68], [0, 9], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const phoneDim = interpolate(frame, [52, 68], [1, 0.44], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const popCard = spring({
    frame: Math.max(0, frame - 55),
    fps,
    config: { damping: 13, stiffness: 145 },
  });
  const mascotPeek = spring({
    frame: Math.max(0, frame - 64),
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  // Curved diagonal Crimson & Gold Ribbon Wipe (local 102..120)
  const wipeProgress = interpolate(frame, [102, 120], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.65, 0, 0.35, 1),
  });

  return (
    <AbsoluteFill style={{ ...fullStageStyle, backgroundColor: "#140E0B" }}>
      {/* Soft-blurred parallax food circles */}
      {FLOAT_DISHES.map((d) => (
        <div
          key={d.img}
          style={{
            position: "absolute",
            left: d.x,
            top: d.y + interpolate(frame, [0, 120], [0, d.drift]),
            width: d.size,
            height: d.size,
            borderRadius: "50%",
            overflow: "hidden",
            opacity: 0.32,
            filter: "blur(5px)",
            border: "2px solid rgba(245,183,49,0.28)",
          }}
        >
          <CanvasImage
            src={staticFile(d.img)}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </div>
      ))}

      {/* Top Kinetic Headline */}
      <div
        style={{
          position: "absolute",
          top: 96,
          left: 0,
          right: 0,
          textAlign: "center",
          zIndex: 18,
          padding: "0 48px",
        }}
      >
        <div style={{ fontFamily: FONTS.display, fontSize: 72, lineHeight: 1.08 }}>
          Ketik. <span style={{ color: COLORS.gold }}>Langsung ketemu.</span>
        </div>
      </div>

      {/* 3D Tilted Phone Frame */}
      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          paddingTop: 150,
          transform: `perspective(1500px) translateY(${camY}px) scale(${camScale}) rotateY(${camRotY}deg) rotateX(${camRotX}deg)`,
        }}
      >
        <PhoneFrame width={760} height={1340} blurred={phoneBlur} style={{ opacity: phoneDim }}>
          <div style={{ padding: "64px 40px 32px", display: "flex", flexDirection: "column", gap: 26 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <CanvasImage
                src={staticFile("logo-cutout.png")}
                style={{ width: 66, height: 66, objectFit: "contain" }}
              />
              <div>
                <div style={{ fontFamily: FONTS.display, fontSize: 28 }}>Warmindo Kekinian</div>
                <div style={{ fontSize: 20, color: COLORS.inkMuted }}>Komihwa Cianjur</div>
              </div>
            </div>

            <div style={{ fontFamily: FONTS.display, fontSize: 48, lineHeight: 1.12 }}>
              Mau racik apa <span style={{ color: COLORS.gold }}>malam ini?</span>
            </div>

            {/* Active Search Bar with live typing */}
            <div
              style={{
                ...glassCardStyle,
                height: 92,
                borderRadius: 46,
                border: `2.5px solid ${COLORS.gold}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "0 14px 0 34px",
                boxShadow: "0 0 32px rgba(245,183,49,0.22)",
              }}
            >
              <div style={{ fontSize: 32, fontWeight: 700, color: COLORS.ink, display: "flex", alignItems: "center" }}>
                <span>{typedText}</span>
                {cursorVisible && (
                  <span
                    style={{
                      display: "inline-block",
                      width: 4,
                      height: 36,
                      backgroundColor: COLORS.gold,
                      marginLeft: 4,
                      borderRadius: 2,
                    }}
                  />
                )}
              </div>
              <div
                style={{
                  width: 66,
                  height: 66,
                  borderRadius: 33,
                  background: goldGradient,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: COLORS.inkOnGold,
                  fontSize: 30,
                  fontWeight: 800,
                }}
              >
                ⌕
              </div>
            </div>

            {/* Secondary dimmed result cards */}
            {[
              { name: "Seblak Komplit Ceker", tag: "Pedas · Kuah Kencur", price: "Rp24.000", img: "seblak.jpg" },
              { name: "Wonton Chili Oil", tag: "Pedas · Aromatik", price: "Rp19.000", img: "wonton-chili.jpg" },
              { name: "Mie Kuah Spesial", tag: "Comfort · Hangat", price: "Rp18.000", img: "mie-kuah.jpg" },
            ].map((item) => (
              <div
                key={item.name}
                style={{
                  ...glassCardStyle,
                  borderRadius: 32,
                  padding: 18,
                  display: "flex",
                  alignItems: "center",
                  gap: 20,
                  marginTop: item.name === "Seblak Komplit Ceker" ? 180 : 0,
                }}
              >
                <CanvasImage
                  src={staticFile(item.img)}
                  style={{ width: 112, height: 112, borderRadius: 22, objectFit: "cover" }}
                />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 19, color: COLORS.gold, fontWeight: 700 }}>{item.tag}</div>
                  <div style={{ fontFamily: FONTS.display, fontSize: 28, marginTop: 4 }}>{item.name}</div>
                  <div style={{ fontSize: 22, color: COLORS.inkSub, marginTop: 4 }}>{item.price}</div>
                </div>
              </div>
            ))}
          </div>
        </PhoneFrame>
      </AbsoluteFill>

      {/* POP-OUT Hero Result Card above blurred phone! */}
      {frame >= 54 && (
        <div
          style={{
            position: "absolute",
            left: 84,
            right: 84,
            top: 760,
            zIndex: 25,
            opacity: popCard,
            scale: interpolate(popCard, [0, 1], [0.78, 1.08], { output: "perceptual-scale" }),
            translate: interpolate(popCard, [0, 1], ["0px 60px", "0px 0px"]),
          }}
        >
          <div
            style={{
              borderRadius: 42,
              padding: 26,
              background: "linear-gradient(155deg, rgba(46,32,26,0.96) 0%, rgba(24,16,13,0.98) 100%)",
              border: `2.5px solid ${COLORS.gold}`,
              boxShadow: "0 36px 90px rgba(0,0,0,0.82), 0 0 0 1px rgba(255,248,238,0.12)",
              display: "flex",
              alignItems: "center",
              gap: 28,
            }}
          >
            <CanvasImage
              src={staticFile("mie-jebew-mentai.jpg")}
              style={{
                width: 196,
                height: 196,
                borderRadius: 30,
                objectFit: "cover",
                flexShrink: 0,
              }}
            />
            <div style={{ flex: 1 }}>
              <div
                style={{
                  display: "inline-flex",
                  padding: "6px 16px",
                  borderRadius: 999,
                  backgroundColor: "rgba(245,183,49,0.18)",
                  color: COLORS.gold,
                  fontSize: 20,
                  fontWeight: 700,
                  marginBottom: 12,
                }}
              >
                Signature · Mie Pedas
              </div>
              <div style={{ fontFamily: FONTS.display, fontSize: 42, lineHeight: 1.15 }}>
                Mie Jebew Mentai
              </div>
              <div style={{ fontSize: 24, color: COLORS.inkSub, marginTop: 8 }}>
                ★ 4.9 · Pedas Lv 0–5
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginTop: 18,
                }}
              >
                <div style={{ fontFamily: FONTS.display, fontSize: 38, color: COLORS.gold }}>
                  Rp22.000
                </div>
                <div
                  style={{
                    width: 68,
                    height: 68,
                    borderRadius: 34,
                    background: goldGradient,
                    color: COLORS.inkOnGold,
                    fontSize: 40,
                    fontWeight: 800,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  +
                </div>
              </div>
            </div>
          </div>
          <TapRipple triggerFrame={94} x={795} y={196} color="#FFF8EE" size={115} />
        </div>
      )}

      {/* Mascot peeking from bottom-right */}
      <CanvasImage
        src={staticFile("mascot-lucu-cutout.png")}
        style={{
          position: "absolute",
          right: 26,
          bottom: 44,
          width: 320,
          height: 360,
          objectFit: "contain",
          zIndex: 22,
          opacity: mascotPeek,
          translate: interpolate(mascotPeek, [0, 1], ["120px 100px", "0px 0px"]),
          rotate: "-6deg",
        }}
      />

      {/* Curved Crimson & Gold Diagonal Ribbon Wipe (exit 102..120) */}
      {wipeProgress > 0 && (
        <AbsoluteFill style={{ zIndex: 80, pointerEvents: "none", overflow: "hidden" }}>
          <div
            style={{
              position: "absolute",
              width: 2400,
              height: 2400,
              left: "50%",
              top: "50%",
              marginLeft: -1200,
              marginTop: -1200,
              borderRadius: "38%",
              backgroundColor: COLORS.gold,
              translate: `${interpolate(wipeProgress, [0, 1], [1700, -100])}px ${interpolate(wipeProgress, [0, 1], [600, 0])}px`,
              rotate: "-18deg",
            }}
          />
          <div
            style={{
              position: "absolute",
              width: 2400,
              height: 2400,
              left: "50%",
              top: "50%",
              marginLeft: -1200,
              marginTop: -1200,
              borderRadius: "38%",
              backgroundColor: COLORS.crimson,
              translate: `${interpolate(wipeProgress, [0, 1], [1860, 0])}px ${interpolate(wipeProgress, [0, 1], [640, 0])}px`,
              rotate: "-18deg",
            }}
          />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
