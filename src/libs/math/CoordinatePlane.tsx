import React, {useMemo} from 'react';
import {mapDomainToSvg, SvgLatex, useVideoTheme} from '@lib/core';
import {CoordinateContext, CoordinateContextValue} from './CoordinateContext';

export interface CoordinatePlaneProps {
  children?: React.ReactNode;
  xDomain: [number, number];
  yDomain: [number, number];
  width?: number;
  height?: number;
  padding?: {
    top?: number;
    right?: number;
    bottom?: number;
    left?: number;
  };
  showGrid?: boolean;
  xTicks?: number[];
  yTicks?: number[];
  xLabel?: string;
  yLabel?: string;
  axisColor?: string;
  gridColor?: string;
  ariaLabel?: string;
}

const buildAutoTicks = (domain: [number, number]): number[] => {
  const [min, max] = domain;
  const start = Math.ceil(min);
  const end = Math.floor(max);
  const ticks: number[] = [];
  for (let v = start; v <= end; v++) {
    if (v !== 0) {
      ticks.push(v);
    }
  }
  return ticks;
};

export const CoordinatePlane: React.FC<CoordinatePlaneProps> = ({
  children,
  xDomain,
  yDomain,
  width = 920,
  height = 680,
  padding,
  showGrid = true,
  xTicks,
  yTicks,
  xLabel = 'x',
  yLabel = 'y',
  axisColor,
  gridColor,
  ariaLabel = 'Coordinate plane',
}) => {
  const theme = useVideoTheme();
  const resolvedAxisColor = axisColor ?? theme.colors.axis;
  const resolvedGridColor = gridColor ?? theme.colors.grid;
  const padLeft = padding?.left ?? 88;
  const padRight = padding?.right ?? 64;
  const padTop = padding?.top ?? 54;
  const padBottom = padding?.bottom ?? 72;

  const plotBounds = useMemo(
    () => ({
      left: padLeft,
      right: width - padRight,
      top: padTop,
      bottom: height - padBottom,
    }),
    [padLeft, padRight, padTop, padBottom, width, height]
  );

  const contextValue = useMemo<CoordinateContextValue>(() => {
    const toSvgX = (x: number) => mapDomainToSvg(x, xDomain, [plotBounds.left, plotBounds.right]);
    const toSvgY = (y: number) => mapDomainToSvg(y, yDomain, [plotBounds.bottom, plotBounds.top]);
    return {
      xDomain,
      yDomain,
      viewBoxWidth: width,
      viewBoxHeight: height,
      plotBounds,
      toSvgX,
      toSvgY,
    };
  }, [xDomain, yDomain, width, height, plotBounds]);

  const {toSvgX, toSvgY} = contextValue;
  const resolvedXTicks = xTicks ?? buildAutoTicks(xDomain);
  const resolvedYTicks = yTicks ?? buildAutoTicks(yDomain);

  // Clamp axis lines inside plot bounds if 0 is outside domain
  const originSvgX = Math.min(plotBounds.right, Math.max(plotBounds.left, toSvgX(0)));
  const originSvgY = Math.min(plotBounds.bottom, Math.max(plotBounds.top, toSvgY(0)));
  const hasOrigin =
    xDomain[0] <= 0 && xDomain[1] >= 0 && yDomain[0] <= 0 && yDomain[1] >= 0;

  return (
    <CoordinateContext.Provider value={contextValue}>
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
        {/* Grid lines */}
        {showGrid &&
          resolvedXTicks.map((tx) => (
            <line
              key={`gx-${tx}`}
              x1={toSvgX(tx)}
              y1={plotBounds.top}
              x2={toSvgX(tx)}
              y2={plotBounds.bottom}
              stroke={resolvedGridColor}
              strokeWidth={2}
            />
          ))}
        {showGrid &&
          resolvedYTicks.map((ty) => (
            <line
              key={`gy-${ty}`}
              x1={plotBounds.left}
              y1={toSvgY(ty)}
              x2={plotBounds.right}
              y2={toSvgY(ty)}
              stroke={resolvedGridColor}
              strokeWidth={2}
            />
          ))}

        {/* Layers rendered below axes (such as ShadedArea) or curves */}
        {children}

        {/* X and Y Axes */}
        <line
          x1={plotBounds.left}
          y1={originSvgY}
          x2={plotBounds.right}
          y2={originSvgY}
          stroke={resolvedAxisColor}
          strokeWidth={3}
        />
        <line
          x1={originSvgX}
          y1={plotBounds.bottom}
          x2={originSvgX}
          y2={plotBounds.top}
          stroke={resolvedAxisColor}
          strokeWidth={3}
        />

        {/* X ticks */}
        {resolvedXTicks.map((tx) => (
          <g key={`tx-${tx}`}>
            <line
              x1={toSvgX(tx)}
              y1={originSvgY - 7}
              x2={toSvgX(tx)}
              y2={originSvgY + 7}
              stroke={resolvedAxisColor}
              strokeWidth={2}
            />
            <SvgLatex
              latex={String(tx)}
              x={toSvgX(tx)}
              y={originSvgY + 26}
              fontSize={22}
              color={resolvedAxisColor}
              anchor="center"
              boxWidth={64}
              boxHeight={36}
            />
          </g>
        ))}

        {/* Y ticks */}
        {resolvedYTicks.map((ty) => (
          <g key={`ty-${ty}`}>
            <line
              x1={originSvgX - 7}
              y1={toSvgY(ty)}
              x2={originSvgX + 7}
              y2={toSvgY(ty)}
              stroke={resolvedAxisColor}
              strokeWidth={2}
            />
            <SvgLatex
              latex={String(ty)}
              x={originSvgX - 18}
              y={toSvgY(ty)}
              fontSize={22}
              color={resolvedAxisColor}
              anchor="end"
              boxWidth={64}
              boxHeight={36}
            />
          </g>
        ))}

        {hasOrigin && (
          <SvgLatex
            latex="0"
            x={originSvgX - 16}
            y={originSvgY + 24}
            fontSize={22}
            color={resolvedAxisColor}
            anchor="end"
            boxWidth={48}
            boxHeight={36}
          />
        )}

        <SvgLatex
          latex={xLabel}
          x={plotBounds.right + 16}
          y={originSvgY}
          fontSize={24}
          color={theme.colors.textMuted}
          anchor="start"
          boxWidth={80}
          boxHeight={40}
        />
        <SvgLatex
          latex={yLabel}
          x={originSvgX}
          y={plotBounds.top - 24}
          fontSize={24}
          color={theme.colors.textMuted}
          anchor="center"
          boxWidth={80}
          boxHeight={40}
        />
      </svg>
    </CoordinateContext.Provider>
  );
};
