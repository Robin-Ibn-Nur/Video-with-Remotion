import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { BENGALI_FONT, CAPTIONS, COLORS, ENGLISH_FONT } from '../theme';

const HIGHLIGHT_PALETTE = [COLORS.brightGold, '#22C55E', COLORS.skyBlue];

export const SubtitleBar: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const activeIndex = CAPTIONS.findIndex((c) => frame >= c.startFrame && frame <= c.endFrame);
  const active = activeIndex >= 0 ? CAPTIONS[activeIndex] : undefined;
  if (!active) return null;

  const rel = frame - active.startFrame;
  const fadeOut = interpolate(
    frame,
    [active.endFrame - 4, active.endFrame],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Split each caption part into words so every word pops kinetically
  const wordTokens: Array<{ text: string; color: string; isHighlight: boolean }> = [];
  let highlightCounter = 0;
  active.parts.forEach((part) => {
    const tokens = part.text.split(/(\s+)/).filter((t) => t.length > 0);
    tokens.forEach((tok) => {
      if (tok.trim().length === 0) return;
      const color = part.gold
        ? HIGHLIGHT_PALETTE[(activeIndex + highlightCounter) % HIGHLIGHT_PALETTE.length]
        : COLORS.white;
      wordTokens.push({ text: tok, color, isHighlight: Boolean(part.gold) });
    });
    if (part.gold) highlightCounter += 1;
  });

  return (
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        justifyContent: 'flex-end',
        alignItems: 'center',
        paddingBottom: 225,
        paddingLeft: 56,
        paddingRight: 56,
      }}
    >
      <div
        style={{
          opacity: fadeOut,
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'baseline',
          gap: '6px 14px',
          textAlign: 'center',
          maxWidth: 960,
        }}
      >
        {wordTokens.map((word, idx) => {
          const wordFrame = Math.max(0, rel - idx * 3);
          const pop = spring({
            frame: wordFrame,
            fps,
            config: { damping: 12, stiffness: 220, mass: 0.65 },
          });
          const wordOpacity = interpolate(pop, [0, 0.35], [0, 1], { extrapolateRight: 'clamp' });
          const wordY = interpolate(pop, [0, 1], [24, 0]);
          const wordScale = interpolate(pop, [0, 1], [0.78, word.isHighlight ? 1.06 : 1]);

          return (
            <span
              key={`${activeIndex}-${idx}-${word.text}`}
              style={{
                display: 'inline-block',
                opacity: wordOpacity,
                transform: `translateY(${wordY}px) scale(${wordScale})`,
                fontFamily: BENGALI_FONT,
                fontSize: word.isHighlight ? 54 : 48,
                fontWeight: 800,
                lineHeight: 1.32,
                color: word.color,
                textShadow:
                  '0 4px 12px rgba(0, 0, 0, 0.95), 0 8px 28px rgba(0, 0, 0, 0.9), 0 0 6px rgba(0, 0, 0, 1)',
                letterSpacing: 0.2,
              }}
            >
              {word.text}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

export const HeadlineBlock: React.FC<{
  eyebrow?: string;
  title: string;
  subtitle?: string;
  accent?: 'blue' | 'gold';
  top?: number;
}> = ({ eyebrow, title, subtitle, accent = 'blue', top = 210 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ease = Easing.bezier(0.22, 1, 0.36, 1);

  const p1 = spring({ frame: Math.max(0, frame - 1), fps, config: { damping: 13, stiffness: 200 } });
  const accentColor = accent === 'gold' ? COLORS.brightGold : COLORS.skyBlue;

  const titleWords = title.split(' ');
  const subProgress = interpolate(frame, [10, 32], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: ease,
  });
  const visibleChars = subtitle ? Math.floor(subtitle.length * subProgress) : 0;

  return (
    <div
      style={{
        position: 'absolute',
        top,
        left: 64,
        right: 64,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
      }}
    >
      {eyebrow && (
        <div
          style={{
            opacity: interpolate(p1, [0, 0.4], [0, 1], { extrapolateRight: 'clamp' }),
            transform: `translateY(${(1 - p1) * 18}px) scale(${interpolate(p1, [0, 1], [0.82, 1])})`,
            fontFamily: ENGLISH_FONT,
            fontSize: 24,
            fontWeight: 700,
            letterSpacing: 4,
            color: accentColor,
            background: 'rgba(15, 23, 42, 0.78)',
            border: `1.5px solid ${accentColor}`,
            borderRadius: 999,
            padding: '8px 24px',
            marginBottom: 20,
            textTransform: 'uppercase',
            boxShadow: `0 0 24px ${accent === 'gold' ? 'rgba(255,214,40,0.32)' : 'rgba(48,176,255,0.35)'}`,
          }}
        >
          {eyebrow}
        </div>
      )}

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '4px 14px',
        }}
      >
        {titleWords.map((w, idx) => {
          const wp = spring({
            frame: Math.max(0, frame - 4 - idx * 3),
            fps,
            config: { damping: 13, stiffness: 190 },
          });
          return (
            <span
              key={`${w}-${idx}`}
              style={{
                display: 'inline-block',
                opacity: interpolate(wp, [0, 0.35], [0, 1], { extrapolateRight: 'clamp' }),
                transform: `translateY(${(1 - wp) * 24}px) scale(${interpolate(wp, [0, 1], [0.85, 1])})`,
                fontFamily: ENGLISH_FONT,
                fontSize: 64,
                fontWeight: 800,
                lineHeight: 1.12,
                color: COLORS.white,
                textShadow: '0 6px 28px rgba(0,0,0,0.85)',
                letterSpacing: 1,
              }}
            >
              {w}
            </span>
          );
        })}
      </div>

      {subtitle && (
        <div
          style={{
            marginTop: 14,
            opacity: subProgress > 0.02 ? 1 : 0,
            fontFamily: ENGLISH_FONT,
            fontSize: 28,
            fontWeight: 600,
            color: accent === 'gold' ? COLORS.warmGold : '#D8EEFF',
            textShadow: '0 3px 16px rgba(0,0,0,0.85)',
            minHeight: 38,
          }}
        >
          {subtitle.slice(0, visibleChars)}
        </div>
      )}
    </div>
  );
};
