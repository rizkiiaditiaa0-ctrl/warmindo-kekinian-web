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
import { TapRipple } from "../components/TapRipple";
import { COLORS, FONTS, fullStageStyle, glassCardStyle, goldGradient } from "../theme";

const BARS = [42, 60, 50, 76, 98, 86, 70];
const DAYS = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];

export const Act5OwnerBento: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Beat 1 (0..22): Cream full-screen contrast
  if (frame < 22) {
    const pop = spring({ frame, fps, config: { damping: 14, stiffness: 210 } });
    return (
      <AbsoluteFill
        style={{
          ...fullStageStyle,
          backgroundColor: COLORS.ink,
          alignItems: "center",
          justifyContent: "center",
          padding: "0 60px",
        }}
      >
        <div
          style={{
            textAlign: "center",
            scale: interpolate(pop, [0, 1], [0.78, 1], { output: "perceptual-scale" }),
          }}
        >
          <div style={{ fontFamily: FONTS.display, fontSize: 44, color: "#7B6154" }}>
            Buat Pelanggan:
          </div>
          <div style={{ fontFamily: FONTS.display, fontSize: 108, color: COLORS.bg, lineHeight: 1.05, marginTop: 12 }}>
            Seru &amp; Cepat.
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  // Beat 2 (22..44): Crimson full-screen contrast
  if (frame < 44) {
    const local = frame - 22;
    const pop = spring({ frame: local, fps, config: { damping: 14, stiffness: 210 } });
    return (
      <AbsoluteFill
        style={{
          ...fullStageStyle,
          backgroundColor: COLORS.crimson,
          alignItems: "center",
          justifyContent: "center",
          padding: "0 60px",
        }}
      >
        <div
          style={{
            textAlign: "center",
            scale: interpolate(pop, [0, 1], [0.78, 1], { output: "perceptual-scale" }),
          }}
        >
          <div style={{ fontFamily: FONTS.display, fontSize: 44, color: "rgba(255,248,238,0.82)" }}>
            Buat Pemilik:
          </div>
          <div style={{ fontFamily: FONTS.display, fontSize: 108, color: COLORS.gold, lineHeight: 1.05, marginTop: 12 }}>
            Kontrol Penuh.
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  // Beat 3 (44..180): Exploded Owner Dashboard Bento Grid + Pop-Out Widgets
  const local = frame - 44;
  const camScale = interpolate(local, [0, 26], [1.22, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const rev = Math.round(
    interpolate(local, [12, 86], [0, 1240000], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.16, 1, 0.3, 1),
    })
  );
  const orderCnt = Math.round(
    interpolate(local, [12, 86], [0, 42], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.16, 1, 0.3, 1),
    })
  );

  // Stock toggle flips from Habis -> Tersedia (Restock) at local 82 (global 126 -> frame 726)
  const restocked = local >= 82;

  const w1Pop = spring({ frame: Math.max(0, local - 24), fps, config: { damping: 14, stiffness: 140 } });
  const w2Pop = spring({ frame: Math.max(0, local - 38), fps, config: { damping: 14, stiffness: 140 } });
  const w3Pop = spring({ frame: Math.max(0, local - 52), fps, config: { damping: 14, stiffness: 140 } });
  const w4Pop = spring({ frame: Math.max(0, local - 66), fps, config: { damping: 14, stiffness: 140 } });

  return (
    <AbsoluteFill style={{ ...fullStageStyle, backgroundColor: "#120C0A" }}>
      <div
        style={{
          position: "absolute",
          width: 860,
          height: 860,
          left: 110,
          top: 420,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(234,122,36,0.24) 0%, rgba(22,16,13,0) 70%)",
        }}
      />

      <AbsoluteFill
        style={{
          padding: "92px 54px 70px",
          display: "flex",
          flexDirection: "column",
          scale: camScale,
        }}
      >
        {/* Top Kinetic Headline */}
        <div style={{ textAlign: "center", marginBottom: 42 }}>
          <div style={{ fontSize: 28, fontWeight: 700, color: COLORS.gold, letterSpacing: 1.5, marginBottom: 10 }}>
            LOGIN RAHASIA PEMILIK
          </div>
          <div style={{ fontFamily: FONTS.display, fontSize: 66, lineHeight: 1.08 }}>
            1 Dashboard. <span style={{ color: COLORS.gold }}>Semua Beres.</span>
          </div>
        </div>

        {/* Center Main Owner Dashboard Card */}
        <div
          style={{
            ...glassCardStyle,
            borderRadius: 46,
            padding: "36px 38px",
            borderColor: "rgba(245,183,49,0.42)",
            marginBottom: 28,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 28 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <CanvasImage src={staticFile("mascot-utama-cutout.png")} style={{ width: 84, height: 84, objectFit: "contain" }} />
              <div>
                <div style={{ fontFamily: FONTS.display, fontSize: 34 }}>Dashboard Pemilik</div>
                <div style={{ fontFamily: FONTS.kr, fontSize: 22, color: COLORS.gold }}>쌤 리아 · Komihwa Cianjur</div>
              </div>
            </div>
            <div style={{ padding: "8px 20px", borderRadius: 999, backgroundColor: "rgba(22,122,64,0.28)", border: "1px solid #6CE09A", color: "#6CE09A", fontSize: 20, fontWeight: 700 }}>
              ● Live
            </div>
          </div>

          {/* 7-day bar chart */}
          <div style={{ fontSize: 23, color: COLORS.inkSub, fontWeight: 600, marginBottom: 18 }}>
            Grafik Penjualan 7 Hari (Contoh)
          </div>
          <div style={{ height: 220, display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 18, alignItems: "end" }}>
            {BARS.map((targetH, idx) => {
              const g = spring({ frame: Math.max(0, local - (8 + idx * 5)), fps, config: { damping: 14, stiffness: 105 } });
              return (
                <div
                  key={DAYS[idx]}
                  style={{
                    height: `${targetH * g}%`,
                    borderRadius: 14,
                    background: idx === 4 ? "linear-gradient(180deg, #F7C948, #EA7A24)" : idx === 5 ? COLORS.crimson : "rgba(255,246,236,0.26)",
                  }}
                />
              );
            })}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 18, marginTop: 12, textAlign: "center", fontSize: 20, color: COLORS.inkMuted }}>
            {DAYS.map((d) => <span key={d}>{d}</span>)}
          </div>

          {/* Live queue row */}
          <div
            style={{
              marginTop: 26,
              padding: "18px 22px",
              borderRadius: 22,
              backgroundColor: "rgba(0,0,0,0.34)",
              border: "1px solid rgba(255,244,230,0.12)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontSize: 22,
            }}
          >
            <div>
              <strong>#WK-104 · Budi Santoso</strong>
              <span style={{ color: COLORS.inkMuted }}> (Meja 3)</span>
            </div>
            <div style={{ color: COLORS.gold, fontWeight: 700 }}>
              {restocked ? "Siap Diantar ✓" : "Sedang Dimasak"}
            </div>
          </div>
        </div>

        {/* 2x2 Exploded Pop-Out Bento Widgets */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, flex: 1 }}>
          {/* Widget 1: Rolling Revenue */}
          <div
            style={{
              ...glassCardStyle,
              borderRadius: 38,
              padding: "32px 30px",
              borderColor: "rgba(245,183,49,0.52)",
              background: "linear-gradient(155deg, rgba(245,183,49,0.18) 0%, rgba(28,18,14,0.92) 100%)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: 20,
              opacity: w1Pop,
              scale: interpolate(w1Pop, [0, 1], [0.8, 1], { output: "perceptual-scale" }),
            }}
          >
            <div style={{ fontSize: 23, color: "#F7D98A", fontWeight: 700 }}>Omzet Hari Ini</div>
            <div>
              <div style={{ fontFamily: FONTS.display, fontSize: 50, lineHeight: 1.08 }}>
                Rp{rev.toLocaleString("id-ID")}
              </div>
              <div style={{ fontSize: 24, color: COLORS.inkSub, marginTop: 12 }}>
                {orderCnt} Order (Contoh)
              </div>
            </div>
          </div>

          {/* Widget 2: Stock 1-Click Toggle */}
          <div
            style={{
              ...glassCardStyle,
              borderRadius: 38,
              padding: "32px 30px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: 18,
              position: "relative",
              opacity: w2Pop,
              scale: interpolate(w2Pop, [0, 1], [0.8, 1], { output: "perceptual-scale" }),
            }}
          >
            <div style={{ fontSize: 23, color: COLORS.gold, fontWeight: 700 }}>Menu &amp; Stok</div>
            <div style={{ fontFamily: FONTS.display, fontSize: 34, lineHeight: 1.2 }}>
              Tambah / Hapus
            </div>
            <div style={{ position: "relative", width: "fit-content" }}>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 12,
                  padding: "14px 26px",
                  borderRadius: 999,
                  backgroundColor: restocked ? "rgba(22,122,64,0.34)" : "rgba(200,16,24,0.72)",
                  border: restocked ? "2px solid #6CE09A" : "2px solid #FF8A8E",
                  color: restocked ? "#6CE09A" : "#FFF",
                  fontSize: 25,
                  fontWeight: 800,
                }}
              >
                {restocked ? "● Tersedia" : "● Habis"}
              </div>
              <TapRipple triggerFrame={126} x={92} y={29} color="#FFF8EE" size={115} />
            </div>
          </div>

          {/* Widget 3: Discounts & Promo */}
          <div
            style={{
              ...glassCardStyle,
              borderRadius: 38,
              padding: "32px 30px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: 18,
              opacity: w3Pop,
              scale: interpolate(w3Pop, [0, 1], [0.8, 1], { output: "perceptual-scale" }),
            }}
          >
            <div style={{ fontSize: 23, color: COLORS.gold, fontWeight: 700 }}>Diskon &amp; Promo</div>
            <div>
              <div style={{ fontFamily: FONTS.display, fontSize: 36 }}>WARMINDO10</div>
              <div style={{ fontSize: 23, color: COLORS.inkSub, marginTop: 10, lineHeight: 1.35 }}>
                Potongan -Rp10.000 · Ganti banner kapan saja
              </div>
            </div>
          </div>

          {/* Widget 4: Export Excel */}
          <div
            style={{
              ...glassCardStyle,
              borderRadius: 38,
              padding: "32px 30px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: 22,
              opacity: w4Pop,
              scale: interpolate(w4Pop, [0, 1], [0.8, 1], { output: "perceptual-scale" }),
            }}
          >
            <div style={{ fontSize: 23, color: COLORS.gold, fontWeight: 700 }}>Laporan Otomatis</div>
            <div
              style={{
                padding: "20px 22px",
                borderRadius: 999,
                background: goldGradient,
                color: COLORS.inkOnGold,
                fontFamily: FONTS.display,
                fontSize: 27,
                textAlign: "center",
              }}
            >
              Unduh Excel (.csv) ✓
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
