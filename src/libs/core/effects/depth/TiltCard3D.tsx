import React from 'react';
import {useRenderCapabilities} from '../../RenderCapabilitiesContext';
import {useVideoTheme} from '../../ThemeContext';
import {
  resolveTimingFrames,
  useSafeFrame,
  useSafeVideoConfig,
} from '../../TimelineContext';
import {
  BaseEffectProps,
  EasingPreset,
  useMotionProgress,
} from '../../timeline/useMotionProgress';

export type TiltCardMode = 'float' | 'entrance';

export interface TiltCard3DProps extends BaseEffectProps {
  children: React.ReactNode;
  mode?: TiltCardMode;
  perspective?: number;
  maxRotateX?: number;
  maxRotateY?: number;
  tiltX?: number;
  tiltY?: number;
  fromRotateX?: number;
  fromRotateY?: number;
  periodFrames?: number;
  periodSec?: number;
  easing?: EasingPreset;
  showSheen?: boolean;
  glass?: boolean;
  borderRadius?: number;
  padding?: number;
}

export const TiltCard3D: React.FC<TiltCard3DProps> = ({
  children,
  mode = 'float',
  perspective = 1200,
  maxRotateX = 5,
  maxRotateY = 7,
  tiltX = 0,
  tiltY = 0,
  fromRotateX = 14,
  fromRotateY = -16,
  periodFrames,
  periodSec,
  easing = 'spring',
  showSheen = true,
  glass = true,
  borderRadius = 20,
  padding = 0,
  delayFrames,
  delaySec,
  durationFrames = 28,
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
    fallbackFrames: 150,
  });

  const {progress} = useMotionProgress({
    delayFrames,
    delaySec,
    durationFrames: durationSec !== undefined ? undefined : durationFrames,
    durationSec,
    easing,
    staticBehavior: resolvedStaticBehavior,
    disabled,
  });

  if (disabled) {
    return (
      <div
        style={{
          borderRadius,
          padding,
          ...style,
        }}
      >
        {children}
      </div>
    );
  }

  const clampedIntensity = Math.max(0, Math.min(1, intensity));
  let rotX = tiltX;
  let rotY = tiltY;
  let cardOpacity = 1;

  if (capabilities.reducedMotion) {
    rotX = tiltX;
    rotY = tiltY;
    cardOpacity = frame - resolvedDelay >= 0 ? 1 : 0;
  } else if (mode === 'entrance') {
    rotX = fromRotateX + (tiltX - fromRotateX) * progress;
    rotY = fromRotateY + (tiltY - fromRotateY) * progress;
    cardOpacity = Math.max(0, Math.min(1, progress * 1.15));
  } else {
    const effectiveFrame =
      isStatic && !hasExplicitFrame
        ? resolvedPeriod * 0.2
        : Math.max(0, frame - resolvedDelay);
    const theta = (effectiveFrame / Math.max(1, resolvedPeriod)) * Math.PI * 2;
    rotX = tiltX + Math.sin(theta) * maxRotateX * clampedIntensity;
    rotY = tiltY + Math.cos(theta) * maxRotateY * clampedIntensity;
  }

  const sheenX = 50 - rotY * 3.2;
  const sheenY = 50 + rotX * 3.2;
  const sheenColor = theme.effects?.sheenColor ?? 'rgba(255, 255, 255, 0.22)';
  const glassBg = theme.effects?.glassBg ?? theme.colors.surface;
  const glassBorder = theme.effects?.glassBorder ?? theme.colors.border;
  const blurPx = theme.effects?.glassBlurPx ?? 14;

  const surfaceStyles: React.CSSProperties = glass
    ? {
        backgroundColor: glassBg,
        border: `1px solid ${glassBorder}`,
        backdropFilter: resolvedQuality !== 'fast' ? `blur(${blurPx}px)` : undefined,
        WebkitBackdropFilter:
          resolvedQuality !== 'fast' ? `blur(${blurPx}px)` : undefined,
      }
    : {};

  return (
    <div
      style={{
        perspective: `${perspective}px`,
        transformStyle: 'preserve-3d',
        ...style,
      }}
    >
      <div
        style={{
          position: 'relative',
          overflow: 'hidden',
          borderRadius,
          padding,
          opacity: cardOpacity,
          transform: `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translate3d(0, 0, 0)`,
          transformStyle: 'preserve-3d',
          boxShadow:
            theme.mode === 'dark'
              ? '0 24px 48px rgba(2, 6, 23, 0.46)'
              : '0 20px 42px rgba(15, 23, 42, 0.12)',
          ...surfaceStyles,
        }}
      >
        {showSheen && (
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              pointerEvents: 'none',
              background: `radial-gradient(circle at ${sheenX.toFixed(1)}% ${sheenY.toFixed(1)}%, ${sheenColor} 0%, rgba(255, 255, 255, 0) 62%)`,
              zIndex: 2,
            }}
          />
        )}
        <div style={{position: 'relative', zIndex: 1}}>{children}</div>
      </div>
    </div>
  );
};
