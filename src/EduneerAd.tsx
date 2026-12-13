import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile } from 'remotion';
import { CAPTIONS, COLORS, SCENES } from './theme';
import { ChromaticFlash, SceneTransition, TransitionKind } from './components/Transitions';
import { SubtitleBar } from './components/Overlays';
import {
  Scene01Dream,
  Scene02Opportunity,
  Scene03Scholarship,
  Scene04CreditTransfer,
  Scene05VisaJob,
  Scene06Family,
  Scene07BrandPromise,
  Scene08FinalCTA,
} from './components/Scenes';

const TRANSITION_PAIRS: Array<{ inType: TransitionKind; outType: TransitionKind }> = [
  { inType: 'none', outType: 'zoom-push' },              // Scene 01 -> Zoom Push
  { inType: 'split-horizontal', outType: 'whip-slide' }, // Scene 02 -> Split + Whip
  { inType: 'whip-slide', outType: 'fold-3d' },          // Scene 03 -> Whip + 3D Fold
  { inType: 'fold-3d', outType: 'stretch-x' },           // Scene 04 -> 3D Fold + Elastic Stretch
  { inType: 'stretch-x', outType: 'spin-zoom' },         // Scene 05 -> Stretch + Spin Zoom
  { inType: 'spin-zoom', outType: 'zoom-push' },         // Scene 06 -> Spin Zoom + Zoom Push
  { inType: 'mirror-grid', outType: 'cinematic-reveal' },// Scene 07 -> Mirror Grid + Reveal
  { inType: 'cinematic-reveal', outType: 'none' },       // Scene 08 -> Final CTA
];

export const EduneerAd: React.FC = () => {
  const sceneComponents = [
    Scene01Dream,
    Scene02Opportunity,
    Scene03Scholarship,
    Scene04CreditTransfer,
    Scene05VisaJob,
    Scene06Family,
    Scene07BrandPromise,
    Scene08FinalCTA,
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.black }}>
      {/* Voiceover & Background Music */}
      <Audio src={staticFile('voiceover.wav')} />
      <Audio src={staticFile('bgm.wav')} volume={0.16} />

      {/* Caption Text Pop SFX synced to each subtitle block */}
      {CAPTIONS.map((cap, idx) => (
        <Sequence key={`pop-${idx}`} from={cap.startFrame} durationInFrames={18}>
          <Audio src={staticFile('sfx/sfx_text_pop.wav')} volume={0.28} />
        </Sequence>
      ))}

      {/* Scene Transition SFX */}
      <Sequence from={0} durationInFrames={60}>
        <Audio src={staticFile('sfx/sfx_impact_open.wav')} volume={0.45} />
      </Sequence>
      <Sequence from={SCENES[1].startFrame} durationInFrames={45}>
        <Audio src={staticFile('sfx/sfx_ui_swoosh.wav')} volume={0.35} />
      </Sequence>
      <Sequence from={SCENES[2].startFrame} durationInFrames={45}>
        <Audio src={staticFile('sfx/sfx_sparkle.wav')} volume={0.35} />
      </Sequence>
      <Sequence from={SCENES[3].startFrame} durationInFrames={45}>
        <Audio src={staticFile('sfx/sfx_digital.wav')} volume={0.35} />
      </Sequence>
      <Sequence from={SCENES[4].startFrame} durationInFrames={45}>
        <Audio src={staticFile('sfx/sfx_whoosh.wav')} volume={0.35} />
      </Sequence>
      <Sequence from={SCENES[5].startFrame} durationInFrames={45}>
        <Audio src={staticFile('sfx/sfx_sparkle.wav')} volume={0.35} />
      </Sequence>
      <Sequence from={SCENES[6].startFrame} durationInFrames={60}>
        <Audio src={staticFile('sfx/sfx_brand_impact.wav')} volume={0.4} />
      </Sequence>
      <Sequence from={SCENES[7].startFrame} durationInFrames={60}>
        <Audio src={staticFile('sfx/sfx_bass_drop.wav')} volume={0.5} />
      </Sequence>

      {SCENES.map((scene, idx) => {
        const Comp = sceneComponents[idx];
        const isLast = idx === SCENES.length - 1;
        const overlap = isLast ? 0 : 8;
        const dur = scene.endFrame - scene.startFrame + overlap;
        const { inType, outType } = TRANSITION_PAIRS[idx];
        return (
          <Sequence key={scene.id} from={scene.startFrame} durationInFrames={dur}>
            <SceneTransition durationInFrames={dur} inType={inType} outType={outType}>
              <Comp />
            </SceneTransition>
          </Sequence>
        );
      })}

      {/* Synced Bengali Captions with Gold Keyword Highlights */}
      <SubtitleBar />

      {/* Chromatic RGB Split Flash on transition cuts */}
      {SCENES.slice(1).map((scene) => (
        <ChromaticFlash key={`fx-${scene.id}`} triggerFrame={scene.startFrame} />
      ))}
    </AbsoluteFill>
  );
};
