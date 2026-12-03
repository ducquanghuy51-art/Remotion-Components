import React, {useMemo} from 'react';
import {SvgLatex, useVideoTheme} from '@lib/core';
import {PhysicsContext, PhysicsContextValue} from './PhysicsContext';

export interface PhysicsStageProps {
  children?: React.ReactNode;
  width?: number;
  height?: number;
  pixelsPerMeter?: number;
  origin?: [number, number];
  showGrid?: boolean;
  showAxes?: boolean;
  timeScale?: number;
  xLabel?: string;
  yLabel?: string;
  ariaLabel?: string;
}

export const PhysicsStage: React.FC<PhysicsStageProps> = ({
  children,
  width = 1200,
  height = 720,
  pixelsPerMeter = 100,
  origin,
  showGrid = true,
  showAxes = true,
  timeScale = 1,
  xLabel = 'x\\ (\\text{m})',
  yLabel = 'y\\ (\\text{m})',
  ariaLabel = 'Physics simulation stage',
}) => {
  const theme = useVideoTheme();
  const resolvedOrigin: [number, number] = origin ?? [width * 0.2, height * 0.78];

  const contextValue = useMemo<PhysicsContextValue>(() => {
    const [ox, oy] = resolvedOrigin;
    return {
      width,
      height,
      pixelsPerMeter,
      origin: resolvedOrigin,
      timeScale,
      toSvgX: (mx: number) => ox + mx * pixelsPerMeter,
      toSvgY: (my: number) => oy - my * pixelsPerMeter,
    };
  }, [width, height, pixelsPerMeter, resolvedOrigin, timeScale]);

  const {toSvgX, toSvgY} = contextValue;
  const [ox, oy] = resolvedOrigin;

  const minGridX = Math.floor(-ox / pixelsPerMeter);
  const maxGridX = Math.ceil((width - ox) / pixelsPerMeter);
  const minGridY = Math.floor(-(height - oy) / pixelsPerMeter);
  const maxGridY = Math.ceil(oy / pixelsPerMeter);

  const xGridLines: number[] = [];
  for (let gx = minGridX; gx <= maxGridX; gx++) {
    xGridLines.push(gx);
  }
  const yGridLines: number[] = [];
  for (let gy = minGridY; gy <= maxGridY; gy++) {
    yGridLines.push(gy);
  }

  return (
    <PhysicsContext.Provider value={contextValue}>
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        aria-label={ariaLabel}
        style={{
          display: 'block',
          maxWidth: '100%',
          height: 'auto',
          fontFamily: theme.typography.fontFamily,
        }}
      >
        {showGrid &&
          xGridLines.map((gx) => (
            <line
              key={`pgx-${gx}`}
              x1={toSvgX(gx)}
              y1={0}
              x2={toSvgX(gx)}
              y2={height}
              stroke={theme.colors.grid}
              strokeWidth={1.5}
            />
          ))}
        {showGrid &&
          yGridLines.map((gy) => (
            <line
              key={`pgy-${gy}`}
              x1={0}
              y1={toSvgY(gy)}
              x2={width}
              y2={toSvgY(gy)}
              stroke={theme.colors.grid}
              strokeWidth={1.5}
            />
          ))}

        {showAxes && (
          <g>
            <line
              x1={24}
              y1={oy}
              x2={width - 24}
              y2={oy}
              stroke={theme.colors.axis}
              strokeWidth={2.5}
            />
            <line
              x1={ox}
              y1={height - 24}
              x2={ox}
              y2={24}
              stroke={theme.colors.axis}
              strokeWidth={2.5}
            />
            <SvgLatex
              latex={xLabel}
              x={width - 42}
              y={oy + 28}
              fontSize={22}
              color={theme.colors.textMuted}
              anchor="end"
              boxWidth={120}
            />
            <SvgLatex
              latex={yLabel}
              x={ox + 16}
              y={38}
              fontSize={22}
              color={theme.colors.textMuted}
              anchor="start"
              boxWidth={120}
            />
          </g>
        )}

        {children}
      </svg>
    </PhysicsContext.Provider>
  );
};
