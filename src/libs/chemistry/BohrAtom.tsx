import React from 'react';
import {spring} from 'remotion';
import {SvgLatex, useSafeFrame, useSafeVideoConfig, useVideoTheme} from '@lib/core';

export interface BohrAtomProps {
  symbol: string;
  protons?: number;
  shells: number[];
  angularSpeed?: number;
  size?: number;
  nucleusColor?: string;
  electronColor?: string;
  delayFrames?: number;
}

export const BohrAtom: React.FC<BohrAtomProps> = ({
  symbol,
  protons,
  shells,
  angularSpeed = 0.85,
  size = 640,
  nucleusColor,
  electronColor,
  delayFrames = 0,
}) => {
  const theme = useVideoTheme();
  const resolvedNucleusColor = nucleusColor ?? theme.colors.accent;
  const resolvedElectronColor = electronColor ?? theme.colors.warning;
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();

  const localFrame = Math.max(0, frame - delayFrames);
  const t = localFrame / fps;
  const cx = size / 2;
  const cy = size / 2;
  const nucleusRadius = Math.max(36, size * 0.085);
  const maxShellRadius = size * 0.44;
  const shellStep =
    shells.length > 0 ? (maxShellRadius - nucleusRadius - 24) / shells.length : 0;

  const enterScale = spring({
    frame: localFrame,
    fps,
    config: {damping: 18, stiffness: 120},
  });

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      aria-label={`Bohr model of ${symbol}`}
      style={{
        display: 'block',
        maxWidth: '100%',
        height: 'auto',
        fontFamily: theme.typography.fontFamily,
      }}
    >
      <g transform={`translate(${cx}, ${cy}) scale(${enterScale.toFixed(3)})`}>
        {/* Electron shells and orbiting electrons */}
        {shells.map((electronCount, sIdx) => {
          const r = nucleusRadius + 24 + (sIdx + 1) * shellStep;
          const speed = angularSpeed / (1 + sIdx * 0.35);
          const direction = sIdx % 2 === 0 ? 1 : -1;

          const electrons: React.ReactNode[] = [];
          for (let eIdx = 0; eIdx < electronCount; eIdx++) {
            const baseAngle = (2 * Math.PI * eIdx) / electronCount;
            const angle = baseAngle + direction * speed * t;
            const ex = r * Math.cos(angle);
            const ey = r * Math.sin(angle);
            electrons.push(
              <g key={`e-${sIdx}-${eIdx}`}>
                <circle cx={ex} cy={ey} r={9} fill={resolvedElectronColor} />
                <circle
                  cx={ex}
                  cy={ey}
                  r={14}
                  fill="none"
                  stroke={resolvedElectronColor}
                  opacity={0.35}
                  strokeWidth={2}
                />
              </g>
            );
          }

          return (
            <g key={`shell-${sIdx}`}>
              <circle
                cx={0}
                cy={0}
                r={r}
                fill="none"
                stroke={theme.colors.border}
                strokeWidth={2}
                strokeDasharray="6 6"
              />
              {electrons}
            </g>
          );
        })}

        {/* Nucleus */}
        <circle cx={0} cy={0} r={nucleusRadius} fill={resolvedNucleusColor} />
        <SvgLatex
          latex={`\\text{${symbol}}`}
          x={0}
          y={protons !== undefined ? -10 : 0}
          fontSize={30}
          color={theme.colors.textOnAccent}
          anchor="center"
          boxWidth={nucleusRadius * 2}
          boxHeight={40}
        />
        {protons !== undefined && (
          <SvgLatex
            latex={`${protons}p^+`}
            x={0}
            y={18}
            fontSize={18}
            color={theme.colors.textOnAccent}
            anchor="center"
            boxWidth={nucleusRadius * 2}
            boxHeight={32}
          />
        )}
      </g>
    </svg>
  );
};
