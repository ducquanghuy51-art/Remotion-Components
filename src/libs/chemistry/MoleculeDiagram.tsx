import React from 'react';
import {interpolate, spring} from 'remotion';
import {SvgLatex, useSafeFrame, useSafeVideoConfig, useVideoTheme} from '@lib/core';

export interface MoleculeAtom {
  id: string;
  symbol: string;
  x: number;
  y: number;
  color?: string;
  highlight?: boolean;
  /** Render `symbol` directly as KaTeX LaTeX without `\text{...}` wrapping (e.g. `CH_3`, `NH_4^+`). */
  rawLatex?: boolean;
}

export interface MoleculeBond {
  from: string;
  to: string;
  order?: 1 | 2 | 3;
}

export interface MoleculeDiagramProps {
  atoms: MoleculeAtom[];
  bonds: MoleculeBond[];
  width?: number;
  height?: number;
  atomRadius?: number;
  bondColor?: string;
  backgroundColor?: string;
  delayFrames?: number;
  staggerFrames?: number;
  ariaLabel?: string;
}

export const MoleculeDiagram: React.FC<MoleculeDiagramProps> = ({
  atoms,
  bonds,
  width = 900,
  height = 600,
  atomRadius = 30,
  bondColor,
  backgroundColor,
  delayFrames = 0,
  staggerFrames = 4,
  ariaLabel = '2D molecular structure diagram',
}) => {
  const theme = useVideoTheme();
  const resolvedBondColor = bondColor ?? theme.colors.textSecondary;
  const resolvedBgColor = backgroundColor ?? theme.colors.background;
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();

  const atomMap = new Map<string, MoleculeAtom>();
  for (const atom of atoms) {
    atomMap.set(atom.id, atom);
  }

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
      {/* Render bonds below atoms */}
      {bonds.map((bond, idx) => {
        const a = atomMap.get(bond.from);
        const b = atomMap.get(bond.to);
        if (!a || !b) {
          return null;
        }
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const len = Math.hypot(dx, dy) || 1;
        const nx = -dy / len;
        const ny = dx / len;

        const order = bond.order ?? 1;
        const offsets = order === 1 ? [0] : order === 2 ? [-6, 6] : [-9, 0, 9];

        const bondProgress = interpolate(
          frame - (delayFrames + idx * staggerFrames),
          [0, 14],
          [0, 1],
          {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}
        );

        const ex = a.x + dx * bondProgress;
        const ey = a.y + dy * bondProgress;

        return (
          <g key={`bond-${bond.from}-${bond.to}-${idx}`} opacity={bondProgress > 0 ? 1 : 0}>
            {offsets.map((off, oIdx) => (
              <line
                key={`bline-${oIdx}`}
                x1={a.x + nx * off}
                y1={a.y + ny * off}
                x2={ex + nx * off}
                y2={ey + ny * off}
                stroke={resolvedBondColor}
                strokeWidth={3.5}
                strokeLinecap="round"
              />
            ))}
          </g>
        );
      })}

      {/* Render atoms on top with mask circles */}
      {atoms.map((atom, idx) => {
        const localFrame = Math.max(0, frame - (delayFrames + idx * staggerFrames));
        const scale = spring({
          frame: localFrame,
          fps,
          config: {damping: 16, stiffness: 150},
        });
        const highlightPulse = atom.highlight
          ? 1 + 0.08 * Math.sin((localFrame / fps) * 4)
          : 1;
        const atomColor = atom.color ?? theme.colors.textPrimary;

        return (
          <g
            key={atom.id}
            transform={`translate(${atom.x}, ${atom.y}) scale(${(scale * highlightPulse).toFixed(3)})`}
          >
            {atom.highlight && (
              <circle
                cx={0}
                cy={0}
                r={atomRadius + 10}
                fill={theme.colors.accentSoft}
                stroke={theme.colors.accent}
                strokeWidth={2.5}
              />
            )}
            <circle cx={0} cy={0} r={atomRadius} fill={resolvedBgColor} />
            <SvgLatex
              latex={atom.rawLatex ? atom.symbol : `\\text{${atom.symbol}}`}
              x={0}
              y={0}
              fontSize={28}
              color={atomColor}
              anchor="center"
              boxWidth={atomRadius * 2.4}
              boxHeight={atomRadius * 2}
            />
          </g>
        );
      })}
    </svg>
  );
};
