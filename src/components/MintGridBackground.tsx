import React from "react";
import {AbsoluteFill} from "remotion";

export const MintGridBackground: React.FC = () => {
  const cols = 7;
  const rows = 10;
  const cellSize = 1080 / cols;

  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, #6EC4A7 0%, #98D7C2 28%, #D8F0E8 52%, #FFFFFF 75%, #FFFFFF 100%)",
      }}
    >
      {/* Subtle white grid lines */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(to right, rgba(255,255,255,0.45) 1.5px, transparent 1.5px),
            linear-gradient(to bottom, rgba(255,255,255,0.45) 1.5px, transparent 1.5px)
          `,
          backgroundSize: `${cellSize}px ${cellSize}px`,
          maskImage: "linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.8) 45%, rgba(0,0,0,0) 78%)",
          WebkitMaskImage:
            "linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.8) 45%, rgba(0,0,0,0) 78%)",
        }}
      />

      {/* Grid intersection dots */}
      {Array.from({length: rows}).map((_, r) =>
        Array.from({length: cols + 1}).map((__, c) => {
          const top = r * cellSize;
          if (top > 1150) return null;
          return (
            <div
              key={`${r}-${c}`}
              style={{
                position: "absolute",
                left: c * cellSize - 3,
                top: top - 3,
                width: 6,
                height: 6,
                borderRadius: "50%",
                backgroundColor: "rgba(255,255,255,0.75)",
              }}
            />
          );
        })
      )}
    </AbsoluteFill>
  );
};
