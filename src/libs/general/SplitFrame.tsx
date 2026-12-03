import React from 'react';
import {AbsoluteFill} from 'remotion';
import {
  useSafeVideoConfig,
  useStageContext,
  useVideoTheme,
} from '@lib/core';

export interface SplitFrameProps {
  left: React.ReactNode;
  right: React.ReactNode;
  ratio?: [number, number];
  gap?: number;
  padding?: number;
  /** Explicit stack direction override; defaults to automatic (`portrait` -> `'column'`, otherwise `'row'`). */
  direction?: 'row' | 'column';
  /** When true, adds `useStageContext().safeInsets` padding around the panes. */
  respectSafeArea?: boolean;
  style?: React.CSSProperties;
}

export const SplitFrame: React.FC<SplitFrameProps> = ({
  left,
  right,
  ratio = [1.3, 1],
  gap,
  padding,
  direction,
  respectSafeArea = false,
  style,
}) => {
  const theme = useVideoTheme();
  const {isStatic} = useSafeVideoConfig();
  const stage = useStageContext();

  const isHorizontal =
    direction !== undefined ? direction === 'row' : !stage.isPortrait;

  const basePad = padding ?? (stage.isPortrait ? Math.round(theme.layout.panelPadding * 1.5) : 80);
  const resolvedGap = gap ?? (stage.isPortrait ? 36 : 64);

  const paddingStyle: React.CSSProperties = respectSafeArea
    ? {
        paddingTop: basePad + stage.safeInsets.top,
        paddingRight: basePad + stage.safeInsets.right,
        paddingBottom: basePad + stage.safeInsets.bottom,
        paddingLeft: basePad + stage.safeInsets.left,
      }
    : {padding: basePad};

  const containerStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: isHorizontal ? 'row' : 'column',
    alignItems: 'center',
    justifyContent: 'center',
    ...paddingStyle,
    gap: resolvedGap,
    fontFamily: theme.typography.fontFamily,
    ...style,
  };

  const leftPaneStyle: React.CSSProperties = {
    flex: ratio[0],
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 0,
    width: isHorizontal ? 'auto' : '100%',
  };

  const rightPaneStyle: React.CSSProperties = {
    flex: ratio[1],
    display: 'flex',
    alignItems: isHorizontal ? 'flex-start' : 'center',
    justifyContent: 'center',
    minWidth: 0,
    width: isHorizontal ? 'auto' : '100%',
  };

  if (isStatic) {
    return (
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          boxSizing: 'border-box',
          ...containerStyle,
        }}
      >
        <div style={leftPaneStyle}>{left}</div>
        <div style={rightPaneStyle}>{right}</div>
      </div>
    );
  }

  return (
    <AbsoluteFill style={containerStyle}>
      <div style={leftPaneStyle}>{left}</div>
      <div style={rightPaneStyle}>{right}</div>
    </AbsoluteFill>
  );
};
