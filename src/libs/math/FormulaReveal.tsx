import React from 'react';
import {Fade, Latex, SpringSlide, useVideoTheme} from '@lib/core';

export interface FormulaRevealProps {
  latex: string;
  displayMode?: boolean;
  caption?: React.ReactNode;
  delayFrames?: number;
  captionDelayFrames?: number;
  accentColor?: string;
  fontSize?: number;
  style?: React.CSSProperties;
}

export const FormulaReveal: React.FC<FormulaRevealProps> = ({
  latex,
  displayMode = true,
  caption,
  delayFrames = 0,
  captionDelayFrames,
  accentColor,
  fontSize = 60,
  style,
}) => {
  const theme = useVideoTheme();
  const resolvedAccent = accentColor ?? theme.colors.accent;
  const resolvedCaptionDelay = captionDelayFrames ?? delayFrames;

  const containerStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: 20,
    fontFamily: theme.typography.fontFamily,
  };

  const captionStyle: React.CSSProperties = {
    fontSize: 32,
    fontWeight: 500,
    color: theme.colors.textMuted,
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
  };

  return (
    <div style={{...containerStyle, ...style}}>
      {caption && (
        <Fade delayFrames={resolvedCaptionDelay} inFrames={16}>
          <div style={captionStyle}>{caption}</div>
        </Fade>
      )}
      <Fade delayFrames={delayFrames} inFrames={18}>
        <SpringSlide delayFrames={delayFrames} fromY={20} damping={18} stiffness={120}>
          <Latex
            latex={latex}
            displayMode={displayMode}
            fontSize={fontSize}
            color={resolvedAccent}
          />
        </SpringSlide>
      </Fade>
    </div>
  );
};
