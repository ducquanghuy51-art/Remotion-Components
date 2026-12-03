import React from 'react';
import {spring} from 'remotion';
import {ClipWipe, Fade, Latex, useSafeFrame, useSafeVideoConfig, useVideoTheme} from '@lib/core';

export interface ReactionSpecies {
  coeff?: string;
  latex: string;
}

export interface ReactionEquationProps {
  reactants: ReactionSpecies[];
  products: ReactionSpecies[];
  conditionLatex?: string;
  showBalancing?: boolean;
  fontSize?: number;
  accentColor?: string;
  delayFrames?: number;
  style?: React.CSSProperties;
}

export const ReactionEquation: React.FC<ReactionEquationProps> = ({
  reactants,
  products,
  conditionLatex,
  showBalancing = false,
  fontSize = 52,
  accentColor,
  delayFrames = 0,
  style,
}) => {
  const theme = useVideoTheme();
  const resolvedAccent = accentColor ?? theme.colors.accent;
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();

  const localFrame = Math.max(0, frame - delayFrames);
  const coeffScale = showBalancing
    ? spring({
        frame: Math.max(0, localFrame - 24),
        fps,
        config: {damping: 14, stiffness: 150},
      })
    : 1;

  const rowStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: 22,
    fontFamily: theme.typography.fontFamily,
    ...style,
  };

  const renderSpeciesList = (items: ReactionSpecies[], prefix: string) =>
    items.map((item, idx) => (
      <React.Fragment key={`${prefix}-${idx}`}>
        {idx > 0 && (
          <Latex
            latex="+"
            fontSize={fontSize * 0.85}
            color={theme.colors.textMuted}
          />
        )}
        <span style={{display: 'inline-flex', alignItems: 'baseline', gap: 6}}>
          {item.coeff && (
            <span
              style={{
                display: 'inline-block',
                transform: `scale(${(0.85 + 0.15 * coeffScale).toFixed(3)})`,
              }}
            >
              <Latex
                latex={item.coeff}
                fontSize={fontSize}
                color={showBalancing ? resolvedAccent : theme.colors.textPrimary}
              />
            </span>
          )}
          <Latex
            latex={item.latex}
            fontSize={fontSize}
            color={theme.colors.textPrimary}
          />
        </span>
      </React.Fragment>
    ));

  return (
    <Fade delayFrames={delayFrames} inFrames={16}>
      <div style={rowStyle}>
        {renderSpeciesList(reactants, 'r')}

        {/* Reaction arrow with optional condition above */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 6,
            margin: '0 8px',
          }}
        >
          {conditionLatex && (
            <Fade delayFrames={delayFrames + 14} inFrames={14}>
              <Latex
                latex={conditionLatex}
                fontSize={Math.round(fontSize * 0.55)}
                color={theme.colors.warning}
              />
            </Fade>
          )}
          <ClipWipe direction="ltr" delayFrames={delayFrames + 10} durationFrames={22}>
            <svg width={110} height={28} viewBox="0 0 110 28" aria-label="Reaction arrow">
              <line
                x1={4}
                y1={14}
                x2={94}
                y2={14}
                stroke={resolvedAccent}
                strokeWidth={4}
                strokeLinecap="round"
              />
              <polygon points="106,14 88,5 88,23" fill={resolvedAccent} />
            </svg>
          </ClipWipe>
        </div>

        {renderSpeciesList(products, 'p')}
      </div>
    </Fade>
  );
};
