import React from "react";
import {
  AbsoluteFill,
  CanvasImage,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { PhoneFrame } from "../components/PhoneFrame";
import { COLORS, FONTS, fullStageStyle, glassCardStyle, goldGradient } from "../theme";

export const Act6FinaleFanOut: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Rapid 3-beat kinetic punch (12 frames each = 0.4s per beat!)
  if (frame < 12) {
    const pop = spring({ frame, fps, config: { damping: 14, stiffness: 260 } });
    return (
      <AbsoluteFill style={{ ...fullStageStyle, backgroundColor: COLORS.bg, alignItems: "center", justifyContent: "center" }}>
        <div style={{ fontFamily: FONTS.display, fontSize: 120, scale: interpolate(pop, [0, 1], [0.75, 1], { output: "perceptual-scale" }) }}>
          Tanpa <span style={{ color: COLORS.gold }}>Antre.</span>
        </div>
      </AbsoluteFill>
    );
  }
  if (frame < 24) {
    const pop = spring({ frame: frame - 12, fps, config: { damping: 14, stiffness: 260 } });
    return (
      <AbsoluteFill style={{ ...fullStageStyle, backgroundColor: COLORS.crimson, alignItems: "center", justifyContent: "center" }}>
        <div style={{ fontFamily: FONTS.display, fontSize: 96, textAlign: "center", lineHeight: 1.05, scale: interpolate(pop, [0, 1], [0.75, 1], { output: "perceptual-scale" }) }}>
          <span style={{ color: COLORS.gold, fontSize: 132 }}>0%</span>
          <br />
          Komisi Aplikasi.
        </div>
      </AbsoluteFill>
    );
  }
  if (frame < 36) {
    const pop = spring({ frame: frame - 24, fps, config: { damping: 14, stiffness: 260 } });
    return (
      <AbsoluteFill style={{ ...fullStageStyle, backgroundColor: COLORS.gold, alignItems: "center", justifyContent: "center" }}>
        <div style={{ fontFamily: FONTS.display, fontSize: 118, color: COLORS.inkOnGold, scale: interpolate(pop, [0, 1], [0.75, 1], { output: "perceptual-scale" }) }}>
          Siap Dipakai.
        </div>
      </AbsoluteFill>
    );
  }

  // Hero 3-Phone Fan-Out + Brand Lockup Finale (36..120)
  const local = frame - 36;
  const fanLeft = spring({ frame: Math.max(0, local - 6), fps, config: { damping: 15, stiffness: 115 } });
  const fanCenter = spring({ frame: Math.max(0, local - 2), fps, config: { damping: 14, stiffness: 120 } });
  const fanRight = spring({ frame: Math.max(0, local - 6), fps, config: { damping: 15, stiffness: 115 } });
  const brandPop = spring({ frame: Math.max(0, local - 10), fps, config: { damping: 14, stiffness: 125 } });
  const ctaPop = spring({ frame: Math.max(0, local - 24), fps, config: { damping: 14, stiffness: 130 } });

  return (
    <AbsoluteFill style={{ ...fullStageStyle, backgroundColor: COLORS.bg }}>
      <div style={{ width: "100%", height: 22, backgroundColor: COLORS.crimson }} />
      <div style={{ width: "100%", height: 6, backgroundColor: COLORS.gold }} />

      <div
        style={{
          position: "absolute",
          width: 900,
          height: 900,
          left: 90,
          top: 320,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(234,122,36,0.32) 0%, rgba(200,16,24,0.16) 50%, rgba(22,16,13,0) 72%)",
        }}
      />

      {/* Brand Lockup */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          marginTop: 72,
          zIndex: 20,
          opacity: brandPop,
          translate: interpolate(brandPop, [0, 1], ["0px -30px", "0px 0px"]),
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 22, marginBottom: 18 }}>
          <CanvasImage src={staticFile("logo-cutout.png")} style={{ width: 136, height: 136, objectFit: "contain" }} />
          <CanvasImage src={staticFile("mascot-ceria-cutout.png")} style={{ width: 156, height: 176, objectFit: "contain" }} />
        </div>
        <div style={{ fontFamily: FONTS.display, fontSize: 64, lineHeight: 1.08 }}>
          Warmindo Kekinian
        </div>
        <div style={{ fontFamily: FONTS.kr, fontSize: 30, color: COLORS.gold, marginTop: 8 }}>
          by 쌤 리아 · Komihwa Cianjur
        </div>
      </div>

      {/* 3-Phone Fan-Out */}
      <div
        style={{
          position: "relative",
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginTop: 10,
          zIndex: 10,
        }}
      >
        {/* Left Phone: Beranda */}
        <PhoneFrame
          width={380}
          height={720}
          style={{
            position: "absolute",
            zIndex: 2,
            translate: `${interpolate(fanLeft, [0, 1], [0, -270])}px ${interpolate(fanLeft, [0, 1], [40, 28])}px`,
            rotate: `${interpolate(fanLeft, [0, 1], [0, -10])}deg`,
            opacity: fanLeft,
          }}
        >
          <div style={{ padding: "54px 24px 20px", display: "flex", flexDirection: "column", gap: 16, alignItems: "center", textAlign: "center" }}>
            <CanvasImage src={staticFile("mascot-lucu-cutout.png")} style={{ width: 160, height: 160, objectFit: "contain" }} />
            <div style={{ fontFamily: FONTS.display, fontSize: 28 }}>Beranda</div>
            <div style={{ ...glassCardStyle, width: "100%", height: 48, borderRadius: 24, display: "flex", alignItems: "center", padding: "0 18px", fontSize: 16, color: COLORS.inkMuted }}>
              Cari menu favorit...
            </div>
            <CanvasImage src={staticFile("es-blend.jpg")} style={{ width: "100%", height: 180, borderRadius: 22, objectFit: "cover" }} />
          </div>
        </PhoneFrame>

        {/* Right Phone: Owner Dashboard */}
        <PhoneFrame
          width={380}
          height={720}
          style={{
            position: "absolute",
            zIndex: 2,
            translate: `${interpolate(fanRight, [0, 1], [0, 270])}px ${interpolate(fanRight, [0, 1], [40, 28])}px`,
            rotate: `${interpolate(fanRight, [0, 1], [0, 10])}deg`,
            opacity: fanRight,
          }}
        >
          <div style={{ padding: "54px 24px 20px", display: "flex", flexDirection: "column", gap: 18 }}>
            <div style={{ fontFamily: FONTS.display, fontSize: 26 }}>Dashboard</div>
            <div style={{ ...glassCardStyle, borderRadius: 22, padding: 18, borderColor: "rgba(245,183,49,0.45)" }}>
              <div style={{ fontSize: 15, color: "#F7D98A" }}>Omzet Hari Ini</div>
              <div style={{ fontFamily: FONTS.display, fontSize: 28, marginTop: 4 }}>Rp1.240.000</div>
            </div>
            <div style={{ height: 180, display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 10, alignItems: "end", padding: "0 6px" }}>
              {[45, 68, 56, 95, 80].map((h, i) => (
                <div key={i} style={{ height: `${h}%`, borderRadius: 8, background: i === 3 ? goldGradient : i === 4 ? COLORS.crimson : "rgba(255,246,236,0.24)" }} />
              ))}
            </div>
            <div style={{ padding: "14px 16px", borderRadius: 16, backgroundColor: "rgba(22,122,64,0.28)", color: "#6CE09A", fontSize: 17, fontWeight: 700, textAlign: "center" }}>
              Stok &amp; Excel Real-Time
            </div>
          </div>
        </PhoneFrame>

        {/* Center Hero Phone: Semicircle Wheel + Photo */}
        <PhoneFrame
          width={420}
          height={790}
          style={{
            position: "absolute",
            zIndex: 8,
            scale: interpolate(fanCenter, [0, 1], [0.84, 1.06], { output: "perceptual-scale" }),
          }}
        >
          <div style={{ padding: "54px 24px 24px", display: "flex", flexDirection: "column", gap: 16, flex: 1 }}>
            <div style={{ fontFamily: FONTS.display, fontSize: 28, textAlign: "center" }}>
              Roda Menu
            </div>
            <div style={{ display: "flex", justifyContent: "center", alignItems: "center", position: "relative", height: 220 }}>
              <div style={{ width: 250, height: 250, borderRadius: "50%", border: "2px dashed rgba(245,183,49,0.4)", position: "absolute", top: 10 }} />
              <CanvasImage src={staticFile("mie-jebew-mentai.jpg")} style={{ width: 92, height: 92, borderRadius: "50%", objectFit: "cover", border: `3px solid ${COLORS.gold}`, position: "absolute", top: 0 }} />
              <CanvasImage src={staticFile("seblak.jpg")} style={{ width: 68, height: 68, borderRadius: "50%", objectFit: "cover", border: "2px solid rgba(255,244,230,0.4)", position: "absolute", right: 20, top: 82 }} />
              <CanvasImage src={staticFile("mie-kuah.jpg")} style={{ width: 68, height: 68, borderRadius: "50%", objectFit: "cover", border: "2px solid rgba(255,244,230,0.4)", position: "absolute", left: 20, top: 82 }} />
              <div style={{ width: 108, height: 108, borderRadius: "50%", border: `3px solid ${COLORS.gold}`, background: "radial-gradient(circle, rgba(234,122,36,0.34), rgba(200,16,24,0.58))", position: "absolute", top: 96, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
                <CanvasImage src={staticFile("mascot-gembira-cutout.png")} style={{ width: 88, height: 90, objectFit: "contain" }} />
              </div>
            </div>
            <div style={{ ...glassCardStyle, borderRadius: 28, padding: 16, display: "flex", flexDirection: "column", gap: 10, flex: 1 }}>
              <CanvasImage src={staticFile("mie-jebew-mentai.jpg")} style={{ width: "100%", height: 170, borderRadius: 18, objectFit: "cover" }} />
              <div style={{ fontFamily: FONTS.display, fontSize: 24 }}>Mie Jebew Mentai</div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "auto" }}>
                <span style={{ fontFamily: FONTS.display, fontSize: 22, color: COLORS.gold }}>Rp22.000</span>
                <span style={{ padding: "8px 18px", borderRadius: 999, background: goldGradient, color: COLORS.inkOnGold, fontSize: 16, fontWeight: 700 }}>Keranjang</span>
              </div>
            </div>
          </div>
        </PhoneFrame>
      </div>

      {/* Bottom CTA Pill */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          marginBottom: 96,
          zIndex: 20,
          opacity: ctaPop,
          scale: interpolate(ctaPop, [0, 1], [0.86, 1], { output: "perceptual-scale" }),
        }}
      >
        <div
          style={{
            padding: "26px 52px",
            borderRadius: 999,
            background: goldGradient,
            color: COLORS.inkOnGold,
            fontFamily: FONTS.display,
            fontSize: 34,
            boxShadow: "0 20px 50px rgba(234,122,36,0.45)",
          }}
        >
          Siap Uji Coba di Kedai Hari Ini →
        </div>
      </div>
    </AbsoluteFill>
  );
};
