import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {KineticSubtitle} from "./components/KineticSubtitle";
import {PopupMediaCard} from "./components/PopupMediaCard";
import {RouteMapScene} from "./components/RouteMapScene";
import {FinalCtaScene} from "./components/FinalCtaScene";
import {theme} from "./theme";

const FullscreenVideoScene: React.FC<{
  videoSrc: string;
  children?: React.ReactNode;
}> = ({videoSrc, children}) => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, 150], [1, 1.07], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{backgroundColor: "#000000", overflow: "hidden"}}>
      <OffthreadVideo
        src={staticFile(videoSrc)}
        muted
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(${zoom})`,
        }}
      />
      {/* Bottom gradient for crisp subtitle legibility */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(15,23,42,0.18) 0%, rgba(15,23,42,0.05) 45%, rgba(15,23,42,0.88) 100%)",
        }}
      />
      {children}
    </AbsoluteFill>
  );
};

const HudCrosshairOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const reveal = spring({frame, fps, config: {damping: 16, stiffness: 120}});
  const opacity = interpolate(reveal, [0, 1], [0, 0.85]);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        opacity,
        pointerEvents: "none",
      }}
    >
      {/* Subtle dashed HUD crosshair like reference */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          bottom: 390,
          width: 420,
          height: 2,
          borderTop: "2px dashed rgba(255,255,255,0.65)",
          transform: "translateX(-50%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: "50%",
          bottom: 290,
          height: 200,
          width: 2,
          borderLeft: "2px dashed rgba(255,255,255,0.65)",
          transform: "translateX(-50%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: "50%",
          bottom: 376,
          width: 28,
          height: 28,
          borderRadius: "50%",
          border: "3px solid #FFFFFF",
          backgroundColor: "rgba(48, 176, 255, 0.6)",
          transform: "translateX(-50%)",
        }}
      />
    </div>
  );
};

export const Main: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: theme.colors.background,
        overflow: "hidden",
        fontFamily: "'Hind Siliguri', 'Noto Sans Bengali', sans-serif",
      }}
    >
      {/* --- AUDIO & BGM TRACKS --- */}
      <Audio src={staticFile("voiceover.wav")} />
      <Audio src={staticFile("bgm.wav")} volume={0.18} />

      {/* --- SCENE 1: THE DREAM (0.0s - 2.6s / Frames 0 - 78) --- */}
      <Sequence durationInFrames={78}>
        <Audio src={staticFile("sfx/sfx_impact_open.wav")} volume={0.45} />
        <FullscreenVideoScene videoSrc="videos/kl_skyline.mp4">
          <HudCrosshairOverlay />
          <KineticSubtitle
            bottom={210}
            staggerFrames={6}
            words={[
              {text: "মালয়েশিয়ায়", color: "#FFD628", fontSize: 72, breakAfter: true},
              {text: "উচ্চশিক্ষার", color: "#FFFFFF", fontSize: 64},
              {text: "স্বপ্ন দেখছেন?", color: "#30B0FF", fontSize: 64},
            ]}
          />
        </FullscreenVideoScene>
      </Sequence>

      {/* --- SCENE 2: UNIVERSITY & CHOICE (2.6s - 6.7s / Frames 78 - 200) --- */}
      <Sequence from={78} durationInFrames={122}>
        <Audio src={staticFile("sfx/sfx_whoosh.wav")} volume={0.35} />
        <PopupMediaCard
          mediaSrc="videos/campus.mp4"
          mediaType="video"
          badge="YOUR BUDGET & CHOICE"
          badgeColor="#0284C7"
          lines={[
            {text: "আপনার সামর্থ্য ও পছন্দ অনুযায়ী", color: "#0F172A", fontSize: 52},
            {text: "বেছে নিন মালয়েশিয়ার বিশ্ববিদ্যালয়", color: "#0284C7", fontSize: 56},
          ]}
        />
      </Sequence>

      {/* --- SCENE 3: SCHOLARSHIP (6.7s - 8.8s / Frames 200 - 264) --- */}
      <Sequence from={200} durationInFrames={64}>
        <Audio src={staticFile("sfx/sfx_sparkle.wav")} volume={0.4} />
        <FullscreenVideoScene videoSrc="videos/scholarship.mp4">
          <div
            style={{
              position: "absolute",
              top: 130,
              left: "50%",
              transform: "translateX(-50%)",
              backgroundColor: "#FFD628",
              color: "#0F172A",
              fontSize: 28,
              fontWeight: 900,
              padding: "12px 34px",
              borderRadius: 999,
              letterSpacing: 2,
              boxShadow: "0 12px 30px rgba(255, 214, 40, 0.45)",
            }}
          >
            ★ SCHOLARSHIP AVAILABLE ★
          </div>
          <KineticSubtitle
            bottom={210}
            staggerFrames={5}
            words={[
              {text: "রয়েছে", color: "#FFFFFF", fontSize: 58},
              {text: "স্কলারশিপ,", color: "#FFD628", fontSize: 68, breakAfter: true},
              {text: "কম খরচে", color: "#30B0FF", fontSize: 64},
              {text: "পড়াশোনা এবং", color: "#FFFFFF", fontSize: 58},
            ]}
          />
        </FullscreenVideoScene>
      </Sequence>

      {/* --- SCENE 4: CREDIT TRANSFER (8.8s - 10.7s / Frames 264 - 320) --- */}
      <Sequence from={264} durationInFrames={56}>
        <Audio src={staticFile("sfx/sfx_digital.wav")} volume={0.35} />
        <PopupMediaCard
          mediaSrc="videos/credit_transfer.mp4"
          mediaType="video"
          badge="CREDIT TRANSFER"
          badgeColor="#0F172A"
          lines={[
            {text: "ক্রেডিট ট্রান্সফারের", color: "#0284C7", fontSize: 60},
            {text: "সুযোগ", color: "#DC2626", fontSize: 66},
          ]}
        />
      </Sequence>

      {/* --- SCENE 5: VISA & JOB SUPPORT (10.7s - 14.9s / Frames 320 - 448) --- */}
      <Sequence from={320} durationInFrames={128}>
        <Audio src={staticFile("sfx/sfx_whoosh.wav")} volume={0.35} />
        <FullscreenVideoScene videoSrc="videos/visa_support.mp4">
          <KineticSubtitle
            bottom={200}
            staggerFrames={6}
            words={[
              {text: "ভিসা প্রসেসিং", color: "#FFD628", fontSize: 64},
              {text: "থেকে", color: "#FFFFFF", fontSize: 58},
              {text: "Job Support", color: "#30B0FF", fontSize: 66, breakAfter: true},
              {text: "প্রয়োজনীয় গাইডলাইনে পাশে", color: "#FFFFFF", fontSize: 52},
              {text: "EDUNEER", color: "#FFD628", fontSize: 62},
            ]}
          />
        </FullscreenVideoScene>
      </Sequence>

      {/* --- SCENE 6: ROUTE MAP & FAMILY SUPPORT (14.9s - 18.9s / Frames 448 - 568) --- */}
      <Sequence from={448} durationInFrames={120}>
        <Audio src={staticFile("sfx/sfx_sparkle.wav")} volume={0.35} />
        <RouteMapScene />
      </Sequence>

      {/* --- SCENE 7: BRAND TRUST & CONSULTANCY (18.9s - 24.1s / Frames 568 - 724) --- */}
      <Sequence from={568} durationInFrames={156}>
        <Audio src={staticFile("sfx/sfx_brand_impact.wav")} volume={0.4} />
        <AbsoluteFill style={{backgroundColor: "#0F172A"}}>
          <Img
            src={staticFile("images/consultancy.jpg")}
            style={{width: "100%", height: "100%", objectFit: "cover"}}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(15,23,42,0.25) 0%, rgba(15,23,42,0.1) 45%, rgba(15,23,42,0.9) 100%)",
            }}
          />
          {/* Location Pill like Eduneer.mp4 */}
          <div
            style={{
              position: "absolute",
              top: 110,
              right: 50,
              backgroundColor: "rgba(15, 23, 42, 0.85)",
              border: "2px solid #30B0FF",
              color: "#FFFFFF",
              fontSize: 28,
              fontWeight: 700,
              padding: "10px 26px",
              borderRadius: 999,
            }}
          >
            📍 Bangladesh &amp; Malaysia
          </div>

          <KineticSubtitle
            bottom={190}
            staggerFrames={6}
            words={[
              {text: "আপনার স্বপ্ন, বাজেট ও যোগ্যতা অনুযায়ী", color: "#FFFFFF", fontSize: 50, breakAfter: true},
              {text: "সঠিক সিদ্ধান্ত নিতে পাশে", color: "#30B0FF", fontSize: 56, breakAfter: true},
              {text: "EDUNEER Malaysia", color: "#FFD628", fontSize: 66},
            ]}
          />
        </AbsoluteFill>
      </Sequence>

      {/* --- SCENE 8: FINAL CTA + LOGO REVEAL (24.1s - 29.2s / Frames 724 - 876) --- */}
      <Sequence from={724} durationInFrames={152}>
        <Audio src={staticFile("sfx/sfx_bass_drop.wav")} volume={0.5} />
        <FinalCtaScene />
      </Sequence>
    </AbsoluteFill>
  );
};
