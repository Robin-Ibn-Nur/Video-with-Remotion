import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion';
import { COLORS } from '../theme';

export type TransitionKind =
  | 'none'
  | 'zoom-push'
  | 'split-horizontal'
  | 'whip-slide'
  | 'fold-3d'
  | 'stretch-x'
  | 'spin-zoom'
  | 'mirror-grid'
  | 'cinematic-reveal';

const TRANS_FRAMES = 8;

export const SceneTransition: React.FC<{
  durationInFrames: number;
  inType: TransitionKind;
  outType: TransitionKind;
  width?: number;
  height?: number;
  children: React.ReactNode;
}> = ({ durationInFrames, inType, outType, width = 1080, height = 1920, children }) => {
  const frame = useCurrentFrame();

  const inP =
    inType === 'none'
      ? 1
      : interpolate(frame, [0, TRANS_FRAMES], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.bezier(0.12, 0.9, 0.2, 1),
        });

  const outStart = durationInFrames - TRANS_FRAMES;
  const outP =
    outType === 'none'
      ? 0
      : interpolate(frame, [outStart, durationInFrames], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.bezier(0.8, 0, 0.88, 0.1),
        });

  // 1. SPLIT (3 horizontal strips sliding from alternating sides, like 0:01-0:03 of reference)
  if (
    (frame < TRANS_FRAMES && inType === 'split-horizontal') ||
    (frame > outStart && outType === 'split-horizontal')
  ) {
    const isIn = frame < TRANS_FRAMES && inType === 'split-horizontal';
    const offset = isIn
      ? interpolate(inP, [0, 1], [width, 0])
      : interpolate(outP, [0, 1], [0, width]);
    const blur = isIn
      ? interpolate(inP, [0, 0.6, 1], [10, 4, 0])
      : interpolate(outP, [0, 0.4, 1], [0, 6, 12]);

    return (
      <AbsoluteFill>
        <AbsoluteFill
          style={{
            clipPath: 'inset(0 0 66.66% 0)',
            transform: `translateX(${-offset}px)`,
            filter: blur > 0.3 ? `blur(${blur}px)` : undefined,
          }}
        >
          {children}
        </AbsoluteFill>
        <AbsoluteFill
          style={{
            clipPath: 'inset(33.33% 0 33.33% 0)',
            transform: `translateX(${offset}px)`,
            filter: blur > 0.3 ? `blur(${blur}px)` : undefined,
          }}
        >
          {children}
        </AbsoluteFill>
        <AbsoluteFill
          style={{
            clipPath: 'inset(66.66% 0 0 0)',
            transform: `translateX(${-offset}px)`,
            filter: blur > 0.3 ? `blur(${blur}px)` : undefined,
          }}
        >
          {children}
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  // 2. MIRROR GRID (3x3 tile zoom-out snap, like 0:14 of reference)
  if (frame < TRANS_FRAMES && inType === 'mirror-grid') {
    const gridScale = interpolate(inP, [0, 1], [2.6, 1]);
    const blur = interpolate(inP, [0, 0.6, 1], [8, 2, 0]);
    if (inP < 0.92) {
      return (
        <AbsoluteFill style={{ backgroundColor: COLORS.black, overflow: 'hidden' }}>
          <div
            style={{
              width: '100%',
              height: '100%',
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gridTemplateRows: 'repeat(3, 1fr)',
              transform: `scale(${gridScale})`,
              filter: blur > 0.3 ? `blur(${blur}px)` : undefined,
            }}
          >
            {Array.from({ length: 9 }).map((_, idx) => {
              const flipX = idx % 2 === 1 ? -1 : 1;
              return (
                <div
                  key={idx}
                  style={{
                    position: 'relative',
                    overflow: 'hidden',
                    transform: `scaleX(${flipX})`,
                  }}
                >
                  <div
                    style={{
                      width,
                      height,
                      transform: 'scale(0.3334)',
                      transformOrigin: 'top left',
                    }}
                  >
                    {children}
                  </div>
                </div>
              );
            })}
          </div>
        </AbsoluteFill>
      );
    }
  }

  let transform = '';
  let filter = '';
  let opacity = 1;
  let transformOrigin = 'center center';
  let foldShadowOpacity = 0;

  if (frame < TRANS_FRAMES && inType !== 'none') {
    if (inType === 'zoom-push') {
      const s = interpolate(inP, [0, 1], [1.7, 1]);
      const b = interpolate(inP, [0, 0.7, 1], [12, 4, 0]);
      transform = `scale(${s})`;
      filter = b > 0.2 ? `blur(${b}px)` : '';
    } else if (inType === 'whip-slide') {
      const tx = interpolate(inP, [0, 1], [width, 0]);
      const b = interpolate(inP, [0, 0.6, 1], [16, 6, 0]);
      transform = `translateX(${tx}px)`;
      filter = b > 0.2 ? `blur(${b}px)` : '';
    } else if (inType === 'fold-3d') {
      const ry = interpolate(inP, [0, 1], [88, 0]);
      transformOrigin = 'left center';
      transform = `perspective(1200px) rotateY(${ry}deg)`;
      foldShadowOpacity = interpolate(inP, [0, 1], [0.65, 0]);
    } else if (inType === 'stretch-x') {
      const sx = interpolate(inP, [0, 0.55, 1], [2.2, 0.94, 1]);
      const sy = interpolate(inP, [0, 0.55, 1], [0.76, 1.03, 1]);
      const b = interpolate(inP, [0, 0.65, 1], [12, 3, 0]);
      transform = `scale(${sx}, ${sy})`;
      filter = b > 0.2 ? `blur(${b}px)` : '';
    } else if (inType === 'spin-zoom') {
      const rot = interpolate(inP, [0, 1], [-36, 0]);
      const s = interpolate(inP, [0, 1], [1.85, 1]);
      const b = interpolate(inP, [0, 0.7, 1], [14, 4, 0]);
      transform = `rotate(${rot}deg) scale(${s})`;
      filter = b > 0.2 ? `blur(${b}px)` : '';
    } else if (inType === 'cinematic-reveal') {
      const s = interpolate(inP, [0, 1], [1.25, 1]);
      transform = `scale(${s})`;
      opacity = interpolate(inP, [0, 0.6, 1], [0, 0.92, 1]);
    }
  } else if (frame > outStart && outType !== 'none') {
    if (outType === 'zoom-push') {
      const s = interpolate(outP, [0, 1], [1, 1.7]);
      const b = interpolate(outP, [0, 1], [0, 12]);
      transform = `scale(${s})`;
      filter = b > 0.2 ? `blur(${b}px)` : '';
    } else if (outType === 'whip-slide') {
      const tx = interpolate(outP, [0, 1], [0, -width]);
      const b = interpolate(outP, [0, 1], [0, 16]);
      transform = `translateX(${tx}px)`;
      filter = b > 0.2 ? `blur(${b}px)` : '';
    } else if (outType === 'fold-3d') {
      const ry = interpolate(outP, [0, 1], [0, -88]);
      transformOrigin = 'right center';
      transform = `perspective(1200px) rotateY(${ry}deg)`;
      foldShadowOpacity = interpolate(outP, [0, 1], [0, 0.65]);
    } else if (outType === 'stretch-x') {
      const sx = interpolate(outP, [0, 1], [1, 2.2]);
      const sy = interpolate(outP, [0, 1], [1, 0.76]);
      const b = interpolate(outP, [0, 1], [0, 12]);
      transform = `scale(${sx}, ${sy})`;
      filter = b > 0.2 ? `blur(${b}px)` : '';
    } else if (outType === 'spin-zoom') {
      const rot = interpolate(outP, [0, 1], [0, 36]);
      const s = interpolate(outP, [0, 1], [1, 1.85]);
      const b = interpolate(outP, [0, 1], [0, 14]);
      transform = `rotate(${rot}deg) scale(${s})`;
      filter = b > 0.2 ? `blur(${b}px)` : '';
    } else if (outType === 'cinematic-reveal') {
      const s = interpolate(outP, [0, 1], [1, 1.25]);
      transform = `scale(${s})`;
      opacity = interpolate(outP, [0, 1], [1, 0]);
    }
  }

  return (
    <AbsoluteFill
      style={{
        transform: transform || undefined,
        filter: filter || undefined,
        opacity,
        transformOrigin,
      }}
    >
      {children}
      {foldShadowOpacity > 0.01 && (
        <AbsoluteFill
          style={{
            backgroundColor: `rgba(0, 0, 0, ${foldShadowOpacity})`,
            pointerEvents: 'none',
          }}
        />
      )}
    </AbsoluteFill>
  );
};

export const ChromaticFlash: React.FC<{ triggerFrame: number }> = ({ triggerFrame }) => {
  const frame = useCurrentFrame();
  const rel = frame - triggerFrame;
  if (rel < -3 || rel > 4) return null;

  const intensity = interpolate(rel, [-3, 0, 4], [0, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ pointerEvents: 'none', mixBlendMode: 'screen', opacity: intensity * 0.75 }}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          boxShadow: `inset ${22 * intensity}px 0 28px rgba(255, 40, 85, 0.8), inset ${-22 * intensity}px 0 28px rgba(0, 225, 255, 0.85)`,
        }}
      />
    </AbsoluteFill>
  );
};

export const GoldParticles: React.FC<{ count?: number; intensity?: number }> = ({
  count = 26,
  intensity = 1,
}) => {
  const frame = useCurrentFrame();
  const items = Array.from({ length: count }, (_, i) => {
    const seed = (i * 137.5) % 100;
    const baseX = ((i * 73 + 19) % 94) + 3;
    const baseY = ((i * 59 + 41) % 88) + 6;
    const size = 5 + (i % 5) * 3.5;
    const speed = 0.6 + (i % 4) * 0.35;
    const yOffset = ((frame * speed + seed * 3) % 240) - 120;
    const xDrift = Math.sin(frame * 0.04 + i) * 18;
    const twinkle = 0.45 + 0.55 * Math.sin(frame * 0.12 + i * 1.3);

    return (
      <div
        key={i}
        style={{
          position: 'absolute',
          left: `${baseX}%`,
          top: `${baseY}%`,
          width: size,
          height: size,
          borderRadius: '50%',
          transform: `translate(${xDrift}px, ${-yOffset}px)`,
          background: i % 3 === 0 ? COLORS.brightGold : COLORS.warmGold,
          opacity: twinkle * 0.75 * intensity,
          boxShadow: `0 0 ${size * 2.4}px ${COLORS.brightGold}`,
        }}
      />
    );
  });

  return <AbsoluteFill style={{ pointerEvents: 'none', overflow: 'hidden' }}>{items}</AbsoluteFill>;
};
