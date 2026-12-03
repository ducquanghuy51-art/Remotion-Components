import React from 'react';
import {SvgLatex, useSafeFrame, useSafeVideoConfig, useVideoTheme} from '@lib/core';
import {usePhysicsStage} from './PhysicsContext';

export interface PendulumRigProps {
  pivot: [number, number];
  length: number;
  maxAngleRad: number;
  omega: number;
  phase?: number;
  bobRadius?: number;
  color?: string;
  angleLabel?: string;
  lengthLabel?: string;
  delayFrames?: number;
}

export const PendulumRig: React.FC<PendulumRigProps> = ({
  pivot,
  length,
  maxAngleRad,
  omega,
  phase = 0,
  bobRadius = 22,
  color,
  angleLabel = '\\theta(t)',
  lengthLabel = 'L',
  delayFrames = 0,
}) => {
  const theme = useVideoTheme();
  const resolvedColor = color ?? theme.colors.accent;
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();
  const {timeScale, pixelsPerMeter, toSvgX, toSvgY} = usePhysicsStage();

  const t = (Math.max(0, frame - delayFrames) / fps) * timeScale;
  const theta = maxAngleRad * Math.cos(omega * t + phase);

  const px = toSvgX(pivot[0]);
  const py = toSvgY(pivot[1]);
  const lenPx = length * pixelsPerMeter;

  const bobX = px + lenPx * Math.sin(theta);
  const bobY = py + lenPx * Math.cos(theta);

  // Arc from vertical reference to current rod angle
  const arcRadius = Math.min(84, lenPx * 0.35);
  const arcEndX = px + arcRadius * Math.sin(theta);
  const arcEndY = py + arcRadius * Math.cos(theta);
  const sweepFlag = theta >= 0 ? 0 : 1;

  return (
    <g>
      {/* Ceiling mount */}
      <line x1={px - 48} y1={py} x2={px + 48} y2={py} stroke={theme.colors.textSecondary} strokeWidth={5} />

      {/* Vertical equilibrium reference */}
      <line
        x1={px}
        y1={py}
        x2={px}
        y2={py + lenPx + bobRadius + 14}
        stroke={theme.colors.textMuted}
        strokeWidth={2}
        strokeDasharray="6 6"
      />

      {/* Angle arc */}
      {Math.abs(theta) > 0.02 && (
        <path
          d={`M ${px} ${py + arcRadius} A ${arcRadius} ${arcRadius} 0 0 ${sweepFlag} ${arcEndX.toFixed(2)} ${arcEndY.toFixed(2)}`}
          fill="none"
          stroke={theme.colors.warning}
          strokeWidth={2.5}
        />
      )}

      {/* Rod */}
      <line x1={px} y1={py} x2={bobX} y2={bobY} stroke={theme.colors.textPrimary} strokeWidth={3.5} />

      {/* Pivot & Bob */}
      <circle cx={px} cy={py} r={6} fill={theme.colors.textPrimary} />
      <circle cx={bobX} cy={bobY} r={bobRadius} fill={resolvedColor} />

      {angleLabel && (
        <SvgLatex
          latex={angleLabel}
          x={px + (theta >= 0 ? 34 : -34)}
          y={py + arcRadius + 24}
          fontSize={22}
          color={theme.colors.warning}
          anchor="center"
        />
      )}
      {lengthLabel && (
        <SvgLatex
          latex={lengthLabel}
          x={(px + bobX) / 2 + (theta >= 0 ? 22 : -22)}
          y={(py + bobY) / 2}
          fontSize={22}
          color={theme.colors.textSecondary}
          anchor="center"
        />
      )}
    </g>
  );
};
