import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Fade, SpringSlide, useSafeVideoConfig, useVideoTheme} from '@lib/core';

export interface TitleCardProps {
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
  fadeInFrames?: number;
  fadeOutEndFrames?: number;
  totalFrames?: number;
  delayFrames?: number;
  accentColor?: string;
  style?: React.CSSProperties;
}

export const TitleCard: React.FC<TitleCardProps> = ({
  title,
  subtitle,
  align = 'center',
  fadeInFrames = 20,
  fadeOutEndFrames = 0,
  totalFrames,
  delayFrames = 0,
  accentColor,
  style,
}) => {
  const theme = useVideoTheme();
  const {width, durationInFrames, isStatic} = useSafeVideoConfig();
  const widthScale = width / 1920;
  const titleSize = Math.round(theme.typography.titleSize * widthScale);
  const subtitleSize = Math.round(theme.typography.headingSize * 0.68 * widthScale);
  const resolvedTotal = totalFrames ?? durationInFrames;
  const resolvedAccent = accentColor ?? theme.colors.textMuted;

  const containerStyle: React.CSSProperties = {
    justifyContent: 'center',
    alignItems: align === 'center' ? 'center' : 'flex-start',
    padding: align === 'left' ? `0 ${Math.round(width * 0.08)}px` : 0,
    fontFamily: theme.typography.fontFamily,
    ...style,
  };

  const stackStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: align === 'center' ? 'center' : 'flex-start',
    textAlign: align,
    gap: 18,
  };

  const titleStyle: React.CSSProperties = {
    fontSize: titleSize,
    fontWeight: 700,
    letterSpacing: '-0.02em',
    color: theme.colors.textPrimary,
    margin: 0,
    lineHeight: 1.18,
  };

  const subtitleStyle: React.CSSProperties = {
    fontSize: subtitleSize,
    fontWeight: 500,
    color: resolvedAccent,
    margin: 0,
    lineHeight: 1.4,
  };

  const content = (
    <Fade
      inFrames={fadeInFrames}
      outFrames={fadeOutEndFrames}
      totalFrames={resolvedTotal}
      delayFrames={delayFrames}
    >
      <div style={stackStyle}>
        <SpringSlide delayFrames={delayFrames} fromY={24} damping={200}>
          <h1 style={titleStyle}>{title}</h1>
        </SpringSlide>
        {subtitle && (
          <SpringSlide delayFrames={delayFrames + 8} fromY={18} damping={200}>
            <p style={subtitleStyle}>{subtitle}</p>
          </SpringSlide>
        )}
      </div>
    </Fade>
  );

  if (isStatic) {
    return (
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          boxSizing: 'border-box',
          ...containerStyle,
        }}
      >
        {content}
      </div>
    );
  }

  return <AbsoluteFill style={containerStyle}>{content}</AbsoluteFill>;
};
