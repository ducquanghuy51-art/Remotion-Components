import React from 'react';
import {useRenderCapabilities} from '../../RenderCapabilitiesContext';
import {useVideoTheme} from '../../ThemeContext';
import {
  resolveTimingFrames,
  useSafeFrame,
  useSafeVideoConfig,
} from '../../TimelineContext';
import {applyEasing, BaseEffectProps} from '../../timeline/useMotionProgress';

export type PulseWaveMode = 'loop' | 'impulse';

export interface SvgPulseWaveProps extends BaseEffectProps {
  cx: number;
  cy: number;
  rings?: number;
  minRadius?: number;
  maxRadius?: number;
  color?: string;
  strokeWidth?: number;
  fillCenterDot?: boolean;
  centerDotRadius?: number;
  mode?: PulseWaveMode;
  periodFrames?: number;
  periodSec?: number;
}

export interface PulseWaveProps extends Omit<SvgPulseWaveProps, 'cx' | 'cy'> {
  children?: React.ReactNode;
  cx?: number | string;
  cy?: number | string;
  size?: number;
}

const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));

export const SvgPulseWave: React.FC<SvgPulseWaveProps> = ({
  cx,
  cy,
  rings = 3,
  minRadius = 8,
  maxRadius = 64,
  color,
  strokeWidth = 3,
  fillCenterDot = true,
  centerDotRadius = 5,
  mode = 'loop',
  delayFrames,
  delaySec,
  periodFrames,
  periodSec,
  durationFrames,
  durationSec,
  intensity = 1,
  quality,
  staticBehavior,
  disabled = false,
  style,
}) => {
  const theme = useVideoTheme();
  const capabilities = useRenderCapabilities();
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
    fallbackFrames: 60,
  });
  const resolvedDuration = resolveTimingFrames({
    frames: durationFrames,
    seconds: durationSec,
    fps,
    fallbackFrames: 45,
  });

  if (disabled) {
    return null;
  }

  const resolvedColor = color ?? theme.colors.accent;
  const clampedIntensity = clamp01(intensity);
  const maxRings = resolvedQuality === 'fast' ? 2 : 5;
  const ringCount = Math.max(1, Math.min(maxRings, Math.round(rings)));
  const localFrame = frame - resolvedDelay;

  if (isStatic && !hasExplicitFrame) {
    if (resolvedStaticBehavior !== 'final') {
      return null;
    }
  } else if (localFrame < 0) {
    return null;
  }

  const ringIndices = Array.from({length: ringCount}, (_, i) => i);
  const safePeriod = Math.max(1, resolvedPeriod);
  const safeDuration = Math.max(1, resolvedDuration);
  const freezeOscillation =
    (isStatic && !hasExplicitFrame) || capabilities.reducedMotion;

  return (
    <g pointerEvents="none" style={style}>
      {ringIndices.map((idx) => {
        let u = 0;
        if (freezeOscillation) {
          u = (0.22 + idx / ringCount) % 1;
        } else if (mode === 'loop') {
          u = (localFrame / safePeriod + idx / ringCount) % 1;
        } else {
          const stagger = idx * 0.18;
          const totalRatio = localFrame / safeDuration;
          u = clamp01((totalRatio - stagger) / Math.max(0.25, 1 - stagger));
          if (totalRatio < stagger || u >= 1) {
            return null;
          }
        }

        const eased = applyEasing(u, 'easeOutCubic');
        const radius = minRadius + (maxRadius - minRadius) * eased;
        const opacity = Math.pow(1 - u, 1.8) * 0.85 * clampedIntensity;
        const width = Math.max(0.75, strokeWidth * (1 - 0.7 * u));

        if (opacity <= 0.005) {
          return null;
        }

        return (
          <circle
            key={`pulse-ring-${idx}`}
            cx={cx}
            cy={cy}
            r={radius}
            fill="none"
            stroke={resolvedColor}
            strokeWidth={width}
            strokeOpacity={opacity}
          />
        );
      })}

      {fillCenterDot && (
        <circle
          cx={cx}
          cy={cy}
          r={centerDotRadius}
          fill={resolvedColor}
          fillOpacity={0.95 * clampedIntensity}
        />
      )}
    </g>
  );
};

export const PulseWave: React.FC<PulseWaveProps> = ({
  children,
  cx = '50%',
  cy = '50%',
  size,
  maxRadius = 64,
  style,
  ...svgProps
}) => {
  const boxSize = size ?? maxRadius * 2 + 16;

  if (children) {
    return (
      <div
        style={{
          position: 'relative',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          ...style,
        }}
      >
        <svg
          width={boxSize}
          height={boxSize}
          viewBox={`0 0 ${boxSize} ${boxSize}`}
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: cx,
            top: cy,
            transform: 'translate(-50%, -50%)',
            overflow: 'visible',
            pointerEvents: 'none',
            zIndex: 0,
          }}
        >
          <SvgPulseWave
            cx={boxSize / 2}
            cy={boxSize / 2}
            maxRadius={maxRadius}
            {...svgProps}
          />
        </svg>
        <div style={{position: 'relative', zIndex: 1}}>{children}</div>
      </div>
    );
  }

  return (
    <svg
      width={boxSize}
      height={boxSize}
      viewBox={`0 0 ${boxSize} ${boxSize}`}
      aria-hidden="true"
      style={{
        overflow: 'visible',
        pointerEvents: 'none',
        ...style,
      }}
    >
      <SvgPulseWave
        cx={boxSize / 2}
        cy={boxSize / 2}
        maxRadius={maxRadius}
        {...svgProps}
      />
    </svg>
  );
};
