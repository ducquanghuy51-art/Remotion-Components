import React from 'react';
import {
  EasingPreset,
  StaticBehavior,
  useMotionProgress,
} from '../timeline/useMotionProgress';
import type {MotionTimingProps} from '../tokens';

export interface ScalePopProps extends MotionTimingProps {
  children: React.ReactNode;
  fromScale?: number;
  toScale?: number;
  fromOpacity?: number;
  origin?: string;
  easing?: EasingPreset;
  damping?: number;
  stiffness?: number;
  overshootClamping?: boolean;
  staticBehavior?: StaticBehavior;
  disabled?: boolean;
  style?: React.CSSProperties;
}

export const ScalePop: React.FC<ScalePopProps> = ({
  children,
  fromScale = 0.84,
  toScale = 1,
  fromOpacity = 0,
  origin = 'center center',
  easing = 'spring',
  delayFrames,
  delaySec,
  durationFrames,
  durationSec,
  damping,
  stiffness,
  overshootClamping = false,
  staticBehavior,
  disabled = false,
  style,
}) => {
  const {progress} = useMotionProgress({
    delayFrames,
    delaySec,
    durationFrames,
    durationSec,
    easing,
    damping,
    stiffness,
    overshootClamping,
    staticBehavior,
    disabled,
  });

  if (disabled) {
    return <div style={style}>{children}</div>;
  }

  const clampedOpacityProgress = Math.max(0, Math.min(1, progress));
  const currentScale = fromScale + (toScale - fromScale) * progress;
  const currentOpacity =
    fromOpacity + (1 - fromOpacity) * clampedOpacityProgress;

  return (
    <div
      style={{
        ...style,
        opacity: currentOpacity,
        transform: `scale(${currentScale.toFixed(4)}) translate3d(0, 0, 0)`,
        transformOrigin: origin,
      }}
    >
      {children}
    </div>
  );
};
