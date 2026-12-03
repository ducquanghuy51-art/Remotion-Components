import React, {useMemo} from 'react';
import {Point2D, SvgLatex, useSafeFrame, useSafeVideoConfig, useVideoTheme} from '@lib/core';
import {usePhysicsStage} from './PhysicsContext';

export interface TrajectoryMotionProps {
  positionAt: (t: number) => [number, number];
  maxTime: number;
  samples?: number;
  showTrail?: boolean;
  showGuidePath?: boolean;
  objectRadius?: number;
  color?: string;
  label?: string;
  delayFrames?: number;
}

export const TrajectoryMotion: React.FC<TrajectoryMotionProps> = ({
  positionAt,
  maxTime,
  samples = 80,
  showTrail = true,
  showGuidePath = true,
  objectRadius = 14,
  color,
  label,
  delayFrames = 0,
}) => {
  const theme = useVideoTheme();
  const resolvedColor = color ?? theme.colors.warning;
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();
  const {timeScale, toSvgX, toSvgY} = usePhysicsStage();

  const t = Math.min(maxTime, (Math.max(0, frame - delayFrames) / fps) * timeScale);

  const guidePath = useMemo(() => {
    const pts: Point2D[] = [];
    const safeSamples = Math.max(2, samples);
    for (let i = 0; i <= safeSamples; i++) {
      const sampleT = (maxTime * i) / safeSamples;
      const [px, py] = positionAt(sampleT);
      pts.push({x: toSvgX(px), y: toSvgY(py)});
    }
    return pts
      .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${pt.x.toFixed(2)} ${pt.y.toFixed(2)}`)
      .join(' ');
  }, [positionAt, maxTime, samples, toSvgX, toSvgY]);

  const trailPath = useMemo(() => {
    if (t <= 0) {
      return '';
    }
    const pts: Point2D[] = [];
    const trailSteps = Math.max(2, Math.round((t / maxTime) * samples));
    for (let i = 0; i <= trailSteps; i++) {
      const sampleT = (t * i) / trailSteps;
      const [px, py] = positionAt(sampleT);
      pts.push({x: toSvgX(px), y: toSvgY(py)});
    }
    return pts
      .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${pt.x.toFixed(2)} ${pt.y.toFixed(2)}`)
      .join(' ');
  }, [positionAt, t, maxTime, samples, toSvgX, toSvgY]);

  const [currX, currY] = positionAt(t);
  const svgX = toSvgX(currX);
  const svgY = toSvgY(currY);

  return (
    <g>
      {showGuidePath && (
        <path
          d={guidePath}
          fill="none"
          stroke={theme.colors.border}
          strokeWidth={2}
          strokeDasharray="6 6"
        />
      )}
      {showTrail && trailPath && (
        <path
          d={trailPath}
          fill="none"
          stroke={resolvedColor}
          strokeWidth={4}
          strokeLinecap="round"
        />
      )}
      <circle cx={svgX} cy={svgY} r={objectRadius} fill={resolvedColor} />
      <circle cx={svgX} cy={svgY} r={objectRadius + 6} fill="none" stroke={resolvedColor} opacity={0.35} strokeWidth={2} />
      {label && (
        <SvgLatex
          latex={label}
          x={svgX}
          y={svgY - objectRadius - 24}
          fontSize={24}
          color={resolvedColor}
          anchor="center"
        />
      )}
    </g>
  );
};
