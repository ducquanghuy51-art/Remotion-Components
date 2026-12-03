import React from 'react';
import {AbsoluteFill} from 'remotion';
import {useVideoTheme} from './ThemeContext';
import {useSafeVideoConfig} from './TimelineContext';

export interface StageLayoutProps {
  children: React.ReactNode;
  backgroundColor?: string;
  padding?: number;
  align?: 'center' | 'start';
  style?: React.CSSProperties;
}

export const StageLayout: React.FC<StageLayoutProps> = ({
  children,
  backgroundColor,
  padding = 0,
  align = 'center',
  style,
}) => {
  const theme = useVideoTheme();
  const {isStatic} = useSafeVideoConfig();
  const layoutStyle: React.CSSProperties = {
    backgroundColor: backgroundColor ?? theme.colors.background,
    color: theme.colors.textPrimary,
    fontFamily: theme.typography.fontFamily,
    padding,
    justifyContent: align === 'center' ? 'center' : 'flex-start',
    alignItems: align === 'center' ? 'center' : 'flex-start',
    ...style,
  };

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
          ...layoutStyle,
        }}
      >
        {children}
      </div>
    );
  }

  return <AbsoluteFill style={layoutStyle}>{children}</AbsoluteFill>;
};
