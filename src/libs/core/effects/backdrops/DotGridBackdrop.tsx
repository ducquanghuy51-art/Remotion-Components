import React from 'react';
import {useRenderCapabilities} from '../../RenderCapabilitiesContext';
import {STAGE_Z_LAYERS} from '../../StageLayout';
import {useVideoTheme} from '../../ThemeContext';
import {
  resolveTimingFrames,
  useSafeFrame,
  useSafeVideoConfig,
} from '../../TimelineContext';
import {BaseEffectProps} from '../../timeline/useMotionProgress';
import {useSvgId} from '../../useSvgId';

export type DotGridVariant = 'pattern' | 'ripple' | 'radar';
export type DotGridShape = 'dot' | 'cross';

export interface DotGridBackdropProps extends BaseEffectProps {
  variant?: DotGridVariant;
  shape?: DotGridShape;
  spacing?: number;
  dotRadius?: number;
  color?: string;
  accentColor?: string;
  origin?: {x: number; y: number};
  unit?: 'percent' | 'px';
  periodFrames?: number;
  periodSec?: number;
  bandWidth?: number;
  zIndex?: number;
}

export const DotGridBackdrop: React.FC<DotGridBackdropProps> = ({
  variant = 'pattern',
  shape = 'dot',
  spacing = 64,
  dotRadius = 2,
  color,
  accentColor,
  origin = {x: 50, y: 50},
  unit = 'percent',
  periodFrames,
  periodSec,
  bandWidth = 170,
  zIndex = STAGE_Z_LAYERS.backdrop,
  delayFrames,
  delaySec,
  intensity = 1,
  quality,
  staticBehavior,
  disabled = false,
  style,
}) => {
  const patternId = useSvgId('dot-grid-pattern');
  const theme = useVideoTheme();
  const capabilities = useRenderCapabilities();
  const frame = useSafeFrame();
  const {
    width: canvasWidth,
    height: canvasHeight,
    fps,
    isStatic,
    hasExplicitFrame,
  } = useSafeVideoConfig();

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
    fallbackFrames: 120,
  });

  if (disabled) {
    return null;
  }

  if (isStatic && !hasExplicitFrame && resolvedStaticBehavior === 'disabled') {
    return null;
  }

  const resolvedBaseColor =
    color ??
    (theme.mode === 'dark'
      ? 'rgba(148, 163, 184, 0.24)'
      : 'rgba(15, 23, 42, 0.14)');
  const resolvedAccent = accentColor ?? theme.colors.accent;
  const clampedIntensity = Math.max(0, Math.min(1, intensity));
  const safeSpacing = Math.max(24, spacing);

  const effectiveVariant: DotGridVariant =
    resolvedQuality === 'fast' || capabilities.reducedMotion
      ? 'pattern'
      : variant;

  if (effectiveVariant === 'pattern') {
    const half = safeSpacing / 2;
    const crossArm = dotRadius * 2.2;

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
          opacity: clampedIntensity,
          ...style,
        }}
      >
        <defs>
          <pattern
            id={patternId}
            width={safeSpacing}
            height={safeSpacing}
            patternUnits="userSpaceOnUse"
          >
            {shape === 'dot' ? (
              <circle
                cx={half}
                cy={half}
                r={dotRadius}
                fill={resolvedBaseColor}
              />
            ) : (
              <g
                stroke={resolvedBaseColor}
                strokeWidth={Math.max(1, dotRadius * 0.75)}
              >
                <line
                  x1={half - crossArm}
                  y1={half}
                  x2={half + crossArm}
                  y2={half}
                />
                <line
                  x1={half}
                  y1={half - crossArm}
                  x2={half}
                  y2={half + crossArm}
                />
              </g>
            )}
          </pattern>
        </defs>
        <rect
          x={0}
          y={0}
          width={canvasWidth}
          height={canvasHeight}
          fill={`url(#${patternId})`}
        />
      </svg>
    );
  }

  const originX =
    unit === 'percent' ? (origin.x / 100) * canvasWidth : origin.x;
  const originY =
    unit === 'percent' ? (origin.y / 100) * canvasHeight : origin.y;
  const safePeriod = Math.max(1, resolvedPeriod);
  const localFrame =
    isStatic && !hasExplicitFrame
      ? safePeriod * 0.42
      : Math.max(0, frame - resolvedDelay);
  const phase = (localFrame % safePeriod) / safePeriod;

  const maxDist = Math.hypot(
    Math.max(originX, canvasWidth - originX),
    Math.max(originY, canvasHeight - originY)
  );
  const waveRadius = phase * (maxDist + bandWidth);
  const radarX = phase * (canvasWidth + bandWidth * 2) - bandWidth;

  const cols = Math.floor(canvasWidth / safeSpacing);
  const rows = Math.floor(canvasHeight / safeSpacing);
  const xOffset = (canvasWidth - (cols - 1) * safeSpacing) / 2;
  const yOffset = (canvasHeight - (rows - 1) * safeSpacing) / 2;

  const nodes: React.ReactNode[] = [];
  for (let r = 0; r < rows; r++) {
    const py = yOffset + r * safeSpacing;
    for (let c = 0; c < cols; c++) {
      const px = xOffset + c * safeSpacing;
      const dist =
        effectiveVariant === 'ripple'
          ? Math.abs(Math.hypot(px - originX, py - originY) - waveRadius)
          : Math.abs(px - radarX);

      const boost = Math.max(0, 1 - dist / Math.max(1, bandWidth));
      const smoothBoost = boost * boost * (3 - 2 * boost);
      const radius = dotRadius * (1 + smoothBoost * 1.15);
      const isHighlighted = smoothBoost > 0.15;

      if (shape === 'dot') {
        nodes.push(
          <circle
            key={`d-${r}-${c}`}
            cx={px}
            cy={py}
            r={radius}
            fill={isHighlighted ? resolvedAccent : resolvedBaseColor}
            fillOpacity={
              isHighlighted
                ? (0.28 + smoothBoost * 0.65) * clampedIntensity
                : clampedIntensity
            }
          />
        );
      } else {
        const arm = radius * 2.1;
        nodes.push(
          <path
            key={`c-${r}-${c}`}
            d={`M ${px - arm} ${py} H ${px + arm} M ${px} ${py - arm} V ${py + arm}`}
            stroke={isHighlighted ? resolvedAccent : resolvedBaseColor}
            strokeWidth={Math.max(1, dotRadius * (0.75 + smoothBoost * 0.6))}
            strokeOpacity={
              isHighlighted
                ? (0.3 + smoothBoost * 0.65) * clampedIntensity
                : clampedIntensity
            }
          />
        );
      }
    }
  }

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
        ...style,
      }}
    >
      {nodes}
    </svg>
  );
};
