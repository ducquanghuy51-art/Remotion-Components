import React from 'react';
import {interpolate} from 'remotion';
import {SvgLatex, useSafeFrame, useSvgId, useVideoTheme} from '@lib/core';

export type VariationYPosition = 'top' | 'middle' | 'bottom';

export interface VariationColumnNode {
  x: string;
  derivativeMark?: '0' | 'double-bar' | 'none';
  yPosition?: VariationYPosition;
  yValue?: string;
  yLeft?: string;
  yRight?: string;
  yLeftPosition?: VariationYPosition;
  yRightPosition?: VariationYPosition;
  yDoubleBar?: boolean;
}

export interface VariationInterval {
  sign: '+' | '-' | 'none';
  trend: 'up' | 'down' | 'flat';
  shadeForbidden?: boolean;
}

export interface VariationTableProps {
  variableLabel?: string;
  derivativeLabel?: string;
  functionLabel?: string;
  nodes: VariationColumnNode[];
  intervals: VariationInterval[];
  width?: number;
  headerColWidth?: number;
  rowHeights?: [number, number, number];
  highlightColumn?: number;
  colorSigns?: boolean;
  revealMode?: 'all' | 'sequential';
  delayFrames?: number;
  stepFrames?: number;
  style?: React.CSSProperties;
}

const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));

const phaseProgress = (localFrame: number, startPhase: number, stepFrames: number): number => {
  if (stepFrames <= 0) {
    return localFrame >= 0 ? 1 : 0;
  }
  return interpolate(localFrame, [startPhase * stepFrames, (startPhase + 1) * stepFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
};

export const VariationTable: React.FC<VariationTableProps> = ({
  variableLabel = 'x',
  derivativeLabel = "y'",
  functionLabel = 'y',
  nodes,
  intervals,
  width = 980,
  headerColWidth = 96,
  rowHeights = [64, 64, 168],
  highlightColumn,
  colorSigns = true,
  revealMode = 'sequential',
  delayFrames = 0,
  stepFrames = 16,
  style,
}) => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();
  const hatchId = useSvgId('bbt-forbidden');

  const [h1, h2, h3] = rowHeights;
  const totalHeight = h1 + h2 + h3;
  const r1Top = 0;
  const r2Top = h1;
  const r3Top = h1 + h2;
  const r3Bottom = totalHeight;

  const r1Mid = r1Top + h1 / 2;
  const r2Mid = r2Top + h2 / 2;

  const yAnchors: Record<VariationYPosition, number> = {
    top: r3Top + 34,
    middle: r3Top + h3 / 2,
    bottom: r3Bottom - 34,
  };

  const dataLeft = headerColWidth;
  const dataRight = width;
  const dataWidth = Math.max(120, dataRight - dataLeft);
  const edgePad = Math.min(60, dataWidth * 0.1);

  const nodeCount = Math.max(2, nodes.length);
  const nodeXs = nodes.map((_, i) => {
    if (nodeCount === 1) {
      return dataLeft + dataWidth / 2;
    }
    return dataLeft + edgePad + ((dataWidth - 2 * edgePad) * i) / (nodeCount - 1);
  });

  const localFrame = frame - delayFrames;
  const isSeq = revealMode === 'sequential';

  const frameProgress = isSeq
    ? phaseProgress(localFrame, 0, stepFrames)
    : phaseProgress(localFrame, 0, Math.max(10, stepFrames));
  const xProgress = isSeq ? phaseProgress(localFrame, 1, stepFrames) : frameProgress;
  const markProgress = isSeq ? phaseProgress(localFrame, 2, stepFrames) : frameProgress;
  const signProgress = isSeq ? phaseProgress(localFrame, 3, stepFrames) : frameProgress;

  const borderStroke = theme.colors.axis;
  const bgFill = theme.colors.surface;

  const inferStartPos = (node: VariationColumnNode, trend: VariationInterval['trend']): VariationYPosition => {
    if (node.yRightPosition) {
      return node.yRightPosition;
    }
    if (node.yPosition) {
      return node.yPosition;
    }
    if (trend === 'up') {
      return 'bottom';
    }
    if (trend === 'down') {
      return 'top';
    }
    return 'middle';
  };

  const inferEndPos = (node: VariationColumnNode, trend: VariationInterval['trend']): VariationYPosition => {
    if (node.yLeftPosition) {
      return node.yLeftPosition;
    }
    if (node.yPosition) {
      return node.yPosition;
    }
    if (trend === 'up') {
      return 'top';
    }
    if (trend === 'down') {
      return 'bottom';
    }
    return 'middle';
  };

  return (
    <svg
      width={width}
      height={totalHeight}
      viewBox={`0 0 ${width} ${totalHeight}`}
      aria-label="Variation table"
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
          width={12}
          height={12}
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <line
            x1={0}
            y1={0}
            x2={0}
            y2={12}
            stroke={theme.colors.textMuted}
            strokeWidth={2}
            strokeOpacity={0.35}
          />
        </pattern>
      </defs>

      {/* Outer frame & background */}
      <g opacity={frameProgress}>
        <rect
          x={1}
          y={1}
          width={width - 2}
          height={totalHeight - 2}
          rx={8}
          fill={bgFill}
          stroke={borderStroke}
          strokeWidth={2}
        />

        {/* Highlight column */}
        {highlightColumn !== undefined &&
          highlightColumn >= 0 &&
          highlightColumn < nodeXs.length && (
            <rect
              x={nodeXs[highlightColumn] - 38}
              y={2}
              width={76}
              height={totalHeight - 4}
              fill={theme.colors.accentSoft}
              opacity={0.7}
            />
          )}

        {/* Row & column dividers */}
        <line x1={headerColWidth} y1={1} x2={headerColWidth} y2={totalHeight - 1} stroke={borderStroke} strokeWidth={2} />
        <line x1={1} y1={r2Top} x2={width - 1} y2={r2Top} stroke={borderStroke} strokeWidth={2} />
        <line x1={1} y1={r3Top} x2={width - 1} y2={r3Top} stroke={borderStroke} strokeWidth={2} />

        {/* Left headers */}
        <SvgLatex latex={variableLabel} x={headerColWidth / 2} y={r1Mid} fontSize={26} color={theme.colors.textPrimary} boxWidth={72} boxHeight={40} />
        <SvgLatex latex={derivativeLabel} x={headerColWidth / 2} y={r2Mid} fontSize={26} color={theme.colors.textPrimary} boxWidth={72} boxHeight={40} />
        <SvgLatex latex={functionLabel} x={headerColWidth / 2} y={r3Top + h3 / 2} fontSize={26} color={theme.colors.textPrimary} boxWidth={72} boxHeight={40} />
      </g>

      {/* Forbidden shaded intervals across y' and y */}
      {intervals.map((iv, i) => {
        if (!iv.shadeForbidden || i + 1 >= nodeXs.length) {
          return null;
        }
        const leftX = nodeXs[i] + 5;
        const rightX = nodeXs[i + 1] - 5;
        const spanW = Math.max(0, rightX - leftX);
        return (
          <rect
            key={`forbid-${i}`}
            x={leftX}
            y={r2Top + 2}
            width={spanW}
            height={h2 + h3 - 4}
            fill={`url(#${hatchId})`}
            opacity={signProgress}
          />
        );
      })}

      {/* Row 1: x nodes */}
      {nodes.map((node, i) => {
        const nodeStagger = isSeq
          ? clamp01((xProgress * nodeCount - i * 0.55) / 0.65)
          : xProgress;
        return (
          <SvgLatex
            key={`x-${i}`}
            latex={node.x}
            x={nodeXs[i]}
            y={r1Mid}
            fontSize={25}
            color={theme.colors.textPrimary}
            opacity={nodeStagger}
            boxWidth={110}
            boxHeight={44}
          />
        );
      })}

      {/* Row 2: derivative marks (0 or ||) and double bars in y */}
      {nodes.map((node, i) => {
        const mark = node.derivativeMark ?? 'none';
        const hasYDoubleBar = node.yDoubleBar ?? mark === 'double-bar';
        if (mark === 'none' && !hasYDoubleBar) {
          return null;
        }
        const x = nodeXs[i];
        return (
          <g key={`mark-${i}`} opacity={markProgress}>
            {mark === '0' && (
              <SvgLatex
                latex="0"
                x={x}
                y={r2Mid}
                fontSize={24}
                color={theme.colors.textPrimary}
                boxWidth={48}
                boxHeight={40}
              />
            )}
            {mark === 'double-bar' && (
              <>
                <line x1={x - 4} y1={r2Top + 4} x2={x - 4} y2={hasYDoubleBar ? r3Bottom - 4 : r3Top - 4} stroke={theme.colors.axis} strokeWidth={2.2} />
                <line x1={x + 4} y1={r2Top + 4} x2={x + 4} y2={hasYDoubleBar ? r3Bottom - 4 : r3Top - 4} stroke={theme.colors.axis} strokeWidth={2.2} />
              </>
            )}
            {mark !== 'double-bar' && hasYDoubleBar && (
              <>
                <line x1={x - 4} y1={r3Top + 4} x2={x - 4} y2={r3Bottom - 4} stroke={theme.colors.axis} strokeWidth={2.2} />
                <line x1={x + 4} y1={r3Top + 4} x2={x + 4} y2={r3Bottom - 4} stroke={theme.colors.axis} strokeWidth={2.2} />
              </>
            )}
          </g>
        );
      })}

      {/* Row 2: + / - signs */}
      {intervals.map((iv, i) => {
        if (iv.sign === 'none' || iv.shadeForbidden || i + 1 >= nodeXs.length) {
          return null;
        }
        const midX = (nodeXs[i] + nodeXs[i + 1]) / 2;
        const signColor = colorSigns
          ? iv.sign === '+'
            ? theme.colors.success
            : theme.colors.danger
          : theme.colors.textPrimary;
        const p = isSeq
          ? clamp01((signProgress * intervals.length - i * 0.5) / 0.65)
          : signProgress;
        return (
          <SvgLatex
            key={`sign-${i}`}
            latex={iv.sign}
            x={midX}
            y={r2Mid}
            fontSize={28}
            color={signColor}
            opacity={p}
            boxWidth={48}
            boxHeight={40}
          />
        );
      })}

      {/* Row 3: y values */}
      {nodes.map((node, i) => {
        const yValProgress = isSeq ? phaseProgress(localFrame, 4 + i * 0.65, stepFrames) : frameProgress;
        const x = nodeXs[i];
        const hasSplitLimits = Boolean(node.yLeft || node.yRight);
        const posMain = node.yPosition ?? 'middle';
        const posLeft = node.yLeftPosition ?? node.yPosition ?? 'top';
        const posRight = node.yRightPosition ?? node.yPosition ?? 'bottom';

        return (
          <g key={`yval-${i}`} opacity={yValProgress}>
            {!hasSplitLimits && node.yValue && (
              <SvgLatex
                latex={node.yValue}
                x={x}
                y={yAnchors[posMain]}
                fontSize={25}
                color={
                  highlightColumn === i ? theme.colors.accent : theme.colors.textPrimary
                }
                boxWidth={110}
                boxHeight={44}
                halo={bgFill}
              />
            )}
            {node.yLeft && (
              <SvgLatex
                latex={node.yLeft}
                x={x - 14}
                y={yAnchors[posLeft]}
                fontSize={23}
                color={theme.colors.textPrimary}
                anchor="end"
                boxWidth={90}
                boxHeight={40}
                halo={bgFill}
              />
            )}
            {node.yRight && (
              <SvgLatex
                latex={node.yRight}
                x={x + 14}
                y={yAnchors[posRight]}
                fontSize={23}
                color={theme.colors.textPrimary}
                anchor="start"
                boxWidth={90}
                boxHeight={40}
                halo={bgFill}
              />
            )}
          </g>
        );
      })}

      {/* Row 3: Trend arrows */}
      {intervals.map((iv, i) => {
        if (iv.shadeForbidden || i + 1 >= nodeXs.length) {
          return null;
        }
        const leftNode = nodes[i];
        const rightNode = nodes[i + 1];
        const leftHasSplit = Boolean(leftNode.yRight);
        const rightHasSplit = Boolean(rightNode.yLeft);

        const padL = leftHasSplit ? 74 : 42;
        const padR = rightHasSplit ? 74 : 42;
        const sx = nodeXs[i] + padL;
        const ex = nodeXs[i + 1] - padR;
        if (ex <= sx + 10) {
          return null;
        }

        const startPos = inferStartPos(leftNode, iv.trend);
        const endPos = inferEndPos(rightNode, iv.trend);
        const sy = yAnchors[startPos];
        const ey = yAnchors[endPos];

        const arrowProgress = isSeq
          ? phaseProgress(localFrame, 4.2 + i * 0.75, stepFrames)
          : frameProgress;

        if (arrowProgress <= 0.01) {
          return null;
        }

        const curX = sx + (ex - sx) * arrowProgress;
        const curY = sy + (ey - sy) * arrowProgress;
        const angle = Math.atan2(ey - sy, ex - sx);
        const headSize = 12;
        const tipLeftX = curX - headSize * Math.cos(angle - Math.PI / 6);
        const tipLeftY = curY - headSize * Math.sin(angle - Math.PI / 6);
        const tipRightX = curX - headSize * Math.cos(angle + Math.PI / 6);
        const tipRightY = curY - headSize * Math.sin(angle + Math.PI / 6);

        const arrowColor =
          iv.trend === 'up'
            ? theme.colors.accent
            : iv.trend === 'down'
              ? theme.colors.warning
              : theme.colors.textSecondary;

        return (
          <g key={`arrow-${i}`} opacity={Math.min(1, arrowProgress * 2)}>
            <line
              x1={sx}
              y1={sy}
              x2={curX}
              y2={curY}
              stroke={arrowColor}
              strokeWidth={3.2}
              strokeLinecap="round"
            />
            <polygon
              points={`${curX},${curY} ${tipLeftX},${tipLeftY} ${tipRightX},${tipRightY}`}
              fill={arrowColor}
            />
          </g>
        );
      })}
    </svg>
  );
};
