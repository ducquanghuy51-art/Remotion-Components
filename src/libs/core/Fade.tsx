import React from 'react';
import {interpolate} from 'remotion';
import {useSafeFrame} from './TimelineContext';

export interface FadeProps {
  children: React.ReactNode;
  inFrames?: number;
  outFrames?: number;
  totalFrames?: number;
  delayFrames?: number;
  style?: React.CSSProperties;
}

export const Fade: React.FC<FadeProps> = ({
  children,
  inFrames = 15,
  outFrames = 0,
  totalFrames,
  delayFrames = 0,
  style,
}) => {
  const frame = useSafeFrame();
  const localFrame = frame - delayFrames;

  const fadeIn =
    inFrames > 0
      ? interpolate(localFrame, [0, inFrames], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : localFrame >= 0
        ? 1
        : 0;

  let fadeOut = 1;
  if (outFrames > 0 && typeof totalFrames === 'number') {
    const outStart = Math.max(0, totalFrames - outFrames);
    fadeOut = interpolate(frame, [outStart, totalFrames], [1, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  }

  return <div style={{...style, opacity: fadeIn * fadeOut}}>{children}</div>;
};
