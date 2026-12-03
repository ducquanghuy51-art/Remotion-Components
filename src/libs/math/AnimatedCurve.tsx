import React, {useMemo} from 'react';
import {interpolate} from 'remotion';
import {computePolylineLength, Point2D, SvgLatex, useSafeFrame, useVideoTheme} from '@lib/core';
import {useCoordinateSystem} from './CoordinateContext';

export interface AnimatedCurveProps {
  fn: (x: number) => number;
  fromX?: number;
  toX?: number;
  samples?: number;
  stroke?: string;
  strokeWidth?: number;
  delayFrames?: number;
  durationFrames?: number;
  label?: string;
  labelOffset?: Point2D;
}

export const AnimatedCurve: React.FC<AnimatedCurveProps> = ({
  fn,
  fromX,
  toX,
  samples = 80,
  stroke,
  strokeWidth = 5,
  delayFrames = 0,
  durationFrames = 32,
  label,
  labelOffset = {x: 14, y: -18},
}) => {
  const theme = useVideoTheme();
  const resolvedStroke = stroke ?? theme.colors.accent;
  const frame = useSafeFrame();
  const {xDomain, toSvgX, toSvgY} = useCoordinateSystem();

  const startX = fromX ?? xDomain[0];
  const endX = toX ?? xDomain[1];

  const {pathData, length, endPoint} = useMemo(() => {
    const pts: Point2D[] = [];
    const safeSamples = Math.max(2, samples);
    for (let i = 0; i <= safeSamples; i++) {
      const x = startX + ((endX - startX) * i) / safeSamples;
      pts.push({x: toSvgX(x), y: toSvgY(fn(x))});
    }
    const path = pts
      .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${pt.x.toFixed(2)} ${pt.y.toFixed(2)}`)
      .join(' ');
    return {
      pathData: path,
      length: computePolylineLength(pts),
      endPoint: pts[pts.length - 1],
    };
  }, [fn, startX, endX, samples, toSvgX, toSvgY]);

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

  return (
    <g>
      <path
        d={pathData}
        fill="none"
        stroke={resolvedStroke}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={length}
        strokeDashoffset={length * (1 - progress)}
      />
      {label && endPoint && (
        <SvgLatex
          latex={label}
          x={endPoint.x + labelOffset.x}
          y={endPoint.y + labelOffset.y}
          fontSize={26}
          color={theme.colors.textPrimary}
          anchor="start"
          opacity={progress}
        />
      )}
    </g>
  );
};
