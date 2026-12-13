import React from "react";
import {interpolate, spring, useCurrentFrame, useVideoConfig} from "remotion";

export interface SubtitleWord {
  text: string;
  color?: string;
  fontSize?: number;
  breakAfter?: boolean;
}

export const KineticSubtitle: React.FC<{
  words: SubtitleWord[];
  bottom?: number;
  staggerFrames?: number;
}> = ({words, bottom = 220, staggerFrames = 5}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  return (
    <div
      style={{
        position: "absolute",
        left: 60,
        right: 60,
        bottom,
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        alignItems: "baseline",
        gap: "10px 18px",
        textAlign: "center",
        zIndex: 20,
      }}
    >
      {words.map((word, idx) => {
        const localFrame = Math.max(0, frame - idx * staggerFrames);
        const pop = spring({
          frame: localFrame,
          fps,
          config: {damping: 14, stiffness: 180, mass: 0.7},
        });
        const opacity = interpolate(pop, [0, 0.4], [0, 1], {extrapolateRight: "clamp"});
        const translateY = interpolate(pop, [0, 1], [28, 0]);
        const scale = interpolate(pop, [0, 1], [0.85, 1]);

        return (
          <React.Fragment key={`${word.text}-${idx}`}>
            <span
              style={{
                display: "inline-block",
                opacity,
                transform: `translateY(${translateY}px) scale(${scale})`,
                color: word.color ?? "#FFFFFF",
                fontSize: word.fontSize ?? 64,
                fontWeight: 800,
                lineHeight: 1.25,
                textShadow:
                  "0 6px 24px rgba(0,0,0,0.85), 0 2px 6px rgba(0,0,0,0.9)",
              }}
            >
              {word.text}
            </span>
            {word.breakAfter && <div style={{flexBasis: "100%", height: 0}} />}
          </React.Fragment>
        );
      })}
    </div>
  );
};
