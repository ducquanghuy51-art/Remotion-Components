import React, {useId, useMemo} from 'react';
import {spring} from 'remotion';
import {SvgLatex, useSafeFrame, useSafeVideoConfig, useVideoTheme} from '@lib/core';

export type HeatmapColorScale =
  | 'sequential'
  | 'diverging'
  | 'confusion'
  | {lowColor: string; midColor?: string; highColor: string};

export interface HeatmapAxisItem {
  label: string;
  labelLatex?: string;
}

export interface HeatmapHighlightCell {
  row: number;
  col: number;
  color?: string;
}

export interface HeatmapMatrixProps {
  values: Array<Array<number | null>>;
  rowLabels: Array<string | HeatmapAxisItem>;
  colLabels: Array<string | HeatmapAxisItem>;
  colorScale?: HeatmapColorScale;
  minValue?: number;
  maxValue?: number;
  title?: string;
  xAxisTitle?: string;
  yAxisTitle?: string;
  showValues?: boolean;
  showColorbar?: boolean;
  decimalPlaces?: number;
  unit?: string;
  nullLabel?: string;
  highlightCells?: HeatmapHighlightCell[];
  width?: number;
  height?: number;
  staggerFrames?: number;
  delayFrames?: number;
  ariaLabel?: string;
}

const parseHexRgb = (hex: string): [number, number, number] | null => {
  const clean = hex.trim().replace('#', '');
  if (clean.length === 3) {
    const r = parseInt(clean[0] + clean[0], 16);
    const g = parseInt(clean[1] + clean[1], 16);
    const b = parseInt(clean[2] + clean[2], 16);
    return [r, g, b];
  }
  if (clean.length === 6) {
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    return [r, g, b];
  }
  return null;
};

const lerpColor = (c1: string, c2: string, t: number): string => {
  const clamped = Math.max(0, Math.min(1, t));
  const a = parseHexRgb(c1);
  const b = parseHexRgb(c2);
  if (!a || !b) return c2;
  const r = Math.round(a[0] + (b[0] - a[0]) * clamped);
  const g = Math.round(a[1] + (b[1] - a[1]) * clamped);
  const bl = Math.round(a[2] + (b[2] - a[2]) * clamped);
  return `rgb(${r}, ${g}, ${bl})`;
};

const isBrightRgb = (colorStr: string): boolean => {
  const hex = parseHexRgb(colorStr);
  let rgb = hex;
  if (!rgb) {
    const m = colorStr.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/);
    if (m) rgb = [Number(m[1]), Number(m[2]), Number(m[3])];
  }
  if (!rgb) return false;
  const lum = (0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2]) / 255;
  return lum > 0.6;
};

const normalizeAxisItem = (item: string | HeatmapAxisItem): HeatmapAxisItem =>
  typeof item === 'string' ? {label: item} : item;

const formatCellNumber = (v: number, decimals?: number): string => {
  if (!Number.isFinite(v)) return '—';
  if (decimals !== undefined) return v.toFixed(decimals);
  return Number.isInteger(v) ? String(v) : String(Number(v.toFixed(2)));
};

export const HeatmapMatrix: React.FC<HeatmapMatrixProps> = ({
  values,
  rowLabels,
  colLabels,
  colorScale = 'sequential',
  minValue,
  maxValue,
  title,
  xAxisTitle,
  yAxisTitle,
  showValues = true,
  showColorbar = true,
  decimalPlaces,
  unit = '',
  nullLabel = '—',
  highlightCells,
  width = 1040,
  height = 660,
  staggerFrames = 2,
  delayFrames = 0,
  ariaLabel = '2D heatmap and confusion matrix',
}) => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();

  const numRows = Math.max(1, rowLabels.length, values.length);
  const numCols = Math.max(1, colLabels.length, ...(values.map((r) => r.length)));

  const {resolvedMin, resolvedMax, resolvedDecimals} = useMemo(() => {
    const nums: number[] = [];
    for (const row of values) {
      for (const v of row) {
        if (v !== null && Number.isFinite(v)) nums.push(v);
      }
    }
    const rawMin = nums.length > 0 ? Math.min(...nums) : 0;
    const rawMax = nums.length > 0 ? Math.max(...nums) : 1;
    const hasDecimal = nums.some((v) => !Number.isInteger(v));

    if (colorScale === 'diverging' && minValue === undefined && maxValue === undefined) {
      const absMax = Math.max(1e-6, Math.abs(rawMin), Math.abs(rawMax));
      return {
        resolvedMin: -absMax,
        resolvedMax: absMax,
        resolvedDecimals: decimalPlaces ?? (hasDecimal ? 2 : 0),
      };
    }

    const rMin = minValue ?? (colorScale === 'confusion' || rawMin >= 0 ? Math.min(0, rawMin) : rawMin);
    const rMax = maxValue ?? (rawMax > rMin ? rawMax : rMin + 1);
    return {
      resolvedMin: rMin,
      resolvedMax: rMax,
      resolvedDecimals: decimalPlaces ?? (hasDecimal ? 2 : 0),
    };
  }, [values, colorScale, minValue, maxValue, decimalPlaces]);

  const palette = useMemo(() => {
    const baseSurface = theme.mode === 'dark' ? '#1e293b' : '#f1f5f9';
    if (typeof colorScale === 'object') {
      return {
        low: colorScale.lowColor,
        mid: colorScale.midColor ?? baseSurface,
        high: colorScale.highColor,
      };
    }
    if (colorScale === 'diverging') {
      return {
        low: theme.colors.danger,
        mid: baseSurface,
        high: theme.colors.accent,
      };
    }
    if (colorScale === 'confusion') {
      return {
        low: baseSurface,
        mid: baseSurface,
        high: theme.colors.success,
        offDiagHigh: theme.colors.danger,
      };
    }
    return {
      low: baseSurface,
      mid: baseSurface,
      high: theme.colors.accent,
    };
  }, [colorScale, theme.mode, theme.colors]);

  const getCellFill = (val: number | null, r: number, c: number): string => {
    if (val === null || !Number.isFinite(val)) {
      return theme.mode === 'dark' ? '#0f172a' : '#e2e8f0';
    }
    if (colorScale === 'confusion') {
      const norm = (val - resolvedMin) / Math.max(1e-6, resolvedMax - resolvedMin);
      const t = Math.max(0.08, Math.min(1, norm));
      return r === c
        ? lerpColor(palette.low, palette.high, t)
        : lerpColor(palette.low, palette.offDiagHigh ?? theme.colors.danger, norm * 0.85);
    }
    if (colorScale === 'diverging' || (typeof colorScale === 'object' && colorScale.midColor)) {
      const mid = (resolvedMin + resolvedMax) / 2;
      if (val >= mid) {
        const t = (val - mid) / Math.max(1e-6, resolvedMax - mid);
        return lerpColor(palette.mid, palette.high, t);
      }
      const t = (mid - val) / Math.max(1e-6, mid - resolvedMin);
      return lerpColor(palette.mid, palette.low, t);
    }
    const t = (val - resolvedMin) / Math.max(1e-6, resolvedMax - resolvedMin);
    return lerpColor(palette.low, palette.high, t);
  };

  const hasTitle = Boolean(title);
  const padTop = (hasTitle ? 60 : 28) + (xAxisTitle ? 38 : 10) + 46;
  const padLeft = (yAxisTitle ? 56 : 24) + 132;
  const padRight = showColorbar ? 108 : 36;
  const padBottom = 34;

  const gridW = Math.max(120, width - padLeft - padRight);
  const gridH = Math.max(120, height - padTop - padBottom);
  const cellW = gridW / numCols;
  const cellH = gridH / numRows;

  const parsedRows = rowLabels.map(normalizeAxisItem);
  const parsedCols = colLabels.map(normalizeAxisItem);
  const rawId = useId();
  const gradId = `hm-grad-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;

  return (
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
      <defs>
        <linearGradient id={gradId} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor={palette.low} />
          {(colorScale === 'diverging' || (typeof colorScale === 'object' && colorScale.midColor)) && (
            <stop offset="50%" stopColor={palette.mid} />
          )}
          <stop offset="100%" stopColor={palette.high} />
        </linearGradient>
      </defs>

      {title && (
        <text
          x={width / 2}
          y={36}
          fill={theme.colors.textPrimary}
          fontSize={26}
          fontWeight={700}
          textAnchor="middle"
        >
          {title}
        </text>
      )}

      {xAxisTitle && (
        <text
          x={padLeft + gridW / 2}
          y={hasTitle ? 72 : 34}
          fill={theme.colors.textSecondary}
          fontSize={19}
          fontWeight={700}
          textAnchor="middle"
        >
          {xAxisTitle}
        </text>
      )}

      {yAxisTitle && (
        <text
          x={32}
          y={padTop + gridH / 2}
          fill={theme.colors.textSecondary}
          fontSize={19}
          fontWeight={700}
          textAnchor="middle"
          transform={`rotate(-90 32 ${padTop + gridH / 2})`}
        >
          {yAxisTitle}
        </text>
      )}

      {/* Column Headers */}
      {parsedCols.map((col, cIdx) => {
        const cx = padLeft + (cIdx + 0.5) * cellW;
        const cy = padTop - 20;
        return col.labelLatex ? (
          <SvgLatex
            key={`hm-col-${cIdx}`}
            latex={col.labelLatex}
            x={cx}
            y={cy}
            fontSize={18}
            color={theme.colors.textPrimary}
          />
        ) : (
          <text
            key={`hm-col-${cIdx}`}
            x={cx}
            y={cy + 6}
            fill={theme.colors.textPrimary}
            fontSize={18}
            fontWeight={600}
            textAnchor="middle"
          >
            {col.label}
          </text>
        );
      })}

      {/* Row Headers */}
      {parsedRows.map((row, rIdx) => {
        const rx = padLeft - 14;
        const ry = padTop + (rIdx + 0.5) * cellH;
        return row.labelLatex ? (
          <SvgLatex
            key={`hm-row-${rIdx}`}
            latex={row.labelLatex}
            x={rx}
            y={ry}
            fontSize={18}
            anchor="end"
            color={theme.colors.textPrimary}
          />
        ) : (
          <text
            key={`hm-row-${rIdx}`}
            x={rx}
            y={ry + 6}
            fill={theme.colors.textPrimary}
            fontSize={18}
            fontWeight={600}
            textAnchor="end"
          >
            {row.label}
          </text>
        );
      })}

      {/* Heatmap Cells */}
      {Array.from({length: numRows}, (_, rIdx) =>
        Array.from({length: numCols}, (__, cIdx) => {
          const val = values[rIdx]?.[cIdx] ?? null;
          const cellDelay = delayFrames + (rIdx + cIdx) * staggerFrames;
          const pop = Math.max(
            0,
            spring({
              frame: Math.max(0, frame - cellDelay),
              fps,
              config: {damping: 20, stiffness: 150},
            })
          );
          const x = padLeft + cIdx * cellW;
          const y = padTop + rIdx * cellH;
          const fill = getCellFill(val, rIdx, cIdx);
          const textColor =
            val === null
              ? theme.colors.textMuted
              : isBrightRgb(fill)
                ? '#0f172a'
                : '#f8fafc';
          const hl = highlightCells?.find((h) => h.row === rIdx && h.col === cIdx);
          const cellFontSize = Math.max(15, Math.min(24, Math.round(Math.min(cellW, cellH) * 0.28)));

          return (
            <g key={`hm-cell-${rIdx}-${cIdx}`} opacity={Math.min(1, pop * 1.4)}>
              <rect
                x={x + 2}
                y={y + 2}
                width={Math.max(4, cellW - 4)}
                height={Math.max(4, cellH - 4)}
                rx={8}
                fill={fill}
                stroke={hl ? (hl.color ?? theme.colors.warning) : theme.colors.borderSubtle}
                strokeWidth={hl ? 3.5 : 1.5}
              />
              {showValues && (
                <text
                  x={x + cellW / 2}
                  y={y + cellH / 2 + cellFontSize * 0.34}
                  fill={textColor}
                  fontSize={cellFontSize}
                  fontWeight={700}
                  textAnchor="middle"
                  style={{fontVariantNumeric: 'tabular-nums'}}
                >
                  {val === null ? nullLabel : `${formatCellNumber(val, resolvedDecimals)}${unit}`}
                </text>
              )}
            </g>
          );
        })
      )}

      {/* Colorbar Scale */}
      {showColorbar && (
        <g transform={`translate(${padLeft + gridW + 26}, ${padTop})`}>
          <rect
            x={0}
            y={0}
            width={20}
            height={gridH}
            rx={6}
            fill={`url(#${gradId})`}
            stroke={theme.colors.border}
            strokeWidth={1.5}
          />
          <text
            x={28}
            y={14}
            fill={theme.colors.textSecondary}
            fontSize={16}
            fontWeight={600}
            style={{fontVariantNumeric: 'tabular-nums'}}
          >
            {formatCellNumber(resolvedMax, resolvedDecimals)}
            {unit}
          </text>
          {(colorScale === 'diverging' || (typeof colorScale === 'object' && colorScale.midColor)) && (
            <text
              x={28}
              y={gridH / 2 + 5}
              fill={theme.colors.textMuted}
              fontSize={16}
              style={{fontVariantNumeric: 'tabular-nums'}}
            >
              {formatCellNumber((resolvedMin + resolvedMax) / 2, resolvedDecimals)}
            </text>
          )}
          <text
            x={28}
            y={gridH - 2}
            fill={theme.colors.textSecondary}
            fontSize={16}
            fontWeight={600}
            style={{fontVariantNumeric: 'tabular-nums'}}
          >
            {formatCellNumber(resolvedMin, resolvedDecimals)}
            {unit}
          </text>
        </g>
      )}
    </svg>
  );
};
