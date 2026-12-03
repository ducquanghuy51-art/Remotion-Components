import React from 'react';
import {ClipWipe} from '../ClipWipe';
import {Fade} from '../Fade';
import {useRenderCapabilities} from '../RenderCapabilitiesContext';
import {SpringSlide} from '../SpringSlide';
import {resolveTimingFrames, useSafeVideoConfig} from '../TimelineContext';
import {StaticBehavior} from '../timeline/useMotionProgress';
import {ScalePop} from './ScalePop';

export type StaggerEffect = 'fade-slide' | 'scale-pop' | 'fade' | 'clip-ltr';
export type StaggerOrder = 'forward' | 'reverse' | 'center-out';
export type StaggerLayout = 'column' | 'row' | 'grid';

export interface StaggerGroupProps {
  children: React.ReactNode;
  staggerFrames?: number;
  staggerSec?: number;
  initialDelayFrames?: number;
  initialDelaySec?: number;
  durationFrames?: number;
  durationSec?: number;
  effect?: StaggerEffect;
  order?: StaggerOrder;
  fromX?: number;
  fromY?: number;
  layout?: StaggerLayout;
  columns?: number;
  gap?: number;
  damping?: number;
  stiffness?: number;
  staticBehavior?: StaticBehavior;
  disabled?: boolean;
  style?: React.CSSProperties;
  itemStyle?: React.CSSProperties;
}

const getOrderRank = (index: number, count: number, order: StaggerOrder): number => {
  if (order === 'reverse') {
    return count - 1 - index;
  }
  if (order === 'center-out') {
    const center = (count - 1) / 2;
    return Math.abs(index - center);
  }
  return index;
};

export const StaggerGroup: React.FC<StaggerGroupProps> = ({
  children,
  staggerFrames,
  staggerSec,
  initialDelayFrames,
  initialDelaySec,
  durationFrames,
  durationSec,
  effect = 'fade-slide',
  order = 'forward',
  fromX = 0,
  fromY = 20,
  layout = 'column',
  columns = 2,
  gap = 16,
  damping,
  stiffness,
  staticBehavior,
  disabled = false,
  style,
  itemStyle,
}) => {
  const {fps} = useSafeVideoConfig();
  const capabilities = useRenderCapabilities();
  const resolvedStatic = staticBehavior ?? capabilities.staticBehavior;

  const resolvedStagger = resolveTimingFrames({
    frames: staggerFrames,
    seconds: staggerSec,
    fps,
    fallbackFrames: 8,
  });
  const resolvedInitialDelay = resolveTimingFrames({
    frames: initialDelayFrames,
    seconds: initialDelaySec,
    fps,
    fallbackFrames: 0,
  });
  const resolvedDuration = resolveTimingFrames({
    frames: durationFrames,
    seconds: durationSec,
    fps,
    fallbackFrames: 20,
  });

  const items = React.Children.toArray(children);
  const count = items.length;

  const containerStyle: React.CSSProperties =
    layout === 'grid'
      ? {
          display: 'grid',
          gridTemplateColumns: `repeat(${Math.max(1, columns)}, minmax(0, 1fr))`,
          gap,
          ...style,
        }
      : {
          display: 'flex',
          flexDirection: layout === 'row' ? 'row' : 'column',
          gap,
          ...style,
        };

  return (
    <div style={containerStyle}>
      {items.map((child, index) => {
        const rank = capabilities.reducedMotion
          ? 0
          : getOrderRank(index, count, order);
        const itemDelay = Math.round(
          resolvedInitialDelay + rank * resolvedStagger
        );
        const key =
          React.isValidElement(child) && child.key !== null
            ? child.key
            : `stagger-item-${index}`;

        if (disabled) {
          return (
            <div key={key} style={itemStyle}>
              {child}
            </div>
          );
        }

        if (effect === 'scale-pop') {
          return (
            <ScalePop
              key={key}
              delayFrames={itemDelay}
              durationFrames={resolvedDuration}
              damping={damping}
              stiffness={stiffness}
              staticBehavior={resolvedStatic}
              style={itemStyle}
            >
              {child}
            </ScalePop>
          );
        }

        if (effect === 'fade') {
          return (
            <Fade
              key={key}
              delayFrames={itemDelay}
              inFrames={resolvedDuration}
              style={itemStyle}
            >
              {child}
            </Fade>
          );
        }

        if (effect === 'clip-ltr') {
          return (
            <ClipWipe
              key={key}
              direction="ltr"
              delayFrames={itemDelay}
              durationFrames={resolvedDuration}
              staticBehavior={resolvedStatic}
              style={itemStyle}
            >
              {child}
            </ClipWipe>
          );
        }

        return (
          <Fade
            key={key}
            delayFrames={itemDelay}
            inFrames={Math.min(14, Math.max(6, resolvedDuration))}
            style={itemStyle}
          >
            <SpringSlide
              fromX={fromX}
              fromY={fromY}
              delayFrames={itemDelay}
              damping={damping}
              stiffness={stiffness}
              staticBehavior={resolvedStatic}
            >
              {child}
            </SpringSlide>
          </Fade>
        );
      })}
    </div>
  );
};
