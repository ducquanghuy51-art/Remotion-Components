import React from 'react';
import {Fade, SpringSlide, useSafeVideoConfig, useVideoTheme} from '@lib/core';

export interface LowerThirdProps {
  heading: string;
  subheading?: string;
  position?: 'bottom-left' | 'bottom-right';
  accentColor?: string;
  delayFrames?: number;
  outFrames?: number;
  totalFrames?: number;
  style?: React.CSSProperties;
}

export const LowerThird: React.FC<LowerThirdProps> = ({
  heading,
  subheading,
  position = 'bottom-left',
  accentColor,
  delayFrames = 0,
  outFrames = 0,
  totalFrames,
  style,
}) => {
  const theme = useVideoTheme();
  const {width, height, durationInFrames} = useSafeVideoConfig();
  const isLeft = position === 'bottom-left';
  const resolvedTotal = totalFrames ?? durationInFrames;
  const resolvedAccent = accentColor ?? theme.colors.accent;

  const anchorStyle: React.CSSProperties = {
    position: 'absolute',
    bottom: Math.round(height * 0.08),
    left: isLeft ? Math.round(width * 0.05) : undefined,
    right: !isLeft ? Math.round(width * 0.05) : undefined,
    fontFamily: theme.typography.fontFamily,
    ...style,
  };

  const cardStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'stretch',
    gap: 18,
    backgroundColor: theme.colors.surfaceOverlay,
    border: `1px solid ${theme.colors.border}`,
    borderRadius: 10,
    padding: '18px 26px',
  };

  const barStyle: React.CSSProperties = {
    width: 5,
    borderRadius: 3,
    backgroundColor: resolvedAccent,
    flexShrink: 0,
  };

  const textStackStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: 4,
    textAlign: isLeft ? 'left' : 'right',
  };

  const headingStyle: React.CSSProperties = {
    fontSize: Math.round(theme.typography.headingSize * 0.607),
    fontWeight: 700,
    color: theme.colors.textPrimary,
    lineHeight: 1.2,
  };

  const subheadingStyle: React.CSSProperties = {
    fontSize: Math.round(theme.typography.bodySize * 0.786),
    fontWeight: 500,
    color: theme.colors.textMuted,
    lineHeight: 1.3,
  };

  return (
    <div style={anchorStyle}>
      <Fade
        delayFrames={delayFrames}
        inFrames={14}
        outFrames={outFrames}
        totalFrames={resolvedTotal}
      >
        <SpringSlide
          delayFrames={delayFrames}
          fromX={isLeft ? -48 : 48}
          fromY={0}
          damping={18}
          stiffness={130}
        >
          <div style={cardStyle}>
            {isLeft && <div style={barStyle} />}
            <div style={textStackStyle}>
              <div style={headingStyle}>{heading}</div>
              {subheading && <div style={subheadingStyle}>{subheading}</div>}
            </div>
            {!isLeft && <div style={barStyle} />}
          </div>
        </SpringSlide>
      </Fade>
    </div>
  );
};
