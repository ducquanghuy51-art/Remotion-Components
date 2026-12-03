import React, {useId} from 'react';
import {interpolateColors} from 'remotion';
import {SvgLatex, useSafeFrame, useVideoTheme} from '@lib/core';

export interface BeakerVesselProps {
  fillLevel?: number;
  startColor?: string;
  endColor?: string;
  colorTransitionFrames?: [number, number];
  labelLatex?: string;
  width?: number;
  height?: number;
}

export const BeakerVessel: React.FC<BeakerVesselProps> = ({
  fillLevel = 0.65,
  startColor,
  endColor = '#ec4899',
  colorTransitionFrames = [20, 65],
  labelLatex,
  width = 360,
  height = 420,
}) => {
  const theme = useVideoTheme();
  const resolvedStartColor = startColor ?? theme.colors.accent;
  const frame = useSafeFrame();
  const rawId = useId();
  const clipId = `beaker-clip-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;

  const clampedFill = Math.min(0.92, Math.max(0.08, fillLevel));
  const liquidColor = interpolateColors(frame, colorTransitionFrames, [
    resolvedStartColor,
    endColor,
  ]);

  const innerLeft = 72;
  const innerRight = 288;
  const innerTop = 74;
  const innerBottom = 340;
  const innerHeight = innerBottom - innerTop;
  const liquidTop = innerBottom - innerHeight * clampedFill;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      aria-label="Laboratory beaker vessel"
      style={{
        display: 'block',
        maxWidth: '100%',
        height: 'auto',
        fontFamily: theme.typography.fontFamily,
      }}
    >
      <defs>
        <clipPath id={clipId}>
          <path
            d={`M ${innerLeft} ${innerTop} L ${innerLeft} ${innerBottom - 16} Q ${innerLeft} ${innerBottom} ${innerLeft + 16} ${innerBottom} L ${innerRight - 16} ${innerBottom} Q ${innerRight} ${innerBottom} ${innerRight} ${innerBottom - 16} L ${innerRight} ${innerTop} Z`}
          />
        </clipPath>
      </defs>

      {/* Liquid body */}
      <g clipPath={`url(#${clipId})`}>
        <rect
          x={innerLeft}
          y={liquidTop}
          width={innerRight - innerLeft}
          height={innerBottom - liquidTop + 4}
          fill={liquidColor}
          opacity={0.78}
        />
        <ellipse
          cx={(innerLeft + innerRight) / 2}
          cy={liquidTop}
          rx={(innerRight - innerLeft) / 2}
          ry={8}
          fill={liquidColor}
        />
      </g>

      {/* Glass outline with pouring lip */}
      <path
        d={`M ${innerLeft - 14} ${innerTop - 12} L ${innerLeft} ${innerTop} L ${innerLeft} ${innerBottom - 16} Q ${innerLeft} ${innerBottom} ${innerLeft + 16} ${innerBottom} L ${innerRight - 16} ${innerBottom} Q ${innerRight} ${innerBottom} ${innerRight} ${innerBottom - 16} L ${innerRight} ${innerTop} L ${innerRight + 8} ${innerTop - 12}`}
        fill="none"
        stroke={theme.colors.textSecondary}
        strokeWidth={4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Volume graduation ticks */}
      {[0.25, 0.5, 0.75].map((ratio) => {
        const ty = innerBottom - innerHeight * ratio;
        return (
          <line
            key={`tick-${ratio}`}
            x1={innerLeft + 14}
            y1={ty}
            x2={innerLeft + 44}
            y2={ty}
            stroke={theme.colors.border}
            strokeWidth={2.5}
          />
        );
      })}

      {labelLatex && (
        <SvgLatex
          latex={labelLatex}
          x={width / 2}
          y={height - 32}
          fontSize={24}
          color={theme.colors.textPrimary}
          anchor="center"
          boxWidth={width}
        />
      )}
    </svg>
  );
};
