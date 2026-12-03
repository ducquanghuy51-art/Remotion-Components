import React from 'react';
import {interpolate} from 'remotion';
import {useSafeFrame} from './TimelineContext';

export type WipeDirection = 'ltr' | 'rtl' | 'ttb' | 'btt';

export interface ClipWipeProps {
  children: React.ReactNode;
  direction?: WipeDirection;
  durationFrames?: number;
  delayFrames?: number;
  style?: React.CSSProperties;
}

export const ClipWipe: React.FC<ClipWipeProps> = ({
  children,
  direction = 'ltr',
  durationFrames = 30,
  delayFrames = 0,
  style,
}) => {
  const frame = useSafeFrame();
  const localFrame = frame - delayFrames;

  const progress =
    durationFrames > 0
      ? interpolate(localFrame, [0, durationFrames], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : localFrame >= 0
        ? 1
        : 0;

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
