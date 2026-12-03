import React from 'react';
import {SvgLatex, useSafeFrame, useSafeVideoConfig, useVideoTheme} from '@lib/core';
import {usePhysicsStage} from './PhysicsContext';

export interface SpringOscillatorProps {
  anchor: [number, number];
  restLength: number;
  amplitude: number;
  omega: number;
  phase?: number;
  coils?: number;
  coilRadius?: number;
  direction?: 'horizontal' | 'vertical';
  massSize?: number;
  massLabel?: string;
  color?: string;
  delayFrames?: number;
}

export const SpringOscillator: React.FC<SpringOscillatorProps> = ({
  anchor,
  restLength,
  amplitude,
  omega,
  phase = 0,
  coils = 10,
  coilRadius = 18,
  direction = 'horizontal',
  massSize = 56,
  massLabel = 'm',
  color,
  delayFrames = 0,
}) => {
  const theme = useVideoTheme();
  const resolvedColor = color ?? theme.colors.accent;
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();
  const {timeScale, pixelsPerMeter, toSvgX, toSvgY} = usePhysicsStage();

  const t = (Math.max(0, frame - delayFrames) / fps) * timeScale;
  const displacement = amplitude * Math.cos(omega * t + phase);
  const currentLength = Math.max(0.25, restLength + displacement);

  const ax = toSvgX(anchor[0]);
  const ay = toSvgY(anchor[1]);
  const lengthPx = currentLength * pixelsPerMeter;
  const eqPx = restLength * pixelsPerMeter;

  // Build deterministic zig-zag spring path
  const lead = 18;
  const span = Math.max(20, lengthPx - lead * 2);
  const step = span / (coils * 2);
  const points: string[] = [];

  if (direction === 'horizontal') {
    points.push(`M ${ax} ${ay}`);
    points.push(`L ${ax + lead} ${ay}`);
    for (let i = 1; i < coils * 2; i++) {
      const px = ax + lead + i * step;
      const py = ay + (i % 2 === 1 ? -coilRadius : coilRadius);
      points.push(`L ${px.toFixed(2)} ${py.toFixed(2)}`);
    }
    points.push(`L ${ax + lengthPx - lead} ${ay}`);
    points.push(`L ${ax + lengthPx} ${ay}`);
  } else {
    // Vertical hangs downward (+svgY)
    points.push(`M ${ax} ${ay}`);
    points.push(`L ${ax} ${ay + lead}`);
    for (let i = 1; i < coils * 2; i++) {
      const py = ay + lead + i * step;
      const px = ax + (i % 2 === 1 ? -coilRadius : coilRadius);
      points.push(`L ${px.toFixed(2)} ${py.toFixed(2)}`);
    }
    points.push(`L ${ax} ${ay + lengthPx - lead}`);
    points.push(`L ${ax} ${ay + lengthPx}`);
  }

  const massCenterX = direction === 'horizontal' ? ax + lengthPx + massSize / 2 : ax;
  const massCenterY = direction === 'horizontal' ? ay : ay + lengthPx + massSize / 2;

  return (
    <g>
      {/* Equilibrium marker */}
      {direction === 'horizontal' ? (
        <line
          x1={ax + eqPx + massSize / 2}
          y1={ay - massSize}
          x2={ax + eqPx + massSize / 2}
          y2={ay + massSize}
          stroke={theme.colors.textMuted}
          strokeWidth={2}
          strokeDasharray="6 6"
        />
      ) : (
        <line
          x1={ax - massSize}
          y1={ay + eqPx + massSize / 2}
          x2={ax + massSize}
          y2={ay + eqPx + massSize / 2}
          stroke={theme.colors.textMuted}
          strokeWidth={2}
          strokeDasharray="6 6"
        />
      )}

      {/* Anchor wall */}
      {direction === 'horizontal' ? (
        <line x1={ax} y1={ay - 40} x2={ax} y2={ay + 40} stroke={theme.colors.textSecondary} strokeWidth={5} />
      ) : (
        <line x1={ax - 44} y1={ay} x2={ax + 44} y2={ay} stroke={theme.colors.textSecondary} strokeWidth={5} />
      )}

      {/* Spring coils */}
      <path
        d={points.join(' ')}
        fill="none"
        stroke={theme.colors.textSecondary}
        strokeWidth={3.5}
        strokeLinejoin="round"
      />

      {/* Oscillating mass */}
      <rect
        x={massCenterX - massSize / 2}
        y={massCenterY - massSize / 2}
        width={massSize}
        height={massSize}
        rx={8}
        fill={resolvedColor}
      />
      {massLabel && (
        <SvgLatex
          latex={massLabel}
          x={massCenterX}
          y={massCenterY}
          fontSize={24}
          color={theme.colors.textOnAccent}
          anchor="center"
          boxWidth={massSize}
          boxHeight={massSize}
        />
      )}
    </g>
  );
};
