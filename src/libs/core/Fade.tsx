import React from 'react';
import {interpolate} from 'remotion';
import {useRenderCapabilities} from './RenderCapabilitiesContext';
import {
  resolveTimingFrames,
  useSafeFrame,
  useSafeVideoConfig,
} from './TimelineContext';

export interface FadeProps {
  children: React.ReactNode;
  inFrames?: number;
  inSec?: number;
  outFrames?: number;
  outSec?: number;
  totalFrames?: number;
  totalSec?: number;
  delayFrames?: number;
  delaySec?: number;
  style?: React.CSSProperties;
}

export const Fade: React.FC<FadeProps> = ({
  children,
  inFrames,
  inSec,
  outFrames,
  outSec,
  totalFrames,
  totalSec,
  delayFrames,
  delaySec,
  style,
}) => {
  const frame = useSafeFrame();
  const {fps, isStatic, hasExplicitFrame} = useSafeVideoConfig();
  const capabilities = useRenderCapabilities();

  const resolvedDelay = resolveTimingFrames({
    frames: delayFrames,
    seconds: delaySec,
    fps,
    fallbackFrames: 0,
  });
  const resolvedIn = resolveTimingFrames({
    frames: inFrames,
    seconds: inSec,
    fps,
    fallbackFrames: 15,
  });
  const resolvedOut = resolveTimingFrames({
    frames: outFrames,
    seconds: outSec,
    fps,
    fallbackFrames: 0,
  });
  const hasTotal =
    typeof totalFrames === 'number' || typeof totalSec === 'number';
  const resolvedTotal = hasTotal
    ? resolveTimingFrames({
        frames: totalFrames,
        seconds: totalSec,
        fps,
        fallbackFrames: 0,
      })
    : undefined;

  if (isStatic && !hasExplicitFrame) {
    const settled = capabilities.staticBehavior === 'final';
    return <div style={{...style, opacity: settled ? 1 : 0}}>{children}</div>;
  }

  const localFrame = frame - resolvedDelay;

  if (capabilities.reducedMotion) {
    const isOut =
      typeof resolvedTotal === 'number' &&
      resolvedOut > 0 &&
      frame >= resolvedTotal;
    const opacity = localFrame >= 0 && !isOut ? 1 : 0;
    return <div style={{...style, opacity}}>{children}</div>;
  }

  const fadeIn =
    resolvedIn > 0
      ? interpolate(localFrame, [0, resolvedIn], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : localFrame >= 0
        ? 1
        : 0;

  let fadeOut = 1;
  if (resolvedOut > 0 && typeof resolvedTotal === 'number') {
    const outStart = Math.max(0, resolvedTotal - resolvedOut);
    fadeOut = interpolate(frame, [outStart, resolvedTotal], [1, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  }

  return <div style={{...style, opacity: fadeIn * fadeOut}}>{children}</div>;
};
