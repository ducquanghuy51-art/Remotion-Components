import React, {useId, useMemo} from 'react';
import {interpolate} from 'remotion';
import {useSafeFrame, useVideoTheme} from '@lib/core';
import {useCoordinateSystem} from './CoordinateContext';

export interface ShadedAreaProps {
  fn: (x: number) => number;
  lowerFn?: (x: number) => number;
  fromX: number;
  toX: number;
  samples?: number;
  fill?: string;
  boundaryColor?: string;
  showBoundary?: boolean;
  delayFrames?: number;
  durationFrames?: number;
}

export const ShadedArea: React.FC<ShadedAreaProps> = ({
  fn,
  lowerFn,
  fromX,
  toX,
  samples = 60,
  fill,
  boundaryColor,
  showBoundary = true,
  delayFrames = 0,
  durationFrames = 36,
}) => {
  const theme = useVideoTheme();
  const resolvedFill = fill ?? theme.colors.accentSoft;
  const resolvedBoundary = boundaryColor ?? theme.colors.accent;
  const frame = useSafeFrame();
  const rawId = useId();
  const clipId = `shaded-area-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const {viewBoxHeight, toSvgX, toSvgY} = useCoordinateSystem();

  const areaPath = useMemo(() => {
    const safeSamples = Math.max(2, samples);
    const upperPts: string[] = [];
    const lowerPts: string[] = [];
    const resolvedLower = lowerFn ?? (() => 0);

    for (let i = 0; i <= safeSamples; i++) {
      const x = fromX + ((toX - fromX) * i) / safeSamples;
      const sx = toSvgX(x).toFixed(2);
      const syUpper = toSvgY(fn(x)).toFixed(2);
      upperPts.push(`${i === 0 ? 'M' : 'L'} ${sx} ${syUpper}`);
    }

    for (let i = safeSamples; i >= 0; i--) {
      const x = fromX + ((toX - fromX) * i) / safeSamples;
      const sx = toSvgX(x).toFixed(2);
      const syLower = toSvgY(resolvedLower(x)).toFixed(2);
      lowerPts.push(`L ${sx} ${syLower}`);
    }

    return [...upperPts, ...lowerPts, 'Z'].join(' ');
  }, [fn, lowerFn, fromX, toX, samples, toSvgX, toSvgY]);

  const localFrame = frame - delayFrames;
  const wipeProgress =
    durationFrames > 0
      ? interpolate(localFrame, [0, durationFrames], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : localFrame >= 0
        ? 1
        : 0;

  const startSvgX = Math.min(toSvgX(fromX), toSvgX(toX));
  const fullSpan = Math.abs(toSvgX(toX) - toSvgX(fromX));
  const wipeWidth = wipeProgress * fullSpan;

  const resolvedLower = lowerFn ?? (() => 0);
  const boundaryTopY = toSvgY(fn(toX));
  const boundaryBottomY = toSvgY(resolvedLower(toX));

  return (
    <g>
      <defs>
        <clipPath id={clipId}>
          <rect x={startSvgX} y={0} width={wipeWidth} height={viewBoxHeight} />
        </clipPath>
      </defs>

      <path d={areaPath} fill={resolvedFill} clipPath={`url(#${clipId})`} />

      {showBoundary && wipeProgress > 0 && (
        <line
          x1={toSvgX(toX)}
          y1={boundaryTopY}
          x2={toSvgX(toX)}
          y2={boundaryBottomY}
          stroke={resolvedBoundary}
          strokeWidth={2}
          strokeDasharray="8 6"
          opacity={wipeProgress}
        />
      )}
    </g>
  );
};
