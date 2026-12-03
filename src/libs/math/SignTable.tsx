import React from 'react';
import {interpolate} from 'remotion';
import {SvgLatex, useSafeFrame, useSvgId, useVideoTheme} from '@lib/core';

export type SignMark = '0' | 'double-bar' | '|' | 'none' | '';
export type SignIntervalValue = '+' | '-' | 'forbidden' | 'none';

export interface SignTableRow {
  label: string;
  marks: SignMark[];
  signs: SignIntervalValue[];
}

export interface SignTableProps {
  variableLabel?: string;
  xValues: string[];
  rows: SignTableRow[];
  highlightRow?: number;
  highlightSigns?: '+' | '-';
  width?: number;
  headerColWidth?: number;
  rowHeight?: number;
  colorSigns?: boolean;
  delayFrames?: number;
  /** Stagger interval between rows in frames. */
  staggerFrames?: number;
  /** @deprecated Use `staggerFrames` instead. */
  rowStaggerFrames?: number;
  style?: React.CSSProperties;
}

const resolveMarkAt = (marks: SignMark[], nodeIdx: number, nodeCount: number): SignMark => {
  if (marks.length === nodeCount) {
    return marks[nodeIdx] ?? 'none';
  }
  // Ergonomic shorthand: caller only provides marks for interior critical points (length = nodeCount - 2)
  if (marks.length === Math.max(0, nodeCount - 2)) {
    if (nodeIdx === 0 || nodeIdx === nodeCount - 1) {
      return 'none';
    }
    return marks[nodeIdx - 1] ?? 'none';
  }
  return marks[nodeIdx] ?? 'none';
};

export const SignTable: React.FC<SignTableProps> = ({
  variableLabel = 'x',
  xValues,
  rows,
  highlightRow,
  highlightSigns,
  width = 980,
  headerColWidth = 170,
  rowHeight = 64,
  colorSigns = true,
  delayFrames = 0,
  staggerFrames,
  rowStaggerFrames = 14,
  style,
}) => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();
  const hatchId = useSvgId('sign-forbidden');
  const resolvedStagger = staggerFrames ?? rowStaggerFrames;

  const totalRows = 1 + rows.length;
  const totalHeight = totalRows * rowHeight;
  const dataLeft = headerColWidth;
  const dataWidth = Math.max(160, width - dataLeft);
  const edgePad = Math.min(56, dataWidth * 0.1);
  const nodeCount = Math.max(2, xValues.length);

  const nodeXs = xValues.map((_, i) =>
    dataLeft + edgePad + ((dataWidth - 2 * edgePad) * i) / (nodeCount - 1)
  );

  const headerOpacity = interpolate(frame - delayFrames, [0, 14], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const resolvedHighlightRow =
    highlightRow !== undefined ? highlightRow : highlightSigns ? rows.length - 1 : -1;

  return (
    <svg
      width={width}
      height={totalHeight}
      viewBox={`0 0 ${width} ${totalHeight}`}
      aria-label="Sign table"
      style={{
        display: 'block',
        maxWidth: '100%',
        height: 'auto',
        fontFamily: theme.typography.fontFamily,
        ...style,
      }}
    >
      <defs>
        <pattern
          id={hatchId}
          width={10}
          height={10}
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <line
            x1={0}
            y1={0}
            x2={0}
            y2={10}
            stroke={theme.colors.textMuted}
            strokeWidth={2}
            strokeOpacity={0.35}
          />
        </pattern>
      </defs>

      <g opacity={headerOpacity}>
        <rect
          x={1}
          y={1}
          width={width - 2}
          height={totalHeight - 2}
          rx={8}
          fill={theme.colors.surface}
          stroke={theme.colors.axis}
          strokeWidth={2}
        />

        {/* Header x row */}
        <SvgLatex
          latex={variableLabel}
          x={headerColWidth / 2}
          y={rowHeight / 2}
          fontSize={25}
          color={theme.colors.textPrimary}
          boxWidth={headerColWidth - 20}
          boxHeight={44}
        />

        {xValues.map((val, i) => (
          <SvgLatex
            key={`sx-${i}`}
            latex={val}
            x={nodeXs[i]}
            y={rowHeight / 2}
            fontSize={24}
            color={theme.colors.textPrimary}
            boxWidth={100}
            boxHeight={42}
          />
        ))}
      </g>

      {/* Factor & result rows */}
      {rows.map((row, rowIdx) => {
        const rowTop = (rowIdx + 1) * rowHeight;
        const rowMid = rowTop + rowHeight / 2;
        const rowLocal = frame - (delayFrames + (rowIdx + 1) * resolvedStagger);
        const rowProgress = interpolate(rowLocal, [0, 14], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        const isHighlightedRow = rowIdx === resolvedHighlightRow;

        return (
          <g key={`row-${rowIdx}`} opacity={rowProgress}>
            {isHighlightedRow && (
              <rect
                x={2}
                y={rowTop}
                width={width - 4}
                height={rowHeight - 1}
                fill={theme.colors.surfaceElevated}
              />
            )}

            {/* Highlighted solution intervals */}
            {isHighlightedRow &&
              highlightSigns &&
              row.signs.map((s, ivIdx) => {
                if (s !== highlightSigns || ivIdx + 1 >= nodeXs.length) {
                  return null;
                }
                const x1 = nodeXs[ivIdx];
                const x2 = nodeXs[ivIdx + 1];
                return (
                  <rect
                    key={`sol-${ivIdx}`}
                    x={x1}
                    y={rowTop + 2}
                    width={x2 - x1}
                    height={rowHeight - 4}
                    fill={theme.colors.accentSoft}
                  />
                );
              })}

            {/* Row horizontal divider */}
            <line
              x1={1}
              y1={rowTop}
              x2={width - 1}
              y2={rowTop}
              stroke={theme.colors.axis}
              strokeWidth={isHighlightedRow ? 2.4 : 1.5}
            />

            {/* Factor label */}
            <SvgLatex
              latex={row.label}
              x={headerColWidth / 2}
              y={rowMid}
              fontSize={23}
              color={isHighlightedRow ? theme.colors.accent : theme.colors.textPrimary}
              boxWidth={headerColWidth - 20}
              boxHeight={44}
            />

            {/* Marks at x nodes */}
            {xValues.map((_, i) => {
              const mark = resolveMarkAt(row.marks, i, nodeCount);
              const x = nodeXs[i];
              if (mark === '0') {
                return (
                  <SvgLatex
                    key={`m-${i}`}
                    latex="0"
                    x={x}
                    y={rowMid}
                    fontSize={23}
                    color={theme.colors.textPrimary}
                    boxWidth={40}
                    boxHeight={36}
                  />
                );
              }
              if (mark === 'double-bar') {
                return (
                  <g key={`m-${i}`}>
                    <line x1={x - 3.5} y1={rowTop + 4} x2={x - 3.5} y2={rowTop + rowHeight - 4} stroke={theme.colors.axis} strokeWidth={2} />
                    <line x1={x + 3.5} y1={rowTop + 4} x2={x + 3.5} y2={rowTop + rowHeight - 4} stroke={theme.colors.axis} strokeWidth={2} />
                  </g>
                );
              }
              if (mark === '|') {
                return (
                  <line
                    key={`m-${i}`}
                    x1={x}
                    y1={rowTop + 4}
                    x2={x}
                    y2={rowTop + rowHeight - 4}
                    stroke={theme.colors.axis}
                    strokeWidth={1.5}
                    opacity={0.75}
                  />
                );
              }
              return null;
            })}

            {/* Interval signs */}
            {row.signs.map((s, ivIdx) => {
              if (ivIdx + 1 >= nodeXs.length || s === 'none') {
                return null;
              }
              const x1 = nodeXs[ivIdx];
              const x2 = nodeXs[ivIdx + 1];
              if (s === 'forbidden') {
                return (
                  <rect
                    key={`s-${ivIdx}`}
                    x={x1 + 5}
                    y={rowTop + 2}
                    width={Math.max(0, x2 - x1 - 10)}
                    height={rowHeight - 4}
                    fill={`url(#${hatchId})`}
                  />
                );
              }
              const signColor = colorSigns
                ? s === '+'
                  ? theme.colors.success
                  : theme.colors.danger
                : theme.colors.textPrimary;
              return (
                <SvgLatex
                  key={`s-${ivIdx}`}
                  latex={s}
                  x={(x1 + x2) / 2}
                  y={rowMid}
                  fontSize={26}
                  color={signColor}
                  boxWidth={48}
                  boxHeight={40}
                />
              );
            })}
          </g>
        );
      })}

      {/* Vertical divider separating label column */}
      <line
        x1={headerColWidth}
        y1={1}
        x2={headerColWidth}
        y2={totalHeight - 1}
        stroke={theme.colors.axis}
        strokeWidth={2}
        opacity={headerOpacity}
      />
    </svg>
  );
};
