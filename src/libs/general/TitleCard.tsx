import React from 'react';
import {AbsoluteFill} from 'remotion';
import {
  Fade,
  resolveTimingFrames,
  SpringSlide,
  useSafeVideoConfig,
  useStageContext,
  useVideoTheme,
} from '@lib/core';

export interface TitleCardProps {
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
  fadeInFrames?: number;
  fadeOutEndFrames?: number;
  totalFrames?: number;
  delayFrames?: number;
  delaySec?: number;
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
  delayFrames,
  delaySec,
  accentColor,
  style,
}) => {
  const theme = useVideoTheme();
  const {fps, durationInFrames, isStatic} = useSafeVideoConfig();
  const stage = useStageContext();

  const resolvedDelay = resolveTimingFrames({
    frames: delayFrames,
    seconds: delaySec,
    fps,
    fallbackFrames: 0,
  });

  const scale = stage.scaleFrom1080p;
  const titleSize = Math.round(theme.typography.titleSize * scale);
  const subtitleSize = Math.round(theme.typography.subtitleSize * scale);
  const resolvedTotal = totalFrames ?? durationInFrames;
  const resolvedAccent = accentColor ?? theme.colors.textMuted;

  const sidePad = Math.max(Math.round(stage.width * 0.08), stage.safeInsets.left);

  const containerStyle: React.CSSProperties = {
    justifyContent: 'center',
    alignItems: align === 'center' ? 'center' : 'flex-start',
    paddingTop: stage.safeInsets.top,
    paddingBottom: stage.safeInsets.bottom,
    paddingLeft: align === 'left' ? sidePad : stage.safeInsets.left,
    paddingRight: stage.safeInsets.right,
    fontFamily: theme.typography.fontFamily,
    ...style,
  };

  const stackStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: align === 'center' ? 'center' : 'flex-start',
    textAlign: align,
    gap: Math.round(18 * Math.max(0.7, scale)),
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
    lineHeight: theme.typography.lineHeightRatio,
  };

  const content = (
    <Fade
      inFrames={fadeInFrames}
      outFrames={fadeOutEndFrames}
      totalFrames={resolvedTotal}
      delayFrames={resolvedDelay}
    >
      <div style={stackStyle}>
        <SpringSlide delayFrames={resolvedDelay} fromY={24} damping={200}>
          <h1 style={titleStyle}>{title}</h1>
        </SpringSlide>
        {subtitle && (
          <SpringSlide delayFrames={resolvedDelay + 8} fromY={18} damping={200}>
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
