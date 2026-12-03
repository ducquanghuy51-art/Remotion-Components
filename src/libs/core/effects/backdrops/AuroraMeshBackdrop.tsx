import React from 'react';
import {random} from 'remotion';
import {toRgba} from '../../colorUtils';
import {useRenderCapabilities} from '../../RenderCapabilitiesContext';
import {useDeterministicSeed} from '../../SeedContext';
import {STAGE_Z_LAYERS} from '../../StageLayout';
import {useVideoTheme} from '../../ThemeContext';
import {
  resolveTimingFrames,
  useSafeFrame,
  useSafeVideoConfig,
} from '../../TimelineContext';
import {BaseEffectProps} from '../../timeline/useMotionProgress';

export interface AuroraMeshBackdropProps extends BaseEffectProps {
  palette?: string[];
  periodFrames?: number;
  periodSec?: number;
  speed?: number;
  baseOpacity?: number;
  zIndex?: number;
}

export const AuroraMeshBackdrop: React.FC<AuroraMeshBackdropProps> = ({
  palette,
  periodFrames,
  periodSec,
  speed = 1,
  baseOpacity,
  zIndex = STAGE_Z_LAYERS.backdrop,
  delayFrames,
  delaySec,
  intensity = 1,
  quality,
  staticBehavior,
  disabled = false,
  seed,
  style,
}) => {
  const theme = useVideoTheme();
  const capabilities = useRenderCapabilities();
  const resolvedSeed = useDeterministicSeed(seed, 'aurora-mesh');
  const frame = useSafeFrame();
  const {fps, isStatic, hasExplicitFrame} = useSafeVideoConfig();

  const resolvedQuality = quality ?? capabilities.quality;
  const resolvedStaticBehavior = staticBehavior ?? capabilities.staticBehavior;

  const resolvedDelay = resolveTimingFrames({
    frames: delayFrames,
    seconds: delaySec,
    fps,
    fallbackFrames: 0,
  });
  const resolvedPeriod = resolveTimingFrames({
    frames: periodFrames,
    seconds: periodSec,
    fps,
    fallbackFrames: 240,
  });

  if (disabled) {
    return null;
  }

  if (isStatic && !hasExplicitFrame && resolvedStaticBehavior === 'disabled') {
    return null;
  }

  const colors =
    palette && palette.length > 0
      ? palette
      : theme.effects?.auroraPalette ?? theme.colors.seriesPalette.slice(0, 3);

  const clampedIntensity = Math.max(0, Math.min(1, intensity));
  const defaultAlpha = theme.mode === 'dark' ? 0.28 : 0.17;
  const resolvedAlpha = (baseOpacity ?? defaultAlpha) * clampedIntensity;

  const freezeDrift =
    (isStatic && !hasExplicitFrame) || capabilities.reducedMotion;
  const effectiveFrame = freezeDrift
    ? resolvedPeriod * 0.25
    : Math.max(0, frame - resolvedDelay) * speed;
  const safePeriod = Math.max(1, resolvedPeriod);
  const theta = (effectiveFrame / safePeriod) * Math.PI * 2;

  const orbCount =
    resolvedQuality === 'fast' ? 2 : Math.min(4, Math.max(3, colors.length));
  const orbs = Array.from({length: orbCount}, (_, idx) => {
    const color = colors[idx % colors.length];
    const baseX = 20 + random(`${resolvedSeed}-bx-${idx}`) * 60;
    const baseY = 20 + random(`${resolvedSeed}-by-${idx}`) * 60;
    const ampX = 12 + random(`${resolvedSeed}-ax-${idx}`) * 16;
    const ampY = 10 + random(`${resolvedSeed}-ay-${idx}`) * 14;
    const phaseX = random(`${resolvedSeed}-px-${idx}`) * Math.PI * 2;
    const phaseY = random(`${resolvedSeed}-py-${idx}`) * Math.PI * 2;
    const freqX = idx % 2 === 0 ? 1 : 2;
    const freqY = idx % 2 === 0 ? 2 : 1;

    const cx = baseX + ampX * Math.sin(theta * freqX + phaseX);
    const cy = baseY + ampY * Math.cos(theta * freqY + phaseY);
    const sizePct = 66 + (idx % 3) * 10;

    return {
      key: `aurora-orb-${idx}`,
      cx,
      cy,
      sizePct,
      color,
    };
  });

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
        zIndex,
        ...style,
      }}
    >
      {orbs.map((orb) => (
        <div
          key={orb.key}
          style={{
            position: 'absolute',
            left: `${orb.cx.toFixed(2)}%`,
            top: `${orb.cy.toFixed(2)}%`,
            width: `${orb.sizePct}%`,
            height: `${orb.sizePct}%`,
            transform: 'translate3d(-50%, -50%, 0)',
            background: `radial-gradient(circle at 50% 50%, ${toRgba(orb.color, resolvedAlpha)} 0%, ${toRgba(orb.color, resolvedAlpha * 0.42)} 38%, rgba(0, 0, 0, 0) 72%)`,
            mixBlendMode:
              resolvedQuality === 'high' && theme.mode === 'dark'
                ? 'screen'
                : 'normal',
          }}
        />
      ))}
    </div>
  );
};
