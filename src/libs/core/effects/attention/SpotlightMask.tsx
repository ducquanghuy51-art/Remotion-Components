import React from 'react';
import {interpolate} from 'remotion';
import {useRenderCapabilities} from '../../RenderCapabilitiesContext';
import {useVideoTheme} from '../../ThemeContext';
import {
  resolveTimingFrames,
  useSafeFrame,
  useSafeVideoConfig,
} from '../../TimelineContext';
import {useSvgId} from '../../useSvgId';
import {STAGE_Z_LAYERS} from '../../StageLayout';
import {
  applyEasing,
  BaseEffectProps,
} from '../../timeline/useMotionProgress';

export type SpotlightShape = 'rect' | 'circle' | 'pill';

export interface SpotlightTarget {
  atFrame: number;
  x: number;
  y: number;
  width: number;
  height: number;
  shape?: SpotlightShape;
  borderRadius?: number;
}

export interface SpotlightMaskProps extends BaseEffectProps {
  targets: SpotlightTarget[];
  unit?: 'px' | 'percent';
  anchor?: 'center' | 'top-left';
  dimColor?: string;
  dimOpacity?: number;
  featherPx?: number;
  ringColor?: string;
  ringWidth?: number;
  showRing?: boolean;
  transitionFrames?: number;
  transitionSec?: number;
  inFrames?: number;
  inSec?: number;
  outFrames?: number;
  outSec?: number;
  totalFrames?: number;
  totalSec?: number;
  zIndex?: number;
}

interface ResolvedBox {
  cx: number;
  cy: number;
  width: number;
  height: number;
  borderRadius: number;
  shape: SpotlightShape;
}

const resolveTargetBox = (
  target: SpotlightTarget,
  unit: 'px' | 'percent',
  anchor: 'center' | 'top-left',
  canvasWidth: number,
  canvasHeight: number,
  defaultRectRadius: number
): ResolvedBox => {
  const w =
    unit === 'percent' ? (target.width / 100) * canvasWidth : target.width;
  const h =
    unit === 'percent' ? (target.height / 100) * canvasHeight : target.height;
  const rawX = unit === 'percent' ? (target.x / 100) * canvasWidth : target.x;
  const rawY = unit === 'percent' ? (target.y / 100) * canvasHeight : target.y;

  const cx = anchor === 'center' ? rawX : rawX + w / 2;
  const cy = anchor === 'center' ? rawY : rawY + h / 2;
  const shape = target.shape ?? 'rect';
  const defaultRadius =
    shape === 'pill'
      ? Math.min(w, h) / 2
      : shape === 'circle'
        ? Math.max(w, h) / 2
        : defaultRectRadius;

  return {
    cx,
    cy,
    width: Math.max(1, w),
    height: Math.max(1, h),
    borderRadius: target.borderRadius ?? defaultRadius,
    shape,
  };
};

const interpolateBoxes = (
  a: ResolvedBox,
  b: ResolvedBox,
  t: number
): ResolvedBox => ({
  cx: a.cx + (b.cx - a.cx) * t,
  cy: a.cy + (b.cy - a.cy) * t,
  width: a.width + (b.width - a.width) * t,
  height: a.height + (b.height - a.height) * t,
  borderRadius: a.borderRadius + (b.borderRadius - a.borderRadius) * t,
  shape: t >= 0.5 ? b.shape : a.shape,
});

export const SpotlightMask: React.FC<SpotlightMaskProps> = ({
  targets,
  unit = 'px',
  anchor = 'center',
  dimColor,
  dimOpacity = 1,
  featherPx = 12,
  ringColor,
  ringWidth,
  showRing = true,
  transitionFrames,
  transitionSec,
  inFrames,
  inSec,
  outFrames,
  outSec,
  totalFrames,
  totalSec,
  delayFrames,
  delaySec,
  intensity = 1,
  quality,
  staticBehavior,
  disabled = false,
  zIndex = STAGE_Z_LAYERS.spotlight,
  style,
}) => {
  const maskId = useSvgId('spotlight-mask');
  const blurId = useSvgId('spotlight-blur');
  const theme = useVideoTheme();
  const capabilities = useRenderCapabilities();
  const frame = useSafeFrame();
  const {
    width: canvasWidth,
    height: canvasHeight,
    fps,
    isStatic,
    hasExplicitFrame,
  } = useSafeVideoConfig();

  const resolvedQuality = quality ?? capabilities.quality;
  const resolvedStaticBehavior = staticBehavior ?? capabilities.staticBehavior;

  const resolvedDelay = resolveTimingFrames({
    frames: delayFrames,
    seconds: delaySec,
    fps,
    fallbackFrames: 0,
  });
  const resolvedTransition = resolveTimingFrames({
    frames: transitionFrames,
    seconds: transitionSec,
    fps,
    fallbackFrames: 20,
  });
  const resolvedIn = resolveTimingFrames({
    frames: inFrames,
    seconds: inSec,
    fps,
    fallbackFrames: 12,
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

  if (disabled || targets.length === 0) {
    return null;
  }

  if (isStatic && !hasExplicitFrame && resolvedStaticBehavior !== 'final') {
    return null;
  }

  const sortedTargets = [...targets].sort((a, b) => a.atFrame - b.atFrame);
  const localFrame = frame - resolvedDelay;

  let activeBox: ResolvedBox;
  let fadeOpacity = 1;

  const defaultRectRadius = theme.layout.radiusLg;

  if (isStatic && !hasExplicitFrame) {
    activeBox = resolveTargetBox(
      sortedTargets[sortedTargets.length - 1],
      unit,
      anchor,
      canvasWidth,
      canvasHeight,
      defaultRectRadius
    );
  } else {
    if (localFrame < 0) {
      return null;
    }

    const fadeIn =
      capabilities.reducedMotion || resolvedIn <= 0
        ? 1
        : interpolate(localFrame, [0, resolvedIn], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });

    let fadeOut = 1;
    if (resolvedOut > 0 && typeof resolvedTotal === 'number') {
      if (capabilities.reducedMotion) {
        fadeOut = frame >= resolvedTotal ? 0 : 1;
      } else {
        const outStart = Math.max(0, resolvedTotal - resolvedOut);
        fadeOut = interpolate(frame, [outStart, resolvedTotal], [1, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
      }
    }
    fadeOpacity = fadeIn * fadeOut;

    if (fadeOpacity <= 0.001) {
      return null;
    }

    activeBox = resolveTargetBox(
      sortedTargets[0],
      unit,
      anchor,
      canvasWidth,
      canvasHeight,
      defaultRectRadius
    );

    for (let i = 0; i < sortedTargets.length - 1; i++) {
      const curr = sortedTargets[i];
      const next = sortedTargets[i + 1];

      if (localFrame >= next.atFrame) {
        activeBox = resolveTargetBox(
          next,
          unit,
          anchor,
          canvasWidth,
          canvasHeight,
          defaultRectRadius
        );
      } else if (!capabilities.reducedMotion) {
        const transitionStart = Math.max(
          curr.atFrame,
          next.atFrame - Math.max(1, resolvedTransition)
        );
        if (localFrame > transitionStart) {
          const rawT =
            next.atFrame > transitionStart
              ? (localFrame - transitionStart) /
                (next.atFrame - transitionStart)
              : 1;
          const easedT = applyEasing(rawT, 'easeInOut');
          activeBox = interpolateBoxes(
            resolveTargetBox(
              curr,
              unit,
              anchor,
              canvasWidth,
              canvasHeight,
              defaultRectRadius
            ),
            resolveTargetBox(
              next,
              unit,
              anchor,
              canvasWidth,
              canvasHeight,
              defaultRectRadius
            ),
            easedT
          );
          break;
        } else {
          break;
        }
      } else {
        break;
      }
    }
  }

  const useBlur = resolvedQuality !== 'fast' && featherPx > 0;

  const resolvedDimColor =
    dimColor ?? theme.effects?.spotlightBackdrop ?? 'rgba(2, 6, 23, 0.76)';
  const resolvedRingColor =
    ringColor ?? theme.effects?.spotlightRing ?? theme.colors.accent;
  const resolvedRingWidth = ringWidth ?? theme.layout.strokeBase;
  const clampedIntensity = Math.max(0, Math.min(1, intensity));

  const xPos = activeBox.cx - activeBox.width / 2;
  const yPos = activeBox.cy - activeBox.height / 2;
  const circleRadius = Math.max(activeBox.width, activeBox.height) / 2;
  const rectRadius =
    activeBox.shape === 'pill'
      ? Math.min(activeBox.width, activeBox.height) / 2
      : Math.min(
          activeBox.borderRadius,
          activeBox.width / 2,
          activeBox.height / 2
        );

  return (
    <svg
      width="100%"
      height="100%"
      viewBox={`0 0 ${canvasWidth} ${canvasHeight}`}
      preserveAspectRatio="none"
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex,
        opacity: fadeOpacity,
        ...style,
      }}
    >
      <defs>
        {useBlur && (
          <filter id={blurId} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation={featherPx / 2} />
          </filter>
        )}
        <mask id={maskId}>
          <rect
            x={0}
            y={0}
            width={canvasWidth}
            height={canvasHeight}
            fill="white"
          />
          {activeBox.shape === 'circle' ? (
            <circle
              cx={activeBox.cx}
              cy={activeBox.cy}
              r={circleRadius}
              fill="black"
              filter={useBlur ? `url(#${blurId})` : undefined}
            />
          ) : (
            <rect
              x={xPos}
              y={yPos}
              width={activeBox.width}
              height={activeBox.height}
              rx={rectRadius}
              ry={rectRadius}
              fill="black"
              filter={useBlur ? `url(#${blurId})` : undefined}
            />
          )}
        </mask>
      </defs>

      <rect
        x={0}
        y={0}
        width={canvasWidth}
        height={canvasHeight}
        fill={resolvedDimColor}
        fillOpacity={dimOpacity * clampedIntensity}
        mask={`url(#${maskId})`}
      />

      {showRing &&
        (activeBox.shape === 'circle' ? (
          <circle
            cx={activeBox.cx}
            cy={activeBox.cy}
            r={circleRadius}
            fill="none"
            stroke={resolvedRingColor}
            strokeWidth={resolvedRingWidth}
            strokeOpacity={0.9 * clampedIntensity}
          />
        ) : (
          <rect
            x={xPos}
            y={yPos}
            width={activeBox.width}
            height={activeBox.height}
            rx={rectRadius}
            ry={rectRadius}
            fill="none"
            stroke={resolvedRingColor}
            strokeWidth={resolvedRingWidth}
            strokeOpacity={0.9 * clampedIntensity}
          />
        ))}
    </svg>
  );
};
