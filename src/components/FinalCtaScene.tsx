import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  staticFile,
} from "remotion";
import {MintGridBackground} from "./MintGridBackground";

export const FinalCtaScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Phase 1: 0 - 82f (Contact + CTA), Phase 2: 82 - 152f (Logo Reveal + Tagline)
  const isLogoPhase = frame >= 82;

  const circleSpring = spring({
    frame,
    fps,
    config: {damping: 12, stiffness: 170},
  });
  const circleScale = interpolate(circleSpring, [0, 1], [0.2, 1]);

  const contactSpring = spring({
    frame: Math.max(0, frame - 18),
    fps,
    config: {damping: 15, stiffness: 140},
  });
  const contactY = interpolate(contactSpring, [0, 1], [36, 0]);
  const contactOpacity = interpolate(contactSpring, [0, 0.4], [0, 1], {
    extrapolateRight: "clamp",
  });

  const logoFrame = Math.max(0, frame - 82);
  const logoSpring = spring({
    frame: logoFrame,
    fps,
    config: {damping: 13, stiffness: 150},
  });
  const logoScale = interpolate(logoSpring, [0, 1], [0.65, 1]);
  const logoOpacity = interpolate(logoSpring, [0, 0.35], [0, 1], {
    extrapolateRight: "clamp",
  });

  const taglineSpring = spring({
    frame: Math.max(0, logoFrame - 12),
    fps,
    config: {damping: 15, stiffness: 130},
  });
  const taglineY = interpolate(taglineSpring, [0, 1], [30, 0]);
  const taglineOpacity = interpolate(taglineSpring, [0, 0.4], [0, 1], {
    extrapolateRight: "clamp",
  });

  const stars = [
    {left: 110, top: 760, size: 36, color: "#F59E0B", delay: 6},
    {left: 880, top: 820, size: 42, color: "#30B0FF", delay: 10},
    {left: 160, top: 1150, size: 32, color: "#30B0FF", delay: 14},
    {left: 840, top: 1180, size: 38, color: "#F59E0B", delay: 18},
  ];

  return (
    <AbsoluteFill>
      <MintGridBackground />

      {!isLogoPhase ? (
        <AbsoluteFill
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "0 60px",
            gap: 36,
          }}
        >
          {/* Blue Circle Pop */}
          <div
            style={{
              transform: `scale(${circleScale})`,
              width: 340,
              height: 340,
              borderRadius: "50%",
              backgroundColor: "#0284C7",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              boxShadow: "0 20px 50px rgba(2, 132, 199, 0.35)",
              padding: 24,
            }}
          >
            <div style={{fontSize: 42, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.2}}>
              পরিকল্পনা
            </div>
            <div style={{fontSize: 50, fontWeight: 900, color: "#FFD628", lineHeight: 1.2}}>
              শুরু করুন
            </div>
            <div style={{fontSize: 44, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.2}}>
              আজই!
            </div>
          </div>

          {/* Black CTA Pill */}
          <div
            style={{
              opacity: contactOpacity,
              transform: `translateY(${contactY}px)`,
              backgroundColor: "#0F172A",
              color: "#FFFFFF",
              fontSize: 46,
              fontWeight: 800,
              padding: "18px 54px",
              borderRadius: 999,
              boxShadow: "0 14px 30px rgba(15, 23, 42, 0.25)",
            }}
          >
            যোগাযোগ করুন
          </div>

          {/* Contact Details */}
          <div
            style={{
              opacity: contactOpacity,
              transform: `translateY(${contactY}px)`,
              textAlign: "center",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 14,
            }}
          >
            <div style={{fontSize: 38, fontWeight: 800, color: "#0F172A"}}>
              Call / WhatsApp
            </div>
            <div style={{fontSize: 44, fontWeight: 800, color: "#DC2626", letterSpacing: 1}}>
              📱 +880 1944-783789
            </div>
            <div
              style={{
                fontSize: 28,
                fontWeight: 700,
                color: "#1E293B",
                lineHeight: 1.45,
                maxWidth: 820,
                marginTop: 6,
              }}
            >
              📍 House 42/43, Treasure Island (Lift-03),
              <br />
              Siddheswari Circular Road, Dhaka-1217, Bangladesh.
            </div>
          </div>
        </AbsoluteFill>
      ) : (
        <AbsoluteFill
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "0 70px",
            gap: 28,
          }}
        >
          {/* Floating accent stars */}
          {stars.map((s, idx) => {
            const sp = spring({
              frame: Math.max(0, logoFrame - s.delay),
              fps,
              config: {damping: 12, stiffness: 160},
            });
            return (
              <div
                key={idx}
                style={{
                  position: "absolute",
                  left: s.left,
                  top: s.top,
                  fontSize: s.size,
                  color: s.color,
                  opacity: sp,
                  transform: `scale(${sp}) rotate(${logoFrame * 1.5}deg)`,
                }}
              >
                ★
              </div>
            );
          })}

          <div
            style={{
              opacity: logoOpacity,
              transform: `scale(${logoScale})`,
              width: 560,
              padding: 20,
              borderRadius: 28,
              backgroundColor: "rgba(255,255,255,0.85)",
              boxShadow: "0 20px 50px rgba(15, 23, 42, 0.1)",
            }}
          >
            <Img
              src={staticFile("images/eduneer-logo.jpeg")}
              style={{
                width: "100%",
                height: "auto",
                display: "block",
                mixBlendMode: "multiply",
              }}
            />
          </div>

          <div
            style={{
              opacity: taglineOpacity,
              transform: `translateY(${taglineY}px)`,
              textAlign: "center",
              fontSize: 40,
              fontWeight: 800,
              color: "#DC2626",
              lineHeight: 1.4,
            }}
          >
            আপনার বিদেশে উচ্চশিক্ষার স্বপ্ন পূরণের
            <br />
            <span style={{color: "#0F172A"}}>বিশ্বস্ত সহায়ক</span>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
