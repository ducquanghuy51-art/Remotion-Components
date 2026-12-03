import React from 'react';
import {spring} from 'remotion';
import {SvgLatex, useSafeFrame, useSafeVideoConfig, useVideoTheme} from '@lib/core';
import {usePhysicsStage} from './PhysicsContext';

export interface ForceVectorProps {
  origin: [number, number];
  fx: number;
  fy: number;
  scale?: number;
  label?: string;
  fxLabel?: string;
  fyLabel?: string;
  color?: string;
  strokeWidth?: number;
  showComponents?: boolean;
  delayFrames?: number;
}

export const ForceVector: React.FC<ForceVectorProps> = ({
  origin,
  fx,
  fy,
  scale = 1,
  label = '\\vec{F}',
  fxLabel = 'F_x',
  fyLabel = 'F_y',
  color,
  strokeWidth = 4.5,
  showComponents = false,
  delayFrames = 0,
}) => {
  const theme = useVideoTheme();
  const resolvedColor = color ?? theme.colors.accent;
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();
  const {toSvgX, toSvgY} = usePhysicsStage();

  const localFrame = Math.max(0, frame - delayFrames);
  const progress = spring({
    frame: localFrame,
    fps,
    config: {damping: 18, stiffness: 130},
  });

  const x1 = toSvgX(origin[0]);
  const y1 = toSvgY(origin[1]);
  const targetX = toSvgX(origin[0] + fx * scale);
  const targetY = toSvgY(origin[1] + fy * scale);

  const x2 = x1 + (targetX - x1) * progress;
  const y2 = y1 + (targetY - y1) * progress;

  const angle = Math.atan2(targetY - y1, targetX - x1);
  const headSize = 14;
  const tipLeftX = x2 - headSize * Math.cos(angle - Math.PI / 6);
  const tipLeftY = y2 - headSize * Math.sin(angle - Math.PI / 6);
  const tipRightX = x2 - headSize * Math.cos(angle + Math.PI / 6);
  const tipRightY = y2 - headSize * Math.sin(angle + Math.PI / 6);

  const nx = -Math.sin(angle);
  const ny = Math.cos(angle);
  const labelX = (x1 + x2) / 2 + nx * 30;
  const labelY = (y1 + y2) / 2 + ny * 30;

  return (
    <g opacity={progress > 0.02 ? 1 : 0}>
      {showComponents && (
        <g opacity={progress}>
          {/* Horizontal component Fx */}
          <line
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y1}
            stroke={theme.colors.textMuted}
            strokeWidth={2.5}
            strokeDasharray="7 5"
          />
          {/* Vertical component Fy */}
          <line
            x1={x2}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={theme.colors.textMuted}
            strokeWidth={2.5}
            strokeDasharray="7 5"
          />
          <SvgLatex
            latex={fxLabel}
            x={(x1 + x2) / 2}
            y={y1 + (fy >= 0 ? 24 : -24)}
            fontSize={22}
            color={theme.colors.textMuted}
            anchor="center"
            opacity={progress}
          />
          <SvgLatex
            latex={fyLabel}
            x={x2 + (fx >= 0 ? 26 : -26)}
            y={(y1 + y2) / 2}
            fontSize={22}
            color={theme.colors.textMuted}
            anchor={fx >= 0 ? 'start' : 'end'}
            opacity={progress}
          />
        </g>
      )}

      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={resolvedColor}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <polygon
        points={`${x2},${y2} ${tipLeftX},${tipLeftY} ${tipRightX},${tipRightY}`}
        fill={resolvedColor}
      />
      {label && (
        <SvgLatex
          latex={label}
          x={labelX}
          y={labelY}
          fontSize={26}
          color={resolvedColor}
          anchor="center"
          opacity={progress}
        />
      )}
    </g>
  );
};
