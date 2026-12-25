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
import { TapRipple } from "../components/TapRipple";
import { COLORS, FONTS, fullStageStyle, glassCardStyle, goldGradient } from "../theme";

export const Act4RacikCheckout: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Intro reveal from Act 3 golden circle wipe (0..10)
  const revealGoldOpacity = interpolate(frame, [0, 12], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Spicy levels: tap Lv 1 (14), Lv 3 (32), Lv 5 (50)
  const activeLevel = frame < 32 ? 1 : frame < 50 ? 3 : 5;
  const pangsitActive = frame >= 60;
  const mentaiActive = frame >= 68;

  const kepedesanPop = spring({
    frame: Math.max(0, frame - 50),
    fps,
    config: { damping: 10, stiffness: 180 },
  });

  // Checkout Bottom Sheet (local 80..150)
  const sheetActive = frame >= 80;
  const racikBlur = interpolate(frame, [78, 92], [0, 10], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const racikOpacity = interpolate(frame, [78, 92], [1, 0.36], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const sheetPop = spring({
    frame: Math.max(0, frame - 80),
    fps,
    config: { damping: 14, stiffness: 130 },
  });
  const confirmPop = spring({
    frame: Math.max(0, frame - 114),
    fps,
    config: { damping: 12, stiffness: 165 },
  });

  return (
    <AbsoluteFill style={{ ...fullStageStyle, backgroundColor: "#140D0B", alignItems: "center" }}>
      {/* Ambient warm glow */}
      <div
        style={{
          position: "absolute",
          width: 820,
          height: 820,
          left: 130,
          top: 380,
          borderRadius: "50%",
          background:
            activeLevel >= 5
              ? "radial-gradient(circle, rgba(200,16,24,0.34) 0%, rgba(22,16,13,0) 70%)"
              : "radial-gradient(circle, rgba(234,122,36,0.28) 0%, rgba(22,16,13,0) 70%)",
        }}
      />

      {/* Top Kinetic Headline */}
      <div style={{ marginTop: 96, textAlign: "center", padding: "0 48px", zIndex: 20 }}>
        <div style={{ fontFamily: FONTS.display, fontSize: 38, color: COLORS.inkMuted }}>
          Racik pedasmu.
        </div>
        <div style={{ fontFamily: FONTS.display, fontSize: 72, lineHeight: 1.06, marginTop: 4 }}>
          Checkout <span style={{ color: COLORS.gold }}>3 detik.</span>
        </div>
      </div>

      {/* Macro Racik UI Card */}
      <div
        style={{
          position: "absolute",
          left: 66,
          right: 66,
          top: 340,
          filter: racikBlur > 0.1 ? `blur(${racikBlur.toFixed(1)}px)` : undefined,
          opacity: racikOpacity,
          zIndex: 10,
        }}
      >
        {/* Dish Header Row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 28,
            marginBottom: 34,
            justifyContent: "center",
          }}
        >
          <div style={{ position: "relative" }}>
            <CanvasImage
              src={staticFile("mie-jebew-mentai.jpg")}
              style={{
                width: 220,
                height: 220,
                borderRadius: "50%",
                objectFit: "cover",
                border: `5px solid ${COLORS.gold}`,
                boxShadow: "0 20px 50px rgba(0,0,0,0.6)",
              }}
            />
            <div
              style={{
                position: "absolute",
                right: -18,
                bottom: 8,
                rotate: "-7deg",
                backgroundColor: COLORS.ink,
                color: COLORS.crimson,
                padding: "8px 20px",
                borderRadius: 999,
                fontFamily: FONTS.display,
                fontSize: 26,
              }}
            >
              Rp22.000
            </div>
          </div>
          <div>
            <div style={{ fontSize: 24, color: COLORS.gold, fontWeight: 700 }}>Pedas Gurih</div>
            <div style={{ fontFamily: FONTS.display, fontSize: 48, lineHeight: 1.1 }}>
              Mie Jebew
              <br />
              Mentai
            </div>
          </div>
        </div>

        {/* Racik Glass Card */}
        <div
          style={{
            ...glassCardStyle,
            borderRadius: 48,
            padding: "46px 40px 44px",
            position: "relative",
            display: "flex",
            flexDirection: "column",
            gap: 32,
          }}
        >
          {/* Pop-out spicy mascot reaction on Lv 5! */}
          <CanvasImage
            src={staticFile(activeLevel >= 5 ? "mascot-kepedesan-cutout.png" : activeLevel >= 3 ? "mascot-terkejut-cutout.png" : "mascot-senang-cutout.png")}
            style={{
              position: "absolute",
              right: 20,
              top: activeLevel >= 5 ? -138 : -64,
              width: activeLevel >= 5 ? 250 : 165,
              height: activeLevel >= 5 ? 260 : 165,
              objectFit: "contain",
              zIndex: 30,
              scale: activeLevel >= 5 ? interpolate(kepedesanPop, [0, 1], [0.6, 1.08], { output: "perceptual-scale" }) : 1,
              rotate: activeLevel >= 5 ? "6deg" : "0deg",
              filter: "drop-shadow(0 20px 34px rgba(0,0,0,0.55))",
            }}
          />

          <div>
            <div style={{ fontSize: 24, fontWeight: 700, color: COLORS.gold }}>Level Pedas</div>
            <div style={{ fontFamily: FONTS.display, fontSize: 40, marginTop: 6 }}>
              {activeLevel >= 5 ? "Lv 5 Pedas Maksimal!" : activeLevel >= 3 ? "Lv 3 Pedas Gurih" : "Lv 1 Hangat Tipis"}
            </div>
          </div>

          {/* Giant 0..5 Spicy Buttons */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 16, position: "relative" }}>
            {[0, 1, 2, 3, 4, 5].map((lv) => {
              const isAct = lv === activeLevel;
              return (
                <div
                  key={lv}
                  style={{
                    height: 112,
                    borderRadius: 26,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: FONTS.display,
                    fontSize: 44,
                    backgroundColor: isAct ? COLORS.crimson : "rgba(12,8,6,0.62)",
                    border: isAct ? `4px solid ${COLORS.gold}` : "1.5px solid rgba(255,244,230,0.22)",
                    boxShadow: isAct ? "0 12px 30px rgba(200,16,24,0.52)" : "none",
                    scale: isAct ? 1.08 : 1,
                  }}
                >
                  {lv}
                </div>
              );
            })}
            <TapRipple triggerFrame={14} x={218} y={56} color={COLORS.gold} size={130} />
            <TapRipple triggerFrame={32} x={508} y={56} color={COLORS.gold} size={130} />
            <TapRipple triggerFrame={50} x={798} y={56} color="#FFF8EE" size={145} />
          </div>

          {/* Toppings */}
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div style={{ fontSize: 24, fontWeight: 700, color: COLORS.gold }}>Topping Tambahan</div>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              {[
                { label: "Telur +4rb", active: false },
                { label: "Pangsit Chili +6rb", active: pangsitActive },
                { label: "Saus Mentai +5rb", active: mentaiActive },
              ].map((t) => (
                <div
                  key={t.label}
                  style={{
                    padding: "18px 28px",
                    borderRadius: 999,
                    fontSize: 26,
                    fontWeight: 700,
                    backgroundColor: t.active ? "rgba(245,183,49,0.24)" : "rgba(12,8,6,0.6)",
                    color: t.active ? COLORS.gold : COLORS.ink,
                    border: t.active ? `2.5px solid ${COLORS.gold}` : "1.5px solid rgba(255,244,230,0.2)",
                  }}
                >
                  {t.active ? `✓ ${t.label}` : t.label}
                </div>
              ))}
            </div>
          </div>

          {/* Catatan */}
          <div
            style={{
              padding: "22px 26px",
              borderRadius: 24,
              backgroundColor: "rgba(12,8,6,0.56)",
              border: "1px solid rgba(255,244,230,0.16)",
              fontSize: 26,
              color: COLORS.inkSub,
            }}
          >
            Catatan: <strong style={{ color: COLORS.ink }}>Kuah sedikit, sawi banyak</strong>
          </div>
        </div>
      </div>

      {/* Bottom-Sheet Instant Checkout (Troiscoups Payment Sheet style) */}
      {sheetActive && (
        <div
          style={{
            position: "absolute",
            left: 56,
            right: 56,
            bottom: 110,
            zIndex: 40,
            opacity: sheetPop,
            translate: interpolate(sheetPop, [0, 1], ["0px 420px", "0px 0px"]),
          }}
        >
          <div
            style={{
              borderRadius: 52,
              padding: "36px 40px 44px",
              background: "linear-gradient(180deg, rgba(44,30,24,0.97) 0%, rgba(22,15,12,0.99) 100%)",
              border: `2.5px solid ${COLORS.gold}`,
              boxShadow: "0 40px 100px rgba(0,0,0,0.88)",
              display: "flex",
              flexDirection: "column",
              gap: 24,
              position: "relative",
            }}
          >
            <div style={{ width: 84, height: 8, borderRadius: 4, backgroundColor: "rgba(255,244,230,0.3)", margin: "0 auto" }} />

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontSize: 22, color: COLORS.gold, fontWeight: 700 }}>Pemesan Otomatis</div>
                <div style={{ fontFamily: FONTS.display, fontSize: 38, marginTop: 4 }}>
                  Budi Santoso · Meja 3
                </div>
              </div>
              <CanvasImage src={staticFile("logo-cutout.png")} style={{ width: 76, height: 76, objectFit: "contain" }} />
            </div>

            <div
              style={{
                borderRadius: 28,
                padding: "22px 26px",
                backgroundColor: "rgba(0,0,0,0.32)",
                border: "1px solid rgba(255,244,230,0.14)",
                display: "flex",
                flexDirection: "column",
                gap: 12,
                fontSize: 25,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", color: COLORS.inkSub }}>
                <span>1× Mie Jebew Mentai Lv 5 + Topping</span>
                <span>Rp33.000</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", color: COLORS.gold, fontWeight: 700 }}>
                <span>Diskon WARMINDO10</span>
                <span>-Rp10.000</span>
              </div>
              <div style={{ borderTop: "1px solid rgba(255,244,230,0.14)", paddingTop: 14, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontWeight: 700 }}>Total Akhir</span>
                <span style={{ fontFamily: FONTS.display, fontSize: 42, color: COLORS.gold }}>Rp23.000</span>
              </div>
            </div>

            {/* Dual Checkout Buttons */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, position: "relative" }}>
              <div
                style={{
                  height: 86,
                  borderRadius: 43,
                  background: goldGradient,
                  color: COLORS.inkOnGold,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: FONTS.display,
                  fontSize: 26,
                }}
              >
                QRIS Otomatis
              </div>
              <div
                style={{
                  height: 86,
                  borderRadius: 43,
                  backgroundColor: COLORS.wa,
                  color: "#FFFFFF",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: FONTS.display,
                  fontSize: 25,
                }}
              >
                WhatsApp Kasir
              </div>
              <TapRipple triggerFrame={114} x={220} y={43} color="#FFF8EE" size={140} />
            </div>

            {/* Confirmation badge */}
            {frame >= 114 && (
              <div
                style={{
                  padding: "20px 28px",
                  borderRadius: 999,
                  backgroundColor: "rgba(22,122,64,0.28)",
                  border: "2px solid #6CE09A",
                  color: "#6CE09A",
                  fontFamily: FONTS.display,
                  fontSize: 30,
                  textAlign: "center",
                  scale: interpolate(confirmPop, [0, 1], [0.8, 1], { output: "perceptual-scale" }),
                }}
              >
                ✓ Pesanan Masuk ke Dapur!
              </div>
            )}
          </div>
        </div>
      )}

      {/* Golden fade-in from Act 3 circle morph */}
      {revealGoldOpacity > 0.01 && (
        <AbsoluteFill
          style={{
            backgroundColor: COLORS.gold,
            opacity: revealGoldOpacity,
            zIndex: 90,
            pointerEvents: "none",
          }}
        />
      )}
    </AbsoluteFill>
  );
};
