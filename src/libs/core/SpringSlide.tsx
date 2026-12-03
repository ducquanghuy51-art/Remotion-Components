import React from 'react';
import {interpolate, spring} from 'remotion';
import {useRenderCapabilities} from './RenderCapabilitiesContext';
import {useVideoTheme} from './ThemeContext';
import {
  resolveTimingFrames,
  useSafeFrame,
  useSafeVideoConfig,
} from './TimelineContext';
import type {StaticBehavior} from './timeline/useMotionProgress';

export interface SpringSlideProps {
  children: React.ReactNode;
  fromX?: number;
  fromY?: number;
  delayFrames?: number;
  delaySec?: number;
  damping?: number;
  stiffness?: number;
  staticBehavior?: StaticBehavior;
  style?: React.CSSProperties;
}

export const SpringSlide: React.FC<SpringSlideProps> = ({
  children,
  fromX = 0,
  fromY = 24,
  delayFrames,
  delaySec,
  damping,
  stiffness,
  staticBehavior,
  style,
}) => {
  const theme = useVideoTheme();
  const capabilities = useRenderCapabilities();
  const resolvedDamping = damping ?? theme.motion.defaultDamping;
  const resolvedStiffness = stiffness ?? theme.motion.defaultStiffness;
  const frame = useSafeFrame();
  const {fps, isStatic, hasExplicitFrame} = useSafeVideoConfig();

  const resolvedStatic = staticBehavior ?? capabilities.staticBehavior;
  const resolvedDelay = resolveTimingFrames({
    frames: delayFrames,
    seconds: delaySec,
    fps,
    fallbackFrames: 0,
  });

  if (capabilities.reducedMotion) {
    return (
      <div
        style={{
          ...style,
          transform: 'translate3d(0.00px, 0.00px, 0)',
        }}
      >
        {children}
      </div>
    );
  }

  let progress: number;
  if (isStatic && !hasExplicitFrame) {
    progress = resolvedStatic === 'final' ? 1 : 0;
  } else {
    const localFrame = Math.max(0, frame - resolvedDelay);
    progress = spring({
      frame: localFrame,
      fps,
      config: {damping: resolvedDamping, stiffness: resolvedStiffness},
    });
  }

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
