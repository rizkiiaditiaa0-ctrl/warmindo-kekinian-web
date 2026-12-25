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

const WHEEL_DISHES = [
  {
    name: "Mie Jebew Mentai",
    badge: "Signature · Mie Pedas",
    meta: "★ 4.9 · Pedas Lv 3 · 10 mnt",
    price: "Rp22.000",
    desc: "Mie pedas gurih dengan saus mentai bakar, pangsit renyah, dan nori.",
    img: "mie-jebew-mentai.jpg",
  },
  {
    name: "Seblak Komplit Ceker",
    badge: "Favorit · Kuah Kencur",
    meta: "★ 4.9 · Pedas Lv 4 · 12 mnt",
    price: "Rp24.000",
    desc: "Kuah kencur merah dengan ceker empuk, bakso, sosis, dan kerupuk.",
    img: "seblak.jpg",
  },
  {
    name: "Dimsum Mentai Isi 5",
    badge: "Best Seller · Cemilan",
    meta: "★ 4.8 · Gurih Lumer · 8 mnt",
    price: "Rp20.000",
    desc: "Dimsum ayam hangat disiram saus mentai bakar lembut.",
    img: "dimsum-mentai.jpg",
  },
  {
    name: "Melon Soda Mocktail",
    badge: "Segar · Penawar Pedas",
    meta: "★ 4.8 · Dingin Segar · 4 mnt",
    price: "Rp15.000",
    desc: "Soda melon dingin segar dengan jeruk nipis.",
    img: "melon-soda.jpg",
  },
  {
    name: "Mie Kuah Spesial",
    badge: "Comfort · Mie Kuah",
    meta: "★ 4.7 · Hangat Gurih · 9 mnt",
    price: "Rp18.000",
    desc: "Kuah hangat gurih dengan sawi segar dan telur lembut.",
    img: "mie-kuah.jpg",
  },
];

export const Act3SemicircleWheel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance tilt settling 10deg -> 0deg
  const tiltX = interpolate(frame, [0, 26], [10, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  // Choreography:
  // 0..28: Mie Jebew Mentai (0deg)
  // 28..56: tap '>' -> rotate 1 step right -> Seblak (-72deg)
  // 56..78: hold Seblak
  // 78..146: tap center mascot -> multi-turn menu orbit (-72 -> -720deg, lands back on Mie Jebew Mentai!)
  // 146..190: rack-focus pop-out Description Tab
  // 190..210: tap Keranjang -> Golden Circle Morph Wipe!
  let wheelAngle = 0;
  if (frame < 28) {
    wheelAngle = 0;
  } else if (frame < 56) {
    wheelAngle = interpolate(frame, [28, 56], [0, -72], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.22, 1, 0.36, 1),
    });
  } else if (frame < 78) {
    wheelAngle = -72;
  } else if (frame < 146) {
    wheelAngle = interpolate(frame, [78, 146], [-72, -720], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.12, 0.88, 0.2, 1),
    });
  } else {
    wheelAngle = -720;
  }

  const activeIdx = frame < 42 ? 0 : frame < 130 ? 1 : 0;
  const activeDish = WHEEL_DISHES[activeIdx];

  const mascotSrc =
    frame < 78
      ? "mascot-gembira-cutout.png"
      : frame < 144
        ? "mascot-terkejut-cutout.png"
        : "mascot-senang-cutout.png";

  const mascotPop =
    frame >= 78 && frame < 102
      ? spring({ frame: frame - 78, fps, config: { damping: 10, stiffness: 200 } })
      : 1;

  // Rack-focus blur on upper wheel while Description Tab lifts out (146..195)
  const wheelBlur = interpolate(frame, [146, 162], [0, 7], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const wheelOpacity = interpolate(frame, [146, 162], [1, 0.48], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const tabPop = spring({
    frame: Math.max(0, frame - 148),
    fps,
    config: { damping: 14, stiffness: 135 },
  });
  const tabScale = frame >= 148 ? interpolate(tabPop, [0, 1], [1.0, 1.09], { output: "perceptual-scale" }) : 1;

  // Golden Circle Morph Wipe expanding from Keranjang button (194..210)
  const circleScale = interpolate(frame, [194, 210], [0, 32], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.65, 0, 0.35, 1),
  });

  const ORBIT_R = 264;
  const STEP = 360 / WHEEL_DISHES.length;
  const isPhase2 = frame >= 75;

  return (
    <AbsoluteFill style={{ ...fullStageStyle, alignItems: "center", paddingTop: 78 }}>
      {/* Dynamic Kinetic Header */}
      <div style={{ textAlign: "center", marginBottom: 34, padding: "0 48px" }}>
        <div style={{ fontFamily: FONTS.display, fontSize: 36, color: COLORS.inkMuted }}>
          {isPhase2 ? "Klik maskot." : "Bingung pilih?"}
        </div>
        <div style={{ fontFamily: FONTS.display, fontSize: 64, lineHeight: 1.08, marginTop: 4 }}>
          <span style={{ color: COLORS.gold }}>
            {isPhase2 ? "Pilihin otomatis!" : "Putar setengah lingkaran."}
          </span>
        </div>
      </div>

      {/* 3D Phone Stage */}
      <div style={{ transform: `perspective(1400px) rotateX(${tiltX}deg)` }}>
        <PhoneFrame width={780} height={1400}>
          <div style={{ padding: "58px 0 0", display: "flex", flexDirection: "column", flex: 1, position: "relative" }}>
            {/* Top Bar + Categories (blur subtly on phase 3 pop-out) */}
            <div style={{ filter: wheelBlur > 0.1 ? `blur(${wheelBlur.toFixed(1)}px)` : undefined, opacity: wheelOpacity }}>
              <div style={{ padding: "0 38px", display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 22 }}>
                <div style={{ fontFamily: FONTS.display, fontSize: 40 }}>Kategori Menu</div>
                <div style={{ ...glassCardStyle, padding: "10px 22px", borderRadius: 999, fontSize: 20, fontWeight: 700, color: COLORS.gold }}>
                  Keranjang
                </div>
              </div>
              <div style={{ padding: "0 38px", display: "flex", gap: 12, marginBottom: 24 }}>
                {["Semua", "Mie", "Pedas", "Nasi", "Ringan", "Minum"].map((c, idx) => (
                  <div
                    key={c}
                    style={{
                      padding: "12px 24px",
                      borderRadius: 999,
                      fontSize: 21,
                      fontWeight: 700,
                      background: idx === 0 ? goldGradient : "rgba(255,246,236,0.1)",
                      color: idx === 0 ? COLORS.inkOnGold : COLORS.ink,
                      border: idx === 0 ? "none" : "1px solid rgba(255,244,230,0.22)",
                    }}
                  >
                    {c}
                  </div>
                ))}
              </div>

              {/* Semicircle Wheel Stage */}
              <div style={{ position: "relative", width: "100%", height: 452 }}>
                <div
                  style={{
                    position: "absolute",
                    left: "50%",
                    top: 10,
                    width: 560,
                    height: 360,
                    marginLeft: -280,
                    borderRadius: "50%",
                    opacity: 0.14,
                    background: "radial-gradient(circle, rgba(234,122,36,0.9) 0%, rgba(200,16,24,0.4) 55%, rgba(22,16,13,0) 75%)",
                  }}
                />

                {/* Top Pointer */}
                <svg width="34" height="12" viewBox="0 0 20 6" style={{ position: "absolute", top: 4, left: "50%", marginLeft: -17, zIndex: 12 }}>
                  <path d="M0 0 L20 0 L10 6 Z" fill={COLORS.gold} />
                </svg>

                {/* Rings */}
                <div style={{ position: "absolute", left: "50%", top: 88, width: 576, height: 576, marginLeft: -288, borderRadius: "50%", backgroundColor: "rgba(255,246,236,0.06)", border: "2px solid rgba(255,244,230,0.22)" }} />
                <div style={{ position: "absolute", left: "50%", top: 174, width: 404, height: 404, marginLeft: -202, borderRadius: "50%", border: "2px dashed rgba(245,183,49,0.4)" }} />

                {/* Orbiting Dishes */}
                <div style={{ position: "absolute", left: "50%", top: 376, width: 0, height: 0, zIndex: 6, rotate: `${wheelAngle}deg` }}>
                  {WHEEL_DISHES.map((dish, i) => {
                    const baseDeg = -90 + i * STEP;
                    const rad = (baseDeg * Math.PI) / 180;
                    const x = Math.cos(rad) * ORBIT_R;
                    const y = Math.sin(rad) * ORBIT_R;
                    const isActive = i === activeIdx;
                    return (
                      <div
                        key={dish.name}
                        style={{
                          position: "absolute",
                          left: x,
                          top: y,
                          width: 124,
                          height: 124,
                          marginLeft: -62,
                          marginTop: -62,
                          borderRadius: "50%",
                          overflow: "hidden",
                          border: isActive ? `5px solid ${COLORS.gold}` : "3px solid rgba(255,244,230,0.34)",
                          backgroundColor: COLORS.bgElevated,
                          boxShadow: isActive ? "0 12px 28px rgba(0,0,0,0.68)" : "0 8px 18px rgba(0,0,0,0.46)",
                          rotate: `${-wheelAngle}deg`,
                          scale: isActive ? 1.28 : 0.96,
                        }}
                      >
                        <CanvasImage src={staticFile(dish.img)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                      </div>
                    );
                  })}
                </div>

                {/* Center Mascot (NO GATCHA label!) */}
                <div
                  style={{
                    position: "absolute",
                    left: "50%",
                    top: 190,
                    width: 204,
                    height: 204,
                    marginLeft: -102,
                    borderRadius: "50%",
                    border: `4px solid ${COLORS.gold}`,
                    background: "radial-gradient(circle, rgba(234,122,36,0.34) 0%, rgba(200,16,24,0.58) 100%)",
                    boxShadow: "0 10px 28px rgba(0,0,0,0.52)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    zIndex: 10,
                    overflow: "hidden",
                    scale: frame >= 78 && frame < 102 ? interpolate(mascotPop, [0, 0.5, 1], [0.9, 1.15, 1], { output: "perceptual-scale" }) : 1,
                  }}
                >
                  <CanvasImage src={staticFile(mascotSrc)} style={{ width: 162, height: 168, objectFit: "contain" }} />
                </div>

                {/* Left & Right Frosted Controls */}
                {["‹", "›"].map((sym, side) => (
                  <div
                    key={sym}
                    style={{
                      position: "absolute",
                      top: 320,
                      [side === 0 ? "left" : "right"]: 36,
                      width: 66,
                      height: 66,
                      borderRadius: 33,
                      backgroundColor: "rgba(255,246,236,0.12)",
                      border: "1.5px solid rgba(245,183,49,0.44)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 44,
                      fontWeight: 700,
                      zIndex: 11,
                    }}
                  >
                    {sym}
                  </div>
                ))}

                {/* TapRipples inside wheel stage */}
                <TapRipple triggerFrame={28} x={679} y={353} color={COLORS.gold} size={110} />
                <TapRipple triggerFrame={78} x={374} y={292} color="#FFF8EE" size={160} />
              </div>
            </div>

            {/* Blurred Sekat Divider */}
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: 582,
                height: 220,
                zIndex: 8,
                backdropFilter: "blur(26px)",
                WebkitBackdropFilter: "blur(26px)",
                background: "linear-gradient(180deg, rgba(22,16,13,0) 0%, rgba(22,16,13,0.78) 44%, rgba(22,16,13,0.98) 100%)",
              }}
            />

            {/* Gold seam */}
            <div style={{ position: "relative", zIndex: 12, width: 520, height: 3, margin: "0 auto -1px", background: "linear-gradient(90deg, rgba(245,183,49,0) 0%, rgba(245,183,49,0.6) 50%, rgba(245,183,49,0) 100%)" }} />

            {/* Overlapping Pop-Out Description Tab */}
            <div
              style={{
                position: "relative",
                zIndex: 16,
                margin: "0 24px 26px",
                padding: "22px 28px 28px",
                borderRadius: "46px 46px 38px 38px",
                background: "linear-gradient(180deg, rgba(43,31,25,0.96) 0%, rgba(26,18,14,0.98) 100%)",
                border: frame >= 148 ? `2.5px solid ${COLORS.gold}` : "1.5px solid rgba(255,244,230,0.22)",
                boxShadow: frame >= 148 ? "0 30px 90px rgba(0,0,0,0.85)" : "0 -12px 34px rgba(0,0,0,0.48)",
                display: "flex",
                flexDirection: "column",
                gap: 18,
                flex: 1,
                scale: tabScale,
              }}
            >
              <div style={{ width: 72, height: 7, borderRadius: 4, backgroundColor: "rgba(255,244,230,0.32)", margin: "0 auto" }} />
              <div style={{ fontSize: 19, color: COLORS.inkMuted, textAlign: "center" }}>
                ← Geser / putar menu kiri-kanan · Klik maskot untuk menu acak →
              </div>

              <div style={{ position: "relative", width: "100%", height: 290, borderRadius: 30, overflow: "hidden", border: "1.5px solid rgba(255,244,230,0.16)" }}>
                <CanvasImage src={staticFile(activeDish.img)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 120, background: "linear-gradient(180deg, rgba(22,16,13,0) 0%, rgba(22,16,13,0.85) 100%)" }} />
                <div style={{ position: "absolute", top: 18, left: 18, padding: "8px 18px", borderRadius: 999, backgroundColor: "rgba(26,17,13,0.86)", border: "1px solid rgba(245,183,49,0.45)", color: COLORS.gold, fontSize: 18, fontWeight: 700 }}>
                  {activeDish.badge}
                </div>
                <div style={{ position: "absolute", bottom: 18, left: 18, padding: "8px 18px", borderRadius: 999, backgroundColor: "rgba(26,17,13,0.86)", border: "1px solid rgba(255,244,230,0.18)", fontSize: 18, fontWeight: 600 }}>
                  {activeDish.meta}
                </div>
              </div>

              <div style={{ fontFamily: FONTS.display, fontSize: 38 }}>{activeDish.name}</div>
              <div style={{ fontSize: 22, color: COLORS.inkSub, lineHeight: 1.4 }}>{activeDish.desc}</div>

              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "auto", position: "relative" }}>
                <div style={{ fontFamily: FONTS.display, fontSize: 36, color: COLORS.gold }}>{activeDish.price}</div>
                <div style={{ padding: "18px 36px", borderRadius: 999, background: goldGradient, color: COLORS.inkOnGold, fontSize: 24, fontWeight: 700 }}>
                  Keranjang
                </div>
                <TapRipple triggerFrame={190} x={560} y={32} color="#FFF8EE" size={110} />
              </div>
            </div>
          </div>
        </PhoneFrame>
      </div>

      {/* Golden Circle Morph Wipe expanding from Keranjang button */}
      {circleScale > 0 && (
        <div
          style={{
            position: "absolute",
            left: 710,
            top: 1545,
            width: 100,
            height: 100,
            marginLeft: -50,
            marginTop: -50,
            borderRadius: "50%",
            backgroundColor: COLORS.gold,
            scale: circleScale,
            zIndex: 80,
            pointerEvents: "none",
          }}
        />
      )}
    </AbsoluteFill>
  );
};
