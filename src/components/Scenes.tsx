import React from 'react';
import {
  AbsoluteFill,
  Easing,
  Img,
  OffthreadVideo,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { Award, Briefcase, FileCheck2, GraduationCap, MapPin, Phone, ArrowRightLeft } from 'lucide-react';
import { COLORS, ENGLISH_FONT } from '../theme';
import { HeadlineBlock } from './Overlays';
import { GoldParticles } from './Transitions';

const CinematicVignette: React.FC<{ warm?: boolean; navyTint?: number }> = ({
  warm = false,
  navyTint = 0.35,
}) => (
  <AbsoluteFill
    style={{
      pointerEvents: 'none',
      background: warm
        ? `radial-gradient(circle at 50% 42%, rgba(255,192,96,0.16) 0%, rgba(15,23,42,0.52) 65%, rgba(0,0,0,0.82) 100%)`
        : `linear-gradient(180deg, rgba(15,23,42,${navyTint + 0.25}) 0%, rgba(15,23,42,${navyTint * 0.45}) 42%, rgba(0,0,0,${navyTint + 0.42}) 100%)`,
    }}
  />
);

export const Scene01Dream: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const blackReveal = interpolate(frame, [0, 8], [0, 1], { extrapolateRight: 'clamp' });
  const zoom = interpolate(frame, [0, 69], [1.0, 1.07]);
  const streakX = interpolate(frame, [4, 34], [-900, 1200], { extrapolateRight: 'clamp' });
  const streakOp = interpolate(frame, [4, 14, 34], [0, 0.9, 0], { extrapolateRight: 'clamp' });
  const badgeS = spring({ frame: frame - 6, fps, config: { damping: 14, stiffness: 160 } });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.black }}>
      <AbsoluteFill style={{ opacity: blackReveal, transform: `scale(${zoom})` }}>
        <OffthreadVideo
          src={staticFile('media/scene1.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </AbsoluteFill>
      <CinematicVignette navyTint={0.28} />
      {/* Sky-blue cinematic light streak */}
      <div
        style={{
          position: 'absolute',
          top: 320,
          left: 0,
          width: 900,
          height: 18,
          transform: `translateX(${streakX}px) rotate(-12deg)`,
          background: `linear-gradient(90deg, transparent, ${COLORS.skyBlue}, #FFFFFF, ${COLORS.azureBlue}, transparent)`,
          filter: 'blur(8px)',
          opacity: streakOp,
        }}
      />
      <div style={{ opacity: badgeS }}>
        <HeadlineBlock
          eyebrow="STUDY IN MALAYSIA"
          title="YOUR DREAM. YOUR FUTURE."
          accent="blue"
          top={220}
        />
      </div>
    </AbsoluteFill>
  );
};

export const Scene02Opportunity: React.FC = () => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, 104], [1.0, 1.06]);

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.deepNavy }}>
      <AbsoluteFill style={{ transform: `scale(${zoom})` }}>
        <OffthreadVideo
          src={staticFile('media/scene2.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </AbsoluteFill>
      <CinematicVignette navyTint={0.32} />
      <HeadlineBlock
        eyebrow="YOUR BUDGET. YOUR CHOICE."
        title="MALAYSIAN UNIVERSITIES"
        subtitle="Affordable to Top-Ranked Campuses"
        accent="blue"
        top={210}
      />
    </AbsoluteFill>
  );
};

export const Scene03Scholarship: React.FC = () => {
  const frame = useCurrentFrame();
  const ease = Easing.bezier(0.22, 1, 0.36, 1);
  const p1 = interpolate(frame, [2, 16], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease });
  const p2 = interpolate(frame, [7, 22], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease });
  const p3 = interpolate(frame, [13, 28], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.deepNavy }}>
      <OffthreadVideo
        src={staticFile('media/scene3.mp4')}
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
      />
      <CinematicVignette warm />
      <GoldParticles count={28} intensity={1} />
      <div
        style={{
          position: 'absolute',
          top: 215,
          left: 64,
          right: 64,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            opacity: p1,
            transform: `translateY(${(1 - p1) * 18}px)`,
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            background: 'linear-gradient(135deg, rgba(255,192,96,0.22), rgba(15,23,42,0.85))',
            border: `2px solid ${COLORS.brightGold}`,
            borderRadius: 999,
            padding: '12px 28px',
            boxShadow: '0 0 36px rgba(255,214,40,0.35)',
            marginBottom: 18,
          }}
        >
          <Award size={30} color={COLORS.brightGold} />
          <span
            style={{
              fontFamily: ENGLISH_FONT,
              fontSize: 25,
              fontWeight: 700,
              letterSpacing: 2.5,
              color: COLORS.brightGold,
            }}
          >
            SCHOLARSHIP OPPORTUNITIES
          </span>
        </div>
        <div
          style={{
            opacity: p2,
            transform: `translateY(${(1 - p2) * 24}px)`,
            fontFamily: ENGLISH_FONT,
            fontSize: 48,
            fontWeight: 800,
            color: COLORS.white,
            textAlign: 'center',
            textShadow: '0 4px 20px rgba(0,0,0,0.85)',
          }}
        >
          Make Your Education More Affordable
        </div>
        <div
          style={{
            marginTop: 10,
            opacity: p3,
            transform: `translateY(${(1 - p3) * 18}px)`,
            fontFamily: ENGLISH_FONT,
            fontSize: 22,
            fontWeight: 500,
            color: 'rgba(255,255,255,0.82)',
          }}
        >
          Subject to University Policy & Eligibility
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Scene04CreditTransfer: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardIn = spring({ frame, fps, config: { damping: 14, stiffness: 150 } });
  const dashOffset = interpolate(frame, [4, 48], [260, 0], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.deepNavy }}>
      <OffthreadVideo
        src={staticFile('media/scene4.mp4')}
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
      />
      <CinematicVignette navyTint={0.36} />
      <HeadlineBlock
        eyebrow="ACADEMIC PATHWAY"
        title="CREDIT TRANSFER"
        subtitle="Continue Your Academic Journey"
        accent="blue"
        top={195}
      />
      {/* Animated Sky-Blue Pathway Graphic */}
      <div
        style={{
          position: 'absolute',
          top: 520,
          left: 110,
          right: 110,
          height: 150,
          opacity: cardIn,
          transform: `translateY(${(1 - cardIn) * 20}px)`,
          background: 'rgba(15, 23, 42, 0.72)',
          backdropFilter: 'blur(10px)',
          border: '1.5px solid rgba(48, 176, 255, 0.45)',
          borderRadius: 24,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 38px',
          boxShadow: '0 12px 32px rgba(0,0,0,0.45)',
        }}
      >
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontFamily: ENGLISH_FONT, fontSize: 20, fontWeight: 700, color: '#BFE6FF' }}>
            CURRENT STUDY
          </div>
          <div style={{ fontFamily: ENGLISH_FONT, fontSize: 16, color: 'rgba(255,255,255,0.75)' }}>
            Diploma / Degree
          </div>
        </div>
        <svg width="260" height="44" viewBox="0 0 260 44">
          <path
            d="M 10 22 Q 130 4 245 22"
            fill="none"
            stroke="rgba(48,176,255,0.25)"
            strokeWidth="4"
          />
          <path
            d="M 10 22 Q 130 4 245 22"
            fill="none"
            stroke={COLORS.skyBlue}
            strokeWidth="4"
            strokeDasharray="260"
            strokeDashoffset={dashOffset}
            strokeLinecap="round"
          />
          <circle cx="10" cy="22" r="6" fill={COLORS.brightGold} />
          <circle cx="245" cy="22" r="7" fill={COLORS.skyBlue} />
        </svg>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontFamily: ENGLISH_FONT, fontSize: 20, fontWeight: 700, color: COLORS.brightGold }}>
            MALAYSIA UNI
          </div>
          <div style={{ fontFamily: ENGLISH_FONT, fontSize: 16, color: 'rgba(255,255,255,0.75)' }}>
            Eligible Credits
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Scene05VisaJob: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const badge1 = spring({ frame: frame - 3, fps, config: { damping: 14, stiffness: 160 } });
  const badge2 = spring({ frame: frame - 16, fps, config: { damping: 14, stiffness: 160 } });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.deepNavy }}>
      <OffthreadVideo
        src={staticFile('media/scene5.mp4')}
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
      />
      <CinematicVignette navyTint={0.34} />
      <HeadlineBlock
        eyebrow="COMPLETE GUIDANCE"
        title="END-TO-END SUPPORT"
        accent="blue"
        top={195}
      />
      <div
        style={{
          position: 'absolute',
          top: 410,
          left: 80,
          right: 80,
          display: 'flex',
          gap: 24,
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            flex: 1,
            opacity: badge1,
            transform: `translateY(${(1 - badge1) * 24}px)`,
            background: 'rgba(15, 23, 42, 0.78)',
            backdropFilter: 'blur(12px)',
            border: `1.5px solid ${COLORS.skyBlue}`,
            borderRadius: 22,
            padding: '24px 20px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 12,
            boxShadow: '0 0 28px rgba(48,176,255,0.22)',
          }}
        >
          <FileCheck2 size={42} color={COLORS.skyBlue} />
          <div style={{ fontFamily: ENGLISH_FONT, fontSize: 28, fontWeight: 800, color: COLORS.white }}>
            VISA GUIDANCE
          </div>
          <div style={{ fontFamily: ENGLISH_FONT, fontSize: 18, color: '#CBE9FF', textAlign: 'center' }}>
            Step-by-step documentation
          </div>
        </div>
        <div
          style={{
            flex: 1,
            opacity: badge2,
            transform: `translateY(${(1 - badge2) * 24}px)`,
            background: 'rgba(15, 23, 42, 0.78)',
            backdropFilter: 'blur(12px)',
            border: `1.5px solid ${COLORS.brightGold}`,
            borderRadius: 22,
            padding: '24px 20px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 12,
            boxShadow: '0 0 28px rgba(255,214,40,0.22)',
          }}
        >
          <Briefcase size={42} color={COLORS.brightGold} />
          <div style={{ fontFamily: ENGLISH_FONT, fontSize: 28, fontWeight: 800, color: COLORS.white }}>
            JOB SUPPORT
          </div>
          <div style={{ fontFamily: ENGLISH_FONT, fontSize: 18, color: COLORS.warmGold, textAlign: 'center' }}>
            Career & guidance support
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Scene06Family: React.FC = () => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, 117], [1.02, 1.12]);
  const panY = interpolate(frame, [0, 117], [0, -18]);

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.deepNavy }}>
      <AbsoluteFill style={{ transform: `scale(${zoom}) translateY(${panY}px)` }}>
        <Img
          src={staticFile('media/scene6.jpg')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </AbsoluteFill>
      <CinematicVignette warm />
      <GoldParticles count={16} intensity={0.65} />
      <HeadlineBlock
        eyebrow="FAMILY SUPPORT"
        title="EXPLORE FAMILY OPTIONS"
        subtitle="Guidance Based on Eligibility & Rules"
        accent="gold"
        top={215}
      />
    </AbsoluteFill>
  );
};

const INFO_CARDS = [
  { icon: Award, label: 'Scholarship', desc: 'Merit & need-based options', accent: COLORS.brightGold },
  { icon: ArrowRightLeft, label: 'Credit Transfer', desc: 'Continue existing credits', accent: COLORS.skyBlue },
  { icon: FileCheck2, label: 'Visa Guidance', desc: 'Complete file preparation', accent: COLORS.skyBlue },
  { icon: Briefcase, label: 'Job Support', desc: 'Career readiness guidance', accent: COLORS.brightGold },
];

export const Scene07BrandPromise: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const zoom = interpolate(frame, [0, 151], [1.0, 1.07]);

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.deepNavy }}>
      <AbsoluteFill style={{ transform: `scale(${zoom})`, opacity: 0.36 }}>
        <Img
          src={staticFile('media/scene7.jpg')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(15,23,42,0.92) 0%, rgba(15,23,42,0.74) 50%, rgba(15,23,42,0.96) 100%)',
        }}
      />
      <HeadlineBlock
        eyebrow="EDUNEER MALAYSIA"
        title="YOUR JOURNEY. OUR GUIDANCE."
        accent="blue"
        top={185}
      />
      {/* 2x2 Premium Glass Info Cards */}
      <div
        style={{
          position: 'absolute',
          top: 470,
          left: 68,
          right: 68,
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 24,
        }}
      >
        {INFO_CARDS.map((card, idx) => {
          const Icon = card.icon;
          const s = spring({
            frame: frame - idx * 7,
            fps,
            config: { damping: 14, stiffness: 165 },
          });
          return (
            <div
              key={card.label}
              style={{
                opacity: s,
                transform: `translateY(${(1 - s) * 28}px) scale(${0.92 + s * 0.08})`,
                background: 'linear-gradient(160deg, rgba(30,41,59,0.88), rgba(15,23,42,0.92))',
                border: `1.5px solid ${card.accent}`,
                borderRadius: 24,
                padding: '28px 22px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                gap: 12,
                boxShadow: `0 12px 32px rgba(0,0,0,0.45), inset 0 0 24px rgba(48,176,255,0.08)`,
              }}
            >
              <div
                style={{
                  width: 58,
                  height: 58,
                  borderRadius: 16,
                  background: 'rgba(48,176,255,0.12)',
                  border: `1px solid ${card.accent}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Icon size={30} color={card.accent} />
              </div>
              <div
                style={{
                  fontFamily: ENGLISH_FONT,
                  fontSize: 30,
                  fontWeight: 800,
                  color: COLORS.white,
                }}
              >
                {card.label}
              </div>
              <div
                style={{
                  fontFamily: ENGLISH_FONT,
                  fontSize: 20,
                  fontWeight: 500,
                  color: 'rgba(255,255,255,0.78)',
                  lineHeight: 1.35,
                }}
              >
                {card.desc}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

export const Scene08FinalCTA: React.FC = () => {
  const frame = useCurrentFrame();
  const ease = Easing.bezier(0.22, 1, 0.36, 1);
  const logoEase = interpolate(frame, [2, 16], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease });
  const headEase = interpolate(frame, [10, 24], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease });
  const pillEase = interpolate(frame, [17, 31], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease });
  const contactEase = interpolate(frame, [24, 38], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.deepNavy }}>
      <AbsoluteFill style={{ opacity: 0.42 }}>
        <OffthreadVideo
          src={staticFile('media/scene8.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(circle at 50% 35%, rgba(48,176,255,0.2) 0%, rgba(15,23,42,0.88) 55%, rgba(0,0,0,0.96) 100%)',
        }}
      />
      <GoldParticles count={22} intensity={0.75} />

      <div
        style={{
          position: 'absolute',
          top: 230,
          left: 64,
          right: 64,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
        }}
      >
        {/* Original EDUNEER Logo framed cleanly on Deep Navy */}
        <div
          style={{
            opacity: logoEase,
            transform: `translateY(${(1 - logoEase) * 20}px) scale(${0.92 + logoEase * 0.08})`,
            background: '#FFFFFF',
            borderRadius: 32,
            padding: '28px 44px',
            border: `2.5px solid ${COLORS.skyBlue}`,
            boxShadow: '0 0 50px rgba(48, 176, 255, 0.42), 0 20px 50px rgba(0,0,0,0.6)',
            marginBottom: 44,
          }}
        >
          <Img
            src={staticFile('media/eduneer_logo.png')}
            style={{ width: 460, height: 'auto', display: 'block' }}
          />
        </div>

        {/* Headline + CTA Pill sequential ease-in */}
        <div>
          <div
            style={{
              opacity: headEase,
              transform: `translateY(${(1 - headEase) * 22}px)`,
              fontFamily: ENGLISH_FONT,
              fontSize: 52,
              fontWeight: 800,
              color: COLORS.white,
              lineHeight: 1.15,
              textShadow: '0 4px 24px rgba(0,0,0,0.75)',
            }}
          >
            START YOUR JOURNEY TODAY.
          </div>
          <div
            style={{
              opacity: pillEase,
              transform: `translateY(${(1 - pillEase) * 20}px)`,
              marginTop: 18,
              display: 'inline-block',
              fontFamily: ENGLISH_FONT,
              fontSize: 28,
              fontWeight: 800,
              letterSpacing: 2,
              color: COLORS.deepNavy,
              background: `linear-gradient(90deg, ${COLORS.warmGold}, ${COLORS.brightGold})`,
              borderRadius: 999,
              padding: '14px 36px',
              boxShadow: '0 0 32px rgba(255, 214, 40, 0.45)',
            }}
          >
            CONTACT EDUNEER MALAYSIA
          </div>
        </div>

        {/* Official Contact Card */}
        <div
          style={{
            marginTop: 42,
            width: '100%',
            opacity: contactEase,
            transform: `translateY(${(1 - contactEase) * 22}px)`,
            background: 'rgba(15, 23, 42, 0.86)',
            backdropFilter: 'blur(14px)',
            border: '1.5px solid rgba(48, 176, 255, 0.48)',
            borderRadius: 28,
            padding: '32px 34px',
            display: 'flex',
            flexDirection: 'column',
            gap: 22,
            boxShadow: '0 18px 46px rgba(0,0,0,0.55)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16 }}>
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: 14,
                background: 'rgba(48,176,255,0.16)',
                border: `1px solid ${COLORS.skyBlue}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Phone size={28} color={COLORS.skyBlue} />
            </div>
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontFamily: ENGLISH_FONT, fontSize: 18, fontWeight: 600, color: '#BFE6FF' }}>
                CALL / WHATSAPP
              </div>
              <div style={{ fontFamily: ENGLISH_FONT, fontSize: 36, fontWeight: 800, color: COLORS.brightGold }}>
                +880 1944-783789
              </div>
            </div>
          </div>

          <div style={{ height: 1, background: 'rgba(255,255,255,0.14)' }} />

          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'center', gap: 14 }}>
            <MapPin size={26} color={COLORS.skyBlue} style={{ marginTop: 4, flexShrink: 0 }} />
            <div
              style={{
                fontFamily: ENGLISH_FONT,
                fontSize: 22,
                fontWeight: 600,
                color: COLORS.white,
                lineHeight: 1.45,
                textAlign: 'left',
              }}
            >
              House 42/43, Treasure Island (Lift-03),
              <br />
              Siddheswari Circular Road, Dhaka-1217, Bangladesh.
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
