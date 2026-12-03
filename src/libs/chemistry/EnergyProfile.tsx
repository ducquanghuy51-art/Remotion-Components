import React, {useMemo} from 'react';
import {interpolate} from 'remotion';
import {computePolylineLength, mapDomainToSvg, Point2D, SvgLatex, useSafeFrame, useVideoTheme} from '@lib/core';

export interface EnergyProfileProps {
  reactantEnergy: number;
  activationPeak: number;
  productEnergy: number;
  width?: number;
  height?: number;
  drawDuration?: number;
  showLabels?: boolean;
  delayFrames?: number;
  curveColor?: string;
}

export const EnergyProfile: React.FC<EnergyProfileProps> = ({
  reactantEnergy,
  activationPeak,
  productEnergy,
  width = 960,
  height = 640,
  drawDuration = 45,
  showLabels = true,
  delayFrames = 0,
  curveColor,
}) => {
  const theme = useVideoTheme();
  const resolvedCurveColor = curveColor ?? theme.colors.accent;
  const frame = useSafeFrame();

  const padLeft = 120;
  const padRight = 70;
  const padTop = 70;
  const padBottom = 90;

  const minE = Math.min(reactantEnergy, productEnergy) - 20;
  const maxE = activationPeak + 20;

  const toX = (u: number) => mapDomainToSvg(u, [0, 1], [padLeft, width - padRight]);
  const toY = (e: number) => mapDomainToSvg(e, [minE, maxE], [height - padBottom, padTop]);

  // Build deterministic smooth energy profile from u in [0, 1]
  const {pathData, length, peakX, peakY} = useMemo(() => {
    const pts: Point2D[] = [];
    const samples = 100;
    const peakCenter = 0.48;
    const sigma = 0.14;

    for (let i = 0; i <= samples; i++) {
      const u = i / samples;
      // Smooth step baseline between reactantEnergy and productEnergy
      const sigmoid = 1 / (1 + Math.exp(-(u - peakCenter) / 0.08));
      const base = reactantEnergy + (productEnergy - reactantEnergy) * sigmoid;
      const baseAtPeak =
        reactantEnergy + (productEnergy - reactantEnergy) * 0.5;
      const bumpHeight = activationPeak - baseAtPeak;
      const bump = bumpHeight * Math.exp(-Math.pow((u - peakCenter) / sigma, 2));
      pts.push({x: toX(u), y: toY(base + bump)});
    }

    const d = pts
      .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${pt.x.toFixed(2)} ${pt.y.toFixed(2)}`)
      .join(' ');

    return {
      pathData: d,
      length: computePolylineLength(pts),
      peakX: toX(peakCenter),
      peakY: toY(activationPeak),
    };
  }, [reactantEnergy, activationPeak, productEnergy, width, height, minE, maxE]);

  const localFrame = frame - delayFrames;
  const curveProgress =
    drawDuration > 0
      ? interpolate(localFrame, [0, drawDuration], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : localFrame >= 0
        ? 1
        : 0;

  const labelOpacity = interpolate(localFrame, [drawDuration, drawDuration + 16], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const yR = toY(reactantEnergy);
  const yP = toY(productEnergy);
  const xStart = toX(0);
  const xEnd = toX(1);

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      aria-label="Reaction energy profile diagram"
      style={{
        display: 'block',
        maxWidth: '100%',
        height: 'auto',
        fontFamily: theme.typography.fontFamily,
      }}
    >
      {/* Axes */}
      <line
        x1={padLeft}
        y1={padTop - 20}
        x2={padLeft}
        y2={height - padBottom}
        stroke={theme.colors.axis}
        strokeWidth={3}
      />
      <line
        x1={padLeft}
        y1={height - padBottom}
        x2={width - padRight + 20}
        y2={height - padBottom}
        stroke={theme.colors.axis}
        strokeWidth={3}
      />

      <SvgLatex
        latex="\text{Potential Energy}"
        x={padLeft - 14}
        y={padTop - 40}
        fontSize={22}
        color={theme.colors.textMuted}
        anchor="start"
        boxWidth={240}
      />
      <SvgLatex
        latex="\text{Reaction Coordinate}"
        x={(xStart + xEnd) / 2}
        y={height - padBottom + 42}
        fontSize={22}
        color={theme.colors.textMuted}
        anchor="center"
        boxWidth={300}
      />

      {/* Reference horizontal energy levels */}
      <line
        x1={xStart}
        y1={yR}
        x2={peakX + 60}
        y2={yR}
        stroke={theme.colors.textMuted}
        strokeWidth={2}
        strokeDasharray="6 6"
        opacity={labelOpacity}
      />
      <line
        x1={peakX - 40}
        y1={peakY}
        x2={peakX + 60}
        y2={peakY}
        stroke={theme.colors.textMuted}
        strokeWidth={2}
        strokeDasharray="6 6"
        opacity={labelOpacity}
      />
      <line
        x1={xStart + (xEnd - xStart) * 0.56}
        y1={yP}
        x2={xEnd}
        y2={yP}
        stroke={theme.colors.textMuted}
        strokeWidth={2}
        strokeDasharray="6 6"
        opacity={labelOpacity}
      />

      {/* Energy curve */}
      <path
        d={pathData}
        fill="none"
        stroke={resolvedCurveColor}
        strokeWidth={5}
        strokeLinecap="round"
        strokeDasharray={length}
        strokeDashoffset={length * (1 - curveProgress)}
      />

      {/* Ea and Delta H annotations */}
      {showLabels && (
        <g opacity={labelOpacity}>
          {/* Ea vertical indicator */}
          <line
            x1={peakX + 36}
            y1={peakY}
            x2={peakX + 36}
            y2={yR}
            stroke={theme.colors.warning}
            strokeWidth={2.5}
          />
          <SvgLatex
            latex="E_a"
            x={peakX + 54}
            y={(peakY + yR) / 2}
            fontSize={26}
            color={theme.colors.warning}
            anchor="start"
          />

          {/* Delta H vertical indicator */}
          <line
            x1={xEnd - 44}
            y1={yR}
            x2={xEnd - 44}
            y2={yP}
            stroke={theme.colors.success}
            strokeWidth={2.5}
          />
          <SvgLatex
            latex="\Delta H"
            x={xEnd - 60}
            y={(yR + yP) / 2}
            fontSize={26}
            color={theme.colors.success}
            anchor="end"
          />

          <SvgLatex
            latex="\text{Reactants}"
            x={xStart + 20}
            y={yR - 26}
            fontSize={22}
            color={theme.colors.textPrimary}
            anchor="start"
          />
          <SvgLatex
            latex="\text{Products}"
            x={xEnd - 16}
            y={yP - 26}
            fontSize={22}
            color={theme.colors.textPrimary}
            anchor="end"
          />
        </g>
      )}
    </svg>
  );
};
