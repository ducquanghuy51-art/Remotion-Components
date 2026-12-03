import React from 'react';
import {spring} from 'remotion';
import {Fade, SpringSlide, useSafeFrame, useSafeVideoConfig, useVideoTheme} from '@lib/core';

export interface StepBadgeProps {
  step: number | string;
  label: string;
  description?: string;
  accentColor?: string;
  delayFrames?: number;
  size?: number;
  style?: React.CSSProperties;
}

export const StepBadge: React.FC<StepBadgeProps> = ({
  step,
  label,
  description,
  accentColor,
  delayFrames = 0,
  size = 64,
  style,
}) => {
  const theme = useVideoTheme();
  const resolvedAccent = accentColor ?? theme.colors.accent;
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();
  const localFrame = Math.max(0, frame - delayFrames);

  const badgeScale = spring({
    frame: localFrame,
    fps,
    config: {damping: 14, stiffness: 160},
  });

  const rowStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 22,
    fontFamily: theme.typography.fontFamily,
    ...style,
  };

  const circleStyle: React.CSSProperties = {
    width: size,
    height: size,
    borderRadius: '50%',
    backgroundColor: resolvedAccent,
    color: theme.colors.textOnAccent,
    fontSize: Math.round(size * 0.45),
    fontWeight: 700,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    transform: `scale(${badgeScale.toFixed(3)})`,
  };

  const labelStyle: React.CSSProperties = {
    fontSize: Math.round(theme.typography.headingSize * 0.68),
    fontWeight: 700,
    color: theme.colors.textPrimary,
    lineHeight: 1.2,
  };

  const descStyle: React.CSSProperties = {
    fontSize: Math.round(theme.typography.bodySize * 0.857),
    fontWeight: 500,
    color: theme.colors.textMuted,
    marginTop: 6,
    lineHeight: 1.4,
  };

  return (
    <Fade delayFrames={delayFrames} inFrames={12}>
      <div style={rowStyle}>
        <div style={circleStyle}>{step}</div>
        <SpringSlide delayFrames={delayFrames + 4} fromX={20} fromY={0} damping={18}>
          <div>
            <div style={labelStyle}>{label}</div>
            {description && <div style={descStyle}>{description}</div>}
          </div>
        </SpringSlide>
      </div>
    </Fade>
  );
};
