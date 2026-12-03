import React from 'react';
import {spring} from 'remotion';
import {useRenderCapabilities} from '../RenderCapabilitiesContext';
import {useVideoTheme} from '../ThemeContext';
import {
  resolveTimingFrames,
  useSafeFrame,
  useSafeVideoConfig,
} from '../TimelineContext';
import type {MotionTimingProps} from '../tokens';

export type EasingPreset =
  | 'linear'
  | 'easeInOut'
  | 'easeOutCubic'
  | 'easeOutExpo'
  | 'spring';

export type EffectQuality = 'fast' | 'balanced' | 'high';

export type StaticBehavior = 'final' | 'rest' | 'disabled';

export interface BaseEffectProps extends MotionTimingProps {
  /** Effect strength multiplier in [0, 1]. */
  intensity?: number;
  /** Rasterization cost tier; 'fast' simplifies heavy SVG blurs/filters. */
  quality?: EffectQuality;
  /** Fallback behavior when rendered outside Remotion without an explicit StaticFrameProvider frame. */
  staticBehavior?: StaticBehavior;
  /** Disables the effect completely while preserving children. */
  disabled?: boolean;
  /** Deterministic seed for organic variations or noise. */
  seed?: string;
  style?: React.CSSProperties;
}

const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));

export const EASING_PRESETS: Record<
  Exclude<EasingPreset, 'spring'>,
  (t: number) => number
> = {
  linear: (t) => clamp01(t),
  easeInOut: (t) => {
    const x = clamp01(t);
    return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  },
  easeOutCubic: (t) => {
    const x = clamp01(t);
    return 1 - Math.pow(1 - x, 3);
  },
  easeOutExpo: (t) => {
    const x = clamp01(t);
    return x >= 1 ? 1 : 1 - Math.pow(2, -10 * x);
  },
};

export const applyEasing = (
  t: number,
  easing: Exclude<EasingPreset, 'spring'> = 'easeOutCubic'
): number => EASING_PRESETS[easing](t);

export interface UseMotionProgressOptions extends MotionTimingProps {
  easing?: EasingPreset;
  damping?: number;
  stiffness?: number;
  mass?: number;
  overshootClamping?: boolean;
  staticBehavior?: StaticBehavior;
  reducedMotion?: boolean;
  disabled?: boolean;
}

export interface MotionProgressResult {
  progress: number;
  rawProgress: number;
  frame: number;
  localFrame: number;
  fps: number;
  delayFrames: number;
  durationFrames: number;
  isActive: boolean;
  isSettled: boolean;
  isStatic: boolean;
  hasExplicitFrame: boolean;
}

export function useMotionProgress(
  options: UseMotionProgressOptions = {}
): MotionProgressResult {
  const {
    delayFrames: rawDelayFrames,
    delaySec,
    durationFrames: rawDurationFrames,
    durationSec,
    easing = 'easeOutCubic',
    damping,
    stiffness,
    mass = 1,
    overshootClamping = false,
    staticBehavior: explicitStaticBehavior,
    reducedMotion: explicitReducedMotion,
    disabled = false,
  } = options;

  const theme = useVideoTheme();
  const capabilities = useRenderCapabilities();
  const frame = useSafeFrame();
  const {fps, isStatic, hasExplicitFrame} = useSafeVideoConfig();

  const staticBehavior = explicitStaticBehavior ?? capabilities.staticBehavior;
  const reducedMotion = explicitReducedMotion ?? capabilities.reducedMotion;

  const delayFrames = resolveTimingFrames({
    frames: rawDelayFrames,
    seconds: delaySec,
    fps,
    fallbackFrames: 0,
  });
  const durationFrames = resolveTimingFrames({
    frames: rawDurationFrames,
    seconds: durationSec,
    fps,
    fallbackFrames: 24,
  });

  const localFrame = frame - delayFrames;

  if (disabled) {
    return {
      progress: 1,
      rawProgress: 1,
      frame,
      localFrame,
      fps,
      delayFrames,
      durationFrames,
      isActive: true,
      isSettled: true,
      isStatic,
      hasExplicitFrame,
    };
  }

  // Outside Remotion without explicit frame pinning: obey staticBehavior contract
  if (isStatic && !hasExplicitFrame) {
    const settled = staticBehavior === 'final';
    return {
      progress: settled ? 1 : 0,
      rawProgress: settled ? 1 : 0,
      frame,
      localFrame,
      fps,
      delayFrames,
      durationFrames,
      isActive: settled,
      isSettled: settled,
      isStatic,
      hasExplicitFrame,
    };
  }

  if (localFrame < 0) {
    return {
      progress: 0,
      rawProgress: 0,
      frame,
      localFrame,
      fps,
      delayFrames,
      durationFrames,
      isActive: false,
      isSettled: false,
      isStatic,
      hasExplicitFrame,
    };
  }

  if (reducedMotion) {
    return {
      progress: 1,
      rawProgress: 1,
      frame,
      localFrame,
      fps,
      delayFrames,
      durationFrames,
      isActive: true,
      isSettled: true,
      isStatic,
      hasExplicitFrame,
    };
  }

  const rawProgress =
    durationFrames > 0 ? clamp01(localFrame / durationFrames) : 1;

  let progress: number;
  if (easing === 'spring') {
    progress = spring({
      frame: localFrame,
      fps,
      config: {
        damping: damping ?? theme.motion.defaultDamping,
        stiffness: stiffness ?? theme.motion.defaultStiffness,
        mass,
        overshootClamping,
      },
    });
  } else {
    progress = applyEasing(rawProgress, easing);
  }

  return {
    progress,
    rawProgress,
    frame,
    localFrame,
    fps,
    delayFrames,
    durationFrames,
    isActive: true,
    isSettled: rawProgress >= 1,
    isStatic,
    hasExplicitFrame,
  };
}
