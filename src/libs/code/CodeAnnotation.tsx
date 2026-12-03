import React from 'react';
import {interpolate} from 'remotion';
import {Fade, Latex, SpringSlide, useSafeFrame, useVideoTheme} from '@lib/core';

export interface CodeAnnotationProps {
  targetLine: number;
  text: string;
  latex?: string;
  lineHeight?: number;
  paddingTop?: number;
  headerHeight?: number;
  accentColor?: string;
  delayFrames?: number;
  style?: React.CSSProperties;
}

export const CodeAnnotation: React.FC<CodeAnnotationProps> = ({
  targetLine,
  text,
  latex,
  lineHeight = 40,
  paddingTop = 24,
  headerHeight = 0,
  accentColor,
  delayFrames = 0,
  style,
}) => {
  const theme = useVideoTheme();
  const resolvedAccent = accentColor ?? theme.colors.warning;
  const frame = useSafeFrame();
  const arrowProgress = interpolate(frame - delayFrames, [0, 18], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const targetY = headerHeight + paddingTop + (targetLine - 0.5) * lineHeight;

  return (
    <div
      style={{
        position: 'absolute',
        left: '100%',
        top: targetY - 28,
        marginLeft: 14,
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
        pointerEvents: 'none',
        fontFamily: theme.typography.fontFamily,
        ...style,
      }}
    >
      {/* Inline SVG pointer arrow */}
      <svg width={88} height={56} viewBox="0 0 88 56" aria-hidden="true">
        <path
          d="M 84 28 Q 48 28 12 28"
          fill="none"
          stroke={resolvedAccent}
          strokeWidth={3.5}
          strokeLinecap="round"
          strokeDasharray={76}
          strokeDashoffset={76 * (1 - arrowProgress)}
        />
        <polygon
          points="4,28 18,20 18,36"
          fill={resolvedAccent}
          opacity={arrowProgress}
        />
      </svg>

      {/* Callout badge */}
      <Fade delayFrames={delayFrames + 6} inFrames={14}>
        <SpringSlide delayFrames={delayFrames + 6} fromX={18} fromY={0}>
          <div
            style={{
              backgroundColor: theme.colors.surfaceOverlay,
              border: `1.5px solid ${resolvedAccent}`,
              borderRadius: 10,
              padding: '12px 20px',
              display: 'flex',
              flexDirection: 'column',
              gap: 6,
              whiteSpace: 'nowrap',
            }}
          >
            <span style={{fontSize: 22, fontWeight: 600, color: theme.colors.textPrimary}}>
              {text}
            </span>
            {latex && <Latex latex={latex} fontSize={22} color={resolvedAccent} />}
          </div>
        </SpringSlide>
      </Fade>
    </div>
  );
};
