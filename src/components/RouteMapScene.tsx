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
import {KineticSubtitle} from "./KineticSubtitle";

export const RouteMapScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // First 55 frames: Bangladesh -> Malaysia animated route map; then crossfade into Family photo
  const bgCrossfade = interpolate(frame, [48, 66], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const arcProgress = interpolate(frame, [6, 46], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const bdPop = spring({frame, fps, config: {damping: 14, stiffness: 160}});
  const myPop = spring({
    frame: Math.max(0, frame - 22),
    fps,
    config: {damping: 14, stiffness: 160},
  });

  const familyZoom = interpolate(frame, [45, 120], [1.0, 1.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{backgroundColor: "#041126", overflow: "hidden"}}>
      {/* Layer 1: Dark Blue Glowing Map + Bangladesh to Malaysia Arc */}
      <AbsoluteFill style={{opacity: 1 - bgCrossfade}}>
        {/* Subtle map grid */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(to right, rgba(48,176,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(48,176,255,0.12) 1px, transparent 1px)",
            backgroundSize: "90px 90px",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at 35% 32%, rgba(48,176,255,0.22), transparent 45%), radial-gradient(circle at 68% 62%, rgba(255,192,96,0.22), transparent 45%)",
          }}
        />

        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          {/* Glowing Golden Flight Path */}
          <path
            d="M 330 620 Q 650 760 720 1160"
            fill="none"
            stroke="#FFD628"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray="760"
            strokeDashoffset={760 * (1 - arcProgress)}
            style={{filter: "drop-shadow(0 0 14px rgba(255, 214, 40, 0.9))"}}
          />
        </svg>

        {/* BANGLADESH Pin */}
        <div
          style={{
            position: "absolute",
            left: 165,
            top: 495,
            transform: `scale(${bdPop})`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 10,
          }}
        >
          <div
            style={{
              background: "#991B1B",
              color: "#FFFFFF",
              fontSize: 34,
              fontWeight: 800,
              padding: "12px 32px",
              borderRadius: 14,
              border: "2px solid rgba(255,255,255,0.45)",
              boxShadow: "0 12px 30px rgba(0,0,0,0.5)",
              letterSpacing: 2,
            }}
          >
            BANGLADESH
          </div>
          <div
            style={{
              width: 24,
              height: 24,
              borderRadius: "50%",
              backgroundColor: "#FFD628",
              boxShadow: "0 0 24px #FFD628",
              border: "4px solid #FFFFFF",
            }}
          />
        </div>

        {/* MALAYSIA Pin */}
        <div
          style={{
            position: "absolute",
            left: 560,
            top: 1140,
            transform: `scale(${myPop})`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 10,
          }}
        >
          <div
            style={{
              width: 24,
              height: 24,
              borderRadius: "50%",
              backgroundColor: "#30B0FF",
              boxShadow: "0 0 24px #30B0FF",
              border: "4px solid #FFFFFF",
            }}
          />
          <div
            style={{
              background: "#991B1B",
              color: "#FFFFFF",
              fontSize: 34,
              fontWeight: 800,
              padding: "12px 32px",
              borderRadius: 14,
              border: "2px solid rgba(255,255,255,0.45)",
              boxShadow: "0 12px 30px rgba(0,0,0,0.5)",
              letterSpacing: 2,
            }}
          >
            MALAYSIA
          </div>
        </div>
      </AbsoluteFill>

      {/* Layer 2: Family Support Photo */}
      <AbsoluteFill style={{opacity: bgCrossfade}}>
        <Img
          src={staticFile("images/family.jpg")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: `scale(${familyZoom})`,
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(15,23,42,0.15) 0%, rgba(15,23,42,0.1) 50%, rgba(15,23,42,0.88) 100%)",
          }}
        />
      </AbsoluteFill>

      <KineticSubtitle
        bottom={220}
        staggerFrames={6}
        words={[
          {text: "প্রযোজ্য নিয়মে", color: "#FFFFFF", fontSize: 56},
          {text: "পরিবারসহ", color: "#FFD628", fontSize: 64, breakAfter: true},
          {text: "মালয়েশিয়ায় থাকার", color: "#30B0FF", fontSize: 60},
          {text: "সম্ভাবনাও", color: "#FFFFFF", fontSize: 56},
        ]}
      />
    </AbsoluteFill>
  );
};
