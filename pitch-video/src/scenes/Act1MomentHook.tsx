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
import { Video } from "@remotion/media";
import { COLORS, FONTS, fullStageStyle, glassCardStyle } from "../theme";

export const Act1MomentHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Sub-beat 1A: 0..74 Exploded Bento Night-Hunger Story (Troiscoups style)
  if (frame < 74) {
    const camScale = interpolate(frame, [0, 74], [1.14, 1.0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.16, 1, 0.3, 1),
    });
    const camRotZ = interpolate(frame, [0, 74], [-2.2, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.16, 1, 0.3, 1),
    });
    const camRotX = interpolate(frame, [0, 74], [8, 1.5], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.16, 1, 0.3, 1),
    });

    const headerPop = spring({ frame, fps, config: { damping: 14, stiffness: 130 } });
    const clockPop = spring({ frame: Math.max(0, frame - 4), fps, config: { damping: 15, stiffness: 120 } });
    const locPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 15, stiffness: 120 } });
    const chatCardPop = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 15, stiffness: 115 } });
    const msg1Pop = spring({ frame: Math.max(0, frame - 14), fps, config: { damping: 13, stiffness: 150 } });
    const msg2Pop = spring({ frame: Math.max(0, frame - 38), fps, config: { damping: 13, stiffness: 150 } });

    const secHandDeg = interpolate(frame, [0, 74], [120, 195], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

    return (
      <AbsoluteFill style={{ ...fullStageStyle, backgroundColor: "#120C0A" }}>
        {/* Ambient glows */}
        <div
          style={{
            position: "absolute",
            width: 820,
            height: 820,
            left: -180,
            top: 220,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(234,122,36,0.28) 0%, rgba(22,16,13,0) 70%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 720,
            height: 720,
            right: -180,
            bottom: 120,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(200,16,24,0.26) 0%, rgba(22,16,13,0) 70%)",
          }}
        />

        {/* Camera Stage */}
        <AbsoluteFill
          style={{
            padding: "170px 64px 0",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            transform: `perspective(1400px) scale(${camScale}) rotateX(${camRotX}deg) rotateZ(${camRotZ}deg)`,
          }}
        >
          {/* 2-Tone Kinetic Header */}
          <div
            style={{
              textAlign: "center",
              marginBottom: 88,
              opacity: headerPop,
              translate: interpolate(headerPop, [0, 1], ["0px 44px", "0px 0px"]),
            }}
          >
            <div
              style={{
                fontFamily: FONTS.display,
                fontSize: 44,
                color: COLORS.inkMuted,
                letterSpacing: 0.5,
              }}
            >
              Jumat, 20.30.
            </div>
            <div
              style={{
                fontFamily: FONTS.display,
                fontSize: 112,
                lineHeight: 1.02,
                marginTop: 10,
              }}
            >
              Laper <span style={{ color: COLORS.gold }}>berat?</span>
            </div>
          </div>

          {/* Bento Row 1: Clock + Location */}
          <div
            style={{
              width: "100%",
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 28,
              marginBottom: 28,
            }}
          >
            {/* Clock Widget */}
            <div
              style={{
                ...glassCardStyle,
                borderRadius: 46,
                padding: "36px 34px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "space-between",
                height: 360,
                opacity: clockPop,
                scale: interpolate(clockPop, [0, 1], [0.84, 1], { output: "perceptual-scale" }),
              }}
            >
              {/* Analog face */}
              <div
                style={{
                  width: 176,
                  height: 176,
                  borderRadius: "50%",
                  backgroundColor: "rgba(255,248,238,0.94)",
                  position: "relative",
                  boxShadow: "0 14px 36px rgba(0,0,0,0.4)",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    width: 8,
                    height: 50,
                    marginLeft: -4,
                    marginTop: -50,
                    borderRadius: 4,
                    backgroundColor: "#16100D",
                    transformOrigin: "bottom center",
                    rotate: "255deg",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    width: 6,
                    height: 68,
                    marginLeft: -3,
                    marginTop: -68,
                    borderRadius: 3,
                    backgroundColor: "#16100D",
                    transformOrigin: "bottom center",
                    rotate: "180deg",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    width: 3,
                    height: 76,
                    marginLeft: -1.5,
                    marginTop: -76,
                    borderRadius: 2,
                    backgroundColor: COLORS.crimson,
                    transformOrigin: "bottom center",
                    rotate: `${secHandDeg}deg`,
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    width: 14,
                    height: 14,
                    marginLeft: -7,
                    marginTop: -7,
                    borderRadius: "50%",
                    backgroundColor: COLORS.crimson,
                  }}
                />
              </div>
              <div style={{ fontFamily: FONTS.display, fontSize: 52, color: COLORS.ink }}>
                20:30
              </div>
              <div style={{ fontSize: 22, color: COLORS.gold, fontWeight: 700 }}>
                Jam Rawan Lapar
              </div>
            </div>

            {/* Weather / Location Widget */}
            <div
              style={{
                borderRadius: 46,
                padding: "36px 34px",
                background: "linear-gradient(155deg, rgba(200,16,24,0.42) 0%, rgba(28,18,14,0.92) 72%)",
                border: "1.5px solid rgba(255,244,230,0.22)",
                boxShadow: "0 20px 50px rgba(0,0,0,0.48)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                height: 360,
                opacity: locPop,
                scale: interpolate(locPop, [0, 1], [0.84, 1], { output: "perceptual-scale" }),
              }}
            >
              <div>
                <div style={{ fontSize: 24, color: COLORS.inkSub, fontWeight: 600 }}>Cianjur</div>
                <div style={{ fontFamily: FONTS.display, fontSize: 82, lineHeight: 1.05, marginTop: 8 }}>
                  21°C
                </div>
              </div>
              <div>
                <div
                  style={{
                    display: "inline-flex",
                    padding: "8px 18px",
                    borderRadius: 999,
                    backgroundColor: "rgba(245,183,49,0.2)",
                    border: "1px solid rgba(245,183,49,0.5)",
                    color: COLORS.gold,
                    fontSize: 22,
                    fontWeight: 700,
                    marginBottom: 12,
                  }}
                >
                  ● Malam Minggu
                </div>
                <div style={{ fontSize: 24, color: COLORS.inkSub, lineHeight: 1.3 }}>
                  Cocok banget makan mie hangat
                </div>
              </div>
            </div>
          </div>

          {/* Bento Row 2: Group Chat Widget */}
          <div
            style={{
              ...glassCardStyle,
              width: "100%",
              borderRadius: 48,
              padding: "38px 36px 42px",
              display: "flex",
              flexDirection: "column",
              gap: 24,
              opacity: chatCardPop,
              translate: interpolate(chatCardPop, [0, 1], ["0px 60px", "0px 0px"]),
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <div style={{ display: "flex" }}>
                  {["#F5B731", "#C81018", "#EA7A24"].map((bg, i) => (
                    <div
                      key={bg}
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: "50%",
                        backgroundColor: bg,
                        border: "2.5px solid #1A110D",
                        marginLeft: i === 0 ? 0 : -12,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 19,
                        fontWeight: 800,
                        color: i === 0 ? "#1A110D" : "#FFF",
                      }}
                    >
                      {["R", "D", "B"][i]}
                    </div>
                  ))}
                </div>
                <div>
                  <div style={{ fontFamily: FONTS.display, fontSize: 30 }}>Grup Tongkrongan</div>
                  <div style={{ fontSize: 20, color: "#6CE09A", fontWeight: 600 }}>● 4 online sekarang</div>
                </div>
              </div>
              <div style={{ fontSize: 22, color: COLORS.inkMuted }}>baru saja</div>
            </div>

            {/* Chat Bubble 1 */}
            <div
              style={{
                alignSelf: "flex-start",
                maxWidth: "82%",
                padding: "24px 30px",
                borderRadius: "32px 32px 32px 10px",
                backgroundColor: "rgba(255,246,236,0.12)",
                border: "1px solid rgba(255,244,230,0.18)",
                fontSize: 32,
                lineHeight: 1.32,
                opacity: msg1Pop,
                scale: interpolate(msg1Pop, [0, 1], [0.82, 1], { output: "perceptual-scale" }),
                transformOrigin: "left bottom",
              }}
            >
              Makan di mana malem ini? Laper bgt
            </div>

            {/* Chat Bubble 2 (Reply with Warmindo Logo!) */}
            <div
              style={{
                alignSelf: "flex-end",
                maxWidth: "90%",
                padding: "24px 30px",
                borderRadius: "32px 32px 10px 32px",
                background: "linear-gradient(135deg, rgba(245,183,49,0.26) 0%, rgba(234,122,36,0.18) 100%)",
                border: "2px solid rgba(245,183,49,0.58)",
                display: "flex",
                alignItems: "center",
                gap: 20,
                opacity: msg2Pop,
                scale: interpolate(msg2Pop, [0, 1], [0.82, 1], { output: "perceptual-scale" }),
                transformOrigin: "right bottom",
              }}
            >
              <CanvasImage
                src={staticFile("logo-cutout.png")}
                style={{ width: 68, height: 68, objectFit: "contain", flexShrink: 0 }}
              />
              <div style={{ fontSize: 31, fontWeight: 700, lineHeight: 1.3, color: COLORS.ink }}>
                <span style={{ color: COLORS.gold }}>Warmindo Kekinian</span> aja! Pesen dari HP tanpa antre
              </div>
            </div>
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  // Sub-beat 1B: 74..88 Pattern-Interrupt Crimson Flash ("Antre kasir?" + Gold Slash!)
  if (frame < 88) {
    const local = frame - 74;
    const pop = spring({ frame: local, fps, config: { damping: 14, stiffness: 220 } });
    const slashW = interpolate(local, [3, 10], [0, 106], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.22, 1, 0.36, 1),
    });

    return (
      <AbsoluteFill
        style={{
          ...fullStageStyle,
          backgroundColor: COLORS.crimson,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            position: "relative",
            scale: interpolate(pop, [0, 1], [0.76, 1], { output: "perceptual-scale" }),
          }}
        >
          <div
            style={{
              fontFamily: FONTS.display,
              fontSize: 118,
              color: COLORS.ink,
              letterSpacing: -2,
            }}
          >
            Antre kasir?
          </div>
          <div
            style={{
              position: "absolute",
              left: "-3%",
              top: "52%",
              width: `${slashW}%`,
              height: 18,
              borderRadius: 9,
              backgroundColor: COLORS.gold,
              rotate: "-3deg",
              boxShadow: "0 8px 24px rgba(0,0,0,0.35)",
            }}
          />
        </div>
      </AbsoluteFill>
    );
  }

  // Sub-beat 1C: 88..103 Pattern-Interrupt Gold Flash ("Lewat Web Aja.")
  if (frame < 103) {
    const local = frame - 88;
    const pop = spring({ frame: local, fps, config: { damping: 12, stiffness: 240 } });

    return (
      <AbsoluteFill
        style={{
          ...fullStageStyle,
          backgroundColor: COLORS.gold,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            fontFamily: FONTS.display,
            fontSize: 112,
            color: COLORS.inkOnGold,
            textAlign: "center",
            lineHeight: 1.05,
            scale: interpolate(pop, [0, 1], [0.72, 1], { output: "perceptual-scale" }),
          }}
        >
          Lewat Web
          <br />
          Aja.
        </div>
      </AbsoluteFill>
    );
  }

  // Sub-beat 1D: 103..120 Ramen Motion Video Flash + Brand Badge
  const local = frame - 103;
  const videoZoom = interpolate(local, [0, 17], [1.22, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const logoPop = spring({ frame: Math.max(0, local - 1), fps, config: { damping: 12, stiffness: 180 } });

  return (
    <AbsoluteFill style={{ ...fullStageStyle, backgroundColor: "#0B0705" }}>
      <Video
        src={staticFile("intro-motion-mobile.mp4")}
        muted
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          scale: videoZoom,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(circle, rgba(22,16,13,0.18) 0%, rgba(11,7,5,0.72) 100%)",
        }}
      />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        <CanvasImage
          src={staticFile("logo-cutout.png")}
          style={{
            width: 300,
            height: 300,
            objectFit: "contain",
            scale: interpolate(logoPop, [0, 1], [0.45, 1], { output: "perceptual-scale" }),
            filter: "drop-shadow(0 24px 50px rgba(0,0,0,0.68))",
          }}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
