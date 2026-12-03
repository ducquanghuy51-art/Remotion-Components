import React, {useMemo} from 'react';
import {interpolate} from 'remotion';
import {computePolylineLength, Point2D, SvgLatex, useSafeFrame, useVideoTheme} from '@lib/core';
import {useGeometryCanvas} from './GeometryContext';

export interface GeoCircleProps {
  center: [number, number];
  radius: number;
  startAngleDeg?: number;
  endAngleDeg?: number;
  dashed?: boolean;
  strokeDasharray?: string;
  showCenter?: boolean;
  stroke?: string;
  fill?: string;
  strokeWidth?: number;
  label?: string;
  delayFrames?: number;
  durationFrames?: number;
}

export const GeoCircle: React.FC<GeoCircleProps> = ({
  center,
  radius,
  startAngleDeg = 0,
  endAngleDeg = 360,
  dashed = false,
  strokeDasharray = '9 7',
  showCenter = false,
  stroke,
  fill = 'none',
  strokeWidth = 3,
  label,
  delayFrames = 0,
  durationFrames = 36,
}) => {
  const theme = useVideoTheme();
  const resolvedStroke = stroke ?? theme.colors.accent;
  const frame = useSafeFrame();
  const {pxPerUnit, toSvgX, toSvgY} = useGeometryCanvas();

  const cx = toSvgX(center[0]);
  const cy = toSvgY(center[1]);
  const rPx = Math.max(1, radius * pxPerUnit);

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

  const {points, fullPath, arcLength} = useMemo(() => {
    const steps = 96;
    const pts: Point2D[] = [];
    for (let i = 0; i <= steps; i++) {
      const deg = startAngleDeg + ((endAngleDeg - startAngleDeg) * i) / steps;
      const rad = (deg * Math.PI) / 180;
      pts.push({
        x: cx + rPx * Math.cos(rad),
        y: cy - rPx * Math.sin(rad),
      });
    }
    const d = pts
      .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(2)} ${p.y.toFixed(2)}`)
      .join(' ');
    return {
      points: pts,
      fullPath: d,
      arcLength: computePolylineLength(pts),
    };
  }, [cx, cy, rPx, startAngleDeg, endAngleDeg]);

  if (progress <= 0.01) {
    return null;
  }

  const visibleCount = Math.max(2, Math.floor(points.length * progress));
  const dashedPartialPath = dashed
    ? points
        .slice(0, visibleCount)
        .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(2)} ${p.y.toFixed(2)}`)
        .join(' ')
    : fullPath;

  const midDeg = (startAngleDeg + endAngleDeg) / 2;
  const midRad = (midDeg * Math.PI) / 180;
  const lx = cx + (rPx + 24) * Math.cos(midRad);
  const ly = cy - (rPx + 24) * Math.sin(midRad);

  return (
    <g>
      {fill !== 'none' && (
        <circle
          cx={cx}
          cy={cy}
          r={rPx}
          fill={fill}
          opacity={progress}
        />
      )}

      {dashed ? (
        <path
          d={dashedPartialPath}
          fill="none"
          stroke={resolvedStroke}
          strokeWidth={strokeWidth}
          strokeDasharray={strokeDasharray}
          strokeLinecap="round"
        />
      ) : (
        <path
          d={fullPath}
          fill="none"
          stroke={resolvedStroke}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={arcLength}
          strokeDashoffset={arcLength * (1 - progress)}
        />
      )}

      {showCenter && (
        <circle cx={cx} cy={cy} r={4.5} fill={resolvedStroke} opacity={progress} />
      )}

      {label && (
        <SvgLatex
          latex={label}
          x={lx}
          y={ly}
          fontSize={22}
          color={resolvedStroke}
          opacity={progress}
          halo
        />
      )}
    </g>
  );
};
