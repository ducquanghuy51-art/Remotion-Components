import React from 'react';
import {useRenderCapabilities} from '../../RenderCapabilitiesContext';
import {useDeterministicSeed} from '../../SeedContext';
import {STAGE_Z_LAYERS} from '../../StageLayout';
import {useVideoTheme} from '../../ThemeContext';
import {useSafeFrame, useSafeVideoConfig} from '../../TimelineContext';
import {BaseEffectProps} from '../../timeline/useMotionProgress';
import {useSvgId} from '../../useSvgId';

export interface FilmGrainOverlayProps extends BaseEffectProps {
  opacity?: number;
  baseFrequency?: number;
  numOctaves?: number;
  animated?: boolean;
  holdFrames?: number;
  zIndex?: number;
}

const hashSeedNumber = (seed: string): number => {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) % 9973;
  }
  return Math.max(1, hash);
};

export const FilmGrainOverlay: React.FC<FilmGrainOverlayProps> = ({
  opacity,
  baseFrequency = 0.78,
  numOctaves = 2,
  animated = false,
  holdFrames = 4,
  zIndex = STAGE_Z_LAYERS.atmosphere,
  intensity = 1,
  quality,
  staticBehavior,
  disabled = false,
  seed,
  style,
}) => {
  const filterId = useSvgId('film-grain');
  const resolvedSeed = useDeterministicSeed(seed, 'film-grain');
  const theme = useVideoTheme();
  const capabilities = useRenderCapabilities();
  const frame = useSafeFrame();
  const {
    width: canvasWidth,
    height: canvasHeight,
    isStatic,
    hasExplicitFrame,
  } = useSafeVideoConfig();

  const resolvedQuality = quality ?? capabilities.quality;
  const resolvedStaticBehavior = staticBehavior ?? capabilities.staticBehavior;

  if (disabled || resolvedQuality === 'fast') {
    return null;
  }

  if (isStatic && !hasExplicitFrame && resolvedStaticBehavior === 'disabled') {
    return null;
  }

  const clampedIntensity = Math.max(0, Math.min(1, intensity));
  const resolvedOpacity =
    (opacity ?? theme.effects?.grainOpacity ?? 0.035) * clampedIntensity;

  if (resolvedOpacity <= 0.001) {
    return null;
  }

  const baseSeed = hashSeedNumber(resolvedSeed);
  const safeHold = Math.max(1, holdFrames);
  const shouldAnimateGrain =
    animated && !(isStatic && !hasExplicitFrame) && !capabilities.reducedMotion;
  const grainSeed = shouldAnimateGrain
    ? baseSeed + Math.floor(Math.max(0, frame) / safeHold)
    : baseSeed;

  const resolvedOctaves =
    resolvedQuality === 'high' ? Math.max(1, Math.min(3, numOctaves)) : 1;

  return (
    <svg
      width="100%"
      height="100%"
      viewBox={`0 0 ${canvasWidth} ${canvasHeight}`}
      preserveAspectRatio="none"
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex,
        opacity: resolvedOpacity,
        ...style,
      }}
    >
      <defs>
        <filter id={filterId} x="0%" y="0%" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency={baseFrequency}
            numOctaves={resolvedOctaves}
            seed={grainSeed}
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
      </defs>
      <rect
        x={0}
        y={0}
        width={canvasWidth}
        height={canvasHeight}
        fill={theme.colors.surface}
        filter={`url(#${filterId})`}
      />
    </svg>
  );
};
