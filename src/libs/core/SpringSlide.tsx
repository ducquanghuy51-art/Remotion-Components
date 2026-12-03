import React from 'react';
import {interpolate, spring} from 'remotion';
import {useVideoTheme} from './ThemeContext';
import {useSafeFrame, useSafeVideoConfig} from './TimelineContext';

export interface SpringSlideProps {
  children: React.ReactNode;
  fromX?: number;
  fromY?: number;
  delayFrames?: number;
  damping?: number;
  stiffness?: number;
  style?: React.CSSProperties;
}

export const SpringSlide: React.FC<SpringSlideProps> = ({
  children,
  fromX = 0,
  fromY = 24,
  delayFrames = 0,
  damping,
  stiffness,
  style,
}) => {
  const theme = useVideoTheme();
  const resolvedDamping = damping ?? theme.motion.defaultDamping;
  const resolvedStiffness = stiffness ?? theme.motion.defaultStiffness;
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();
  const localFrame = Math.max(0, frame - delayFrames);

  const progress = spring({
    frame: localFrame,
    fps,
    config: {damping: resolvedDamping, stiffness: resolvedStiffness},
  });

  const translateX = interpolate(progress, [0, 1], [fromX, 0]);
  const translateY = interpolate(progress, [0, 1], [fromY, 0]);

  return (
    <div
      style={{
        ...style,
        transform: `translate3d(${translateX.toFixed(2)}px, ${translateY.toFixed(2)}px, 0)`,
      }}
    >
      {children}
    </div>
  );
};
