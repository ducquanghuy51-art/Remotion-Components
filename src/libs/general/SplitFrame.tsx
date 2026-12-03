import React from 'react';
import {AbsoluteFill} from 'remotion';
import {useSafeVideoConfig, useVideoTheme} from '@lib/core';

export interface SplitFrameProps {
  left: React.ReactNode;
  right: React.ReactNode;
  ratio?: [number, number];
  gap?: number;
  padding?: number;
  style?: React.CSSProperties;
}

export const SplitFrame: React.FC<SplitFrameProps> = ({
  left,
  right,
  ratio = [1.3, 1],
  gap = 64,
  padding = 80,
  style,
}) => {
  const theme = useVideoTheme();
  const {width, height, isStatic} = useSafeVideoConfig();
  const isHorizontal = width >= height;

  const containerStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: isHorizontal ? 'row' : 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding,
    gap,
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
