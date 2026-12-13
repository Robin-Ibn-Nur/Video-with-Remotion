import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { BENGALI_FONT, CAPTIONS, COLORS, ENGLISH_FONT } from '../theme';

const HIGHLIGHT_PALETTE = [COLORS.brightGold, '#22C55E', COLORS.skyBlue];

const splitGraphemes = (str: string): string[] => {
  if (typeof Intl !== 'undefined' && 'Segmenter' in Intl) {
    const segmenter = new Intl.Segmenter('bn', { granularity: 'grapheme' });
    return Array.from(segmenter.segment(str), (s) => s.segment);
  }
  return Array.from(str);
};

export const SubtitleBar: React.FC = () => {
  const frame = useCurrentFrame();

  const activeIndex = CAPTIONS.findIndex((c) => frame >= c.startFrame && frame <= c.endFrame);
  const active = activeIndex >= 0 ? CAPTIONS[activeIndex] : undefined;
  if (!active) return null;

  const rel = frame - active.startFrame;
  const totalDur = Math.max(10, active.endFrame - active.startFrame);
  const fadeOut = interpolate(
    frame,
    [active.endFrame - 4, active.endFrame],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Build grapheme list per part so Bengali যুক্তবর্ণ & spaces stay intact
  let highlightCounter = 0;
  const partSegments = active.parts.map((part) => {
    const color = part.gold
      ? HIGHLIGHT_PALETTE[(activeIndex + highlightCounter++) % HIGHLIGHT_PALETTE.length]
      : COLORS.white;
    return {
      graphemes: splitGraphemes(part.text),
      color,
      isHighlight: Boolean(part.gold),
    };
  });

  const totalGraphemes = partSegments.reduce((sum, p) => sum + p.graphemes.length, 0);
  // Finish typing within ~58% of the caption duration so the full line is readable
  const typingFrames = Math.max(12, Math.floor(totalDur * 0.58));
  const visibleCount = Math.min(
    totalGraphemes,
    Math.max(1, Math.ceil((rel / typingFrames) * totalGraphemes))
  );

  const isTyping = visibleCount < totalGraphemes;
  const cursorVisible = isTyping || Math.floor(rel / 6) % 2 === 0;

  let remaining = visibleCount;

  return (
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        justifyContent: 'flex-end',
        alignItems: 'center',
        paddingBottom: 220,
        paddingLeft: 76,
        paddingRight: 76,
      }}
    >
      <div
        style={{
          opacity: fadeOut,
          textAlign: 'center',
          maxWidth: 928,
          width: '100%',
          fontFamily: BENGALI_FONT,
          fontSize: 44,
          fontWeight: 700,
          lineHeight: 1.42,
          wordSpacing: '4px',
          letterSpacing: 0.2,
          textShadow:
            '0 4px 12px rgba(0, 0, 0, 0.95), 0 8px 28px rgba(0, 0, 0, 0.9), 0 0 6px rgba(0, 0, 0, 1)',
        }}
      >
        {partSegments.map((seg, idx) => {
          if (remaining <= 0) return null;
          const take = Math.min(remaining, seg.graphemes.length);
          remaining -= take;
          const textSlice = seg.graphemes.slice(0, take).join('');

          return (
            <span
              key={`${activeIndex}-${idx}`}
              style={{
                color: seg.color,
                whiteSpace: 'pre-wrap',
              }}
            >
              {textSlice}
            </span>
          );
        })}
        <span
          style={{
            color: COLORS.skyBlue,
            opacity: cursorVisible ? 0.9 : 0,
            marginLeft: 2,
            fontWeight: 600,
          }}
        >
          |
        </span>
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
          gap: '4px 16px',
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
                transform: `translateY(${(1 - wp) * 24}px)`,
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
