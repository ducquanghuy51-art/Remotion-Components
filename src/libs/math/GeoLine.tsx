import React from 'react';
import {interpolate} from 'remotion';
import {clipLineToBox, SvgLatex, useSafeFrame, useVideoTheme} from '@lib/core';
import {useGeometryCanvas} from './GeometryContext';

export interface GeoLineProps {
  through: [[number, number], [number, number]];
  mode?: 'line' | 'ray';
  dashed?: boolean;
  strokeDasharray?: string;
  color?: string;
  strokeWidth?: number;
  label?: string;
  delayFrames?: number;
  durationFrames?: number;
}

export const GeoLine: React.FC<GeoLineProps> = ({
  through,
  mode = 'line',
  dashed = false,
  strokeDasharray = '9 7',
  color,
  strokeWidth = 2.5,
  label,
  delayFrames = 0,
  durationFrames = 24,
}) => {
  const theme = useVideoTheme();
  const resolvedColor = color ?? theme.colors.accent;
  const frame = useSafeFrame();
  const {plotBounds, toSvgX, toSvgY} = useGeometryCanvas();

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

  if (progress <= 0.01) {
    return null;
  }

  const p1 = {x: toSvgX(through[0][0]), y: toSvgY(through[0][1])};
  const p2 = {x: toSvgX(through[1][0]), y: toSvgY(through[1][1])};
  const clipped = clipLineToBox(p1, p2, plotBounds, mode === 'ray');
  if (!clipped) {
    return null;
  }

  const [start, end] = clipped;
  const curX = start.x + (end.x - start.x) * progress;
  const curY = start.y + (end.y - start.y) * progress;

  return (
    <g>
      <line
        x1={start.x}
        y1={start.y}
        x2={curX}
        y2={curY}
        stroke={resolvedColor}
        strokeWidth={strokeWidth}
        strokeDasharray={dashed ? strokeDasharray : undefined}
        strokeLinecap="round"
      />
      {label && (
        <SvgLatex
          latex={label}
          x={start.x + (end.x - start.x) * 0.85}
          y={start.y + (end.y - start.y) * 0.85 - 18}
          fontSize={22}
          color={resolvedColor}
          opacity={progress}
          halo
        />
      )}
    </g>
  );
};
