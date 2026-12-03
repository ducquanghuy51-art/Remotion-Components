import React from 'react';
import {interpolate} from 'remotion';
import {useRenderCapabilities} from './RenderCapabilitiesContext';
import {
  resolveTimingFrames,
  useSafeFrame,
  useSafeVideoConfig,
} from './TimelineContext';
import type {StaticBehavior} from './timeline/useMotionProgress';
import type {MotionTimingProps} from './tokens';

export type WipeDirection = 'ltr' | 'rtl' | 'ttb' | 'btt';

export interface ClipWipeProps extends MotionTimingProps {
  children: React.ReactNode;
  direction?: WipeDirection;
  staticBehavior?: StaticBehavior;
  style?: React.CSSProperties;
}

export const ClipWipe: React.FC<ClipWipeProps> = ({
  children,
  direction = 'ltr',
  durationFrames,
  durationSec,
  delayFrames,
  delaySec,
  staticBehavior,
  style,
}) => {
  const frame = useSafeFrame();
  const {fps, isStatic, hasExplicitFrame} = useSafeVideoConfig();
  const capabilities = useRenderCapabilities();

  const resolvedStatic = staticBehavior ?? capabilities.staticBehavior;
  const resolvedDelay = resolveTimingFrames({
    frames: delayFrames,
    seconds: delaySec,
    fps,
    fallbackFrames: 0,
  });
  const resolvedDuration = resolveTimingFrames({
    frames: durationFrames,
    seconds: durationSec,
    fps,
    fallbackFrames: 30,
  });

  const localFrame = frame - resolvedDelay;

  let progress: number;
  if (isStatic && !hasExplicitFrame) {
    progress = resolvedStatic === 'final' ? 1 : 0;
  } else if (capabilities.reducedMotion) {
    progress = localFrame >= 0 ? 1 : 0;
  } else {
    progress =
      resolvedDuration > 0
        ? interpolate(localFrame, [0, resolvedDuration], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          })
        : localFrame >= 0
          ? 1
          : 0;
  }

  const hiddenPct = ((1 - progress) * 100).toFixed(2);
  let clipPath = 'inset(0% 0% 0% 0%)';
  if (direction === 'ltr') {
    clipPath = `inset(0% ${hiddenPct}% 0% 0%)`;
  } else if (direction === 'rtl') {
    clipPath = `inset(0% 0% 0% ${hiddenPct}%)`;
  } else if (direction === 'ttb') {
    clipPath = `inset(0% 0% ${hiddenPct}% 0%)`;
  } else if (direction === 'btt') {
    clipPath = `inset(${hiddenPct}% 0% 0% 0%)`;
  }

  return <div style={{...style, clipPath}}>{children}</div>;
};
