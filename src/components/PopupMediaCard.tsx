import React from "react";
import {
  AbsoluteFill,
  OffthreadVideo,
  Img,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  staticFile,
} from "remotion";
import {MintGridBackground} from "./MintGridBackground";

export const PopupMediaCard: React.FC<{
  mediaSrc: string;
  mediaType: "video" | "image";
  badge?: string;
  badgeColor?: string;
  lines: Array<{text: string; color: string; fontSize?: number}>;
}> = ({mediaSrc, mediaType, badge, badgeColor = "#0284C7", lines}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cardSpring = spring({
    frame,
    fps,
    config: {damping: 13, stiffness: 160, mass: 0.8},
  });

  const cardScale = interpolate(cardSpring, [0, 1], [0.55, 1]);
  const cardOpacity = interpolate(cardSpring, [0, 0.35], [0, 1], {extrapolateRight: "clamp"});

  const textSpring = spring({
    frame: Math.max(0, frame - 5),
    fps,
    config: {damping: 15, stiffness: 140},
  });
  const textY = interpolate(textSpring, [0, 1], [35, 0]);
  const textOpacity = interpolate(textSpring, [0, 0.4], [0, 1], {extrapolateRight: "clamp"});

  return (
    <AbsoluteFill>
      <MintGridBackground />

      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 70px",
          gap: 36,
        }}
      >
        {badge && (
          <div
            style={{
              opacity: cardOpacity,
              transform: `scale(${cardScale})`,
              backgroundColor: badgeColor,
              color: "#FFFFFF",
              fontSize: 24,
              fontWeight: 800,
              letterSpacing: 2.5,
              padding: "10px 28px",
              borderRadius: 999,
              boxShadow: "0 10px 25px rgba(2, 132, 199, 0.25)",
            }}
          >
            {badge}
          </div>
        )}

        {/* Rounded Square Media Card */}
        <div
          style={{
            opacity: cardOpacity,
            transform: `scale(${cardScale})`,
            width: 440,
            height: 440,
            borderRadius: 42,
            overflow: "hidden",
            boxShadow: "0 28px 60px rgba(15, 23, 42, 0.22)",
            border: "6px solid #FFFFFF",
            backgroundColor: "#0F172A",
          }}
        >
          {mediaType === "video" ? (
            <OffthreadVideo
              src={staticFile(mediaSrc)}
              muted
              style={{width: "100%", height: "100%", objectFit: "cover"}}
            />
          ) : (
            <Img
              src={staticFile(mediaSrc)}
              style={{width: "100%", height: "100%", objectFit: "cover"}}
            />
          )}
        </div>

        {/* Clean Colored Bengali Kinetic Text */}
        <div
          style={{
            opacity: textOpacity,
            transform: `translateY(${textY}px)`,
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            gap: 8,
          }}
        >
          {lines.map((line, i) => (
            <div
              key={i}
              style={{
                color: line.color,
                fontSize: line.fontSize ?? 56,
                fontWeight: 800,
                lineHeight: 1.28,
              }}
            >
              {line.text}
            </div>
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
