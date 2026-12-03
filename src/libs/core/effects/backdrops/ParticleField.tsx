import React from 'react';
import {random} from 'remotion';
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

export type ParticlePreset = 'dust' | 'sparks' | 'confetti' | 'electrons';

export interface ParticleFieldProps extends BaseEffectProps {
  preset?: ParticlePreset;
  count?: number;
  colors?: string[];
  minSize?: number;
  maxSize?: number;
  speed?: number;
  origin?: {x: number; y: number};
  zIndex?: number;
}

const wrapModulo = (v: number, max: number): number => {
  if (max <= 0) {
    return 0;
  }
  return ((v % max) + max) % max;
};

export const ParticleField: React.FC<ParticleFieldProps> = ({
  preset = 'dust',
  count = 36,
  colors,
  minSize = 3,
  maxSize = 9,
  speed = 1,
  origin = {x: 50, y: 50},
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
  const resolvedSeed = useDeterministicSeed(seed, 'particle-field');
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

  if (disabled) {
    return null;
  }

  if (isStatic && !hasExplicitFrame && resolvedStaticBehavior === 'disabled') {
    return null;
  }

  const palette =
    colors && colors.length > 0
      ? colors
      : [
          ...(theme.effects?.auroraPalette ??
            theme.colors.seriesPalette.slice(0, 3)),
          theme.colors.warning,
        ];

  const maxCap =
    resolvedQuality === 'fast' ? 16 : resolvedQuality === 'balanced' ? 48 : 96;
  const resolvedCount = Math.max(0, Math.min(maxCap, Math.round(count)));
  const clampedIntensity = Math.max(0, Math.min(1, intensity));

  const freezeParticles =
    (isStatic && !hasExplicitFrame) || capabilities.reducedMotion;
  const effectiveFrame = freezeParticles
    ? 45
    : Math.max(0, frame - resolvedDelay);
  const t = (effectiveFrame / Math.max(1, fps)) * speed;

  const originPxX = (origin.x / 100) * canvasWidth;
  const originPxY = (origin.y / 100) * canvasHeight;

  const particles = Array.from({length: resolvedCount}, (_, idx) => {
    const r0 = random(`${resolvedSeed}-x-${idx}`);
    const r1 = random(`${resolvedSeed}-y-${idx}`);
    const r2 = random(`${resolvedSeed}-vx-${idx}`);
    const r3 = random(`${resolvedSeed}-vy-${idx}`);
    const r4 = random(`${resolvedSeed}-sz-${idx}`);
    const r5 = random(`${resolvedSeed}-ph-${idx}`);
    const r6 = random(`${resolvedSeed}-op-${idx}`);

    const size = minSize + (maxSize - minSize) * r4;
    const color = palette[idx % palette.length];
    const phase = r5 * Math.PI * 2;
    const baseOpacity = (0.35 + 0.55 * r6) * clampedIntensity;

    let px = r0 * canvasWidth;
    let py = r1 * canvasHeight;
    let rotationDeg = 0;
    let scaleY = 1;
    let opacity = baseOpacity;

    if (preset === 'dust') {
      const vx = (r2 - 0.5) * 28;
      const vy = -10 - r3 * 22;
      px = wrapModulo(
        px + vx * t + Math.sin(t * 1.1 + phase) * 26,
        canvasWidth
      );
      py = wrapModulo(
        py + vy * t + Math.cos(t * 0.8 + phase) * 18,
        canvasHeight
      );
      opacity *= 0.6 + 0.4 * Math.sin(t * 1.4 + phase);
    } else if (preset === 'sparks') {
      const vx = (r2 - 0.5) * 45;
      const vy = -75 - r3 * 130;
      px = wrapModulo(
        px + vx * t + Math.sin(t * 3.2 + phase) * 18,
        canvasWidth
      );
      py = wrapModulo(py + vy * t, canvasHeight);
      opacity *= 0.45 + 0.55 * Math.abs(Math.sin(t * 4 + phase));
    } else if (preset === 'confetti') {
      const cycleSec = 4.2;
      const localSec = wrapModulo(t + r5 * cycleSec, cycleSec);
      const angle = (r2 - 0.5) * Math.PI * 1.4 - Math.PI / 2;
      const launchSpeed = 240 + r3 * 360;
      const vx = Math.cos(angle) * launchSpeed;
      const vy = Math.sin(angle) * launchSpeed;
      const gravity = 280;

      px = wrapModulo(
        originPxX + vx * localSec + Math.sin(localSec * 4 + phase) * 22,
        canvasWidth
      );
      py = originPxY + vy * localSec + 0.5 * gravity * localSec * localSec;
      rotationDeg = (r2 * 360 + localSec * (120 + r3 * 180)) % 360;
      scaleY = Math.cos(localSec * 6 + phase);
      opacity *=
        localSec > cycleSec - 0.6
          ? Math.max(0, (cycleSec - localSec) / 0.6)
          : 1;
    } else {
      // electrons: smooth orbital motion around origin
      const minDim = Math.min(canvasWidth, canvasHeight);
      const orbitRx = minDim * (0.14 + r0 * 0.34);
      const orbitRy = minDim * (0.09 + r1 * 0.24);
      const omega = (0.7 + r2 * 1.1) * (idx % 2 === 0 ? 1 : -1);
      const tilt = (r3 - 0.5) * 0.7;
      const lx = orbitRx * Math.cos(omega * t + phase);
      const ly = orbitRy * Math.sin(omega * t + phase);
      px = originPxX + lx * Math.cos(tilt) - ly * Math.sin(tilt);
      py = originPxY + lx * Math.sin(tilt) + ly * Math.cos(tilt);
      opacity *= 0.55 + 0.45 * Math.sin(t * 2.5 + phase);
    }

    return {
      key: `p-${idx}`,
      px,
      py,
      size,
      color,
      rotationDeg,
      scaleY,
      opacity,
    };
  });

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
      {particles.map((p) => {
        if (p.opacity <= 0.01 || p.py < -40 || p.py > canvasHeight + 40) {
          return null;
        }
        if (preset === 'confetti') {
          const w = p.size * 1.6;
          const h = p.size * 0.9;
          return (
            <rect
              key={p.key}
              x={-w / 2}
              y={-h / 2}
              width={w}
              height={h}
              rx={1.5}
              fill={p.color}
              fillOpacity={p.opacity}
              transform={`translate(${p.px.toFixed(1)}, ${p.py.toFixed(1)}) rotate(${p.rotationDeg.toFixed(1)}) scale(1, ${p.scaleY.toFixed(3)})`}
            />
          );
        }
        return (
          <circle
            key={p.key}
            cx={p.px}
            cy={p.py}
            r={p.size}
            fill={p.color}
            fillOpacity={p.opacity}
          />
        );
      })}
    </svg>
  );
};
