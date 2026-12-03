import React, {createContext, useContext, useMemo} from 'react';
import {DEFAULT_THEME, PartialVideoTheme, VideoTheme} from './tokens';

const ThemeContext = createContext<VideoTheme>(DEFAULT_THEME);

export interface VideoThemeProviderProps {
  theme?: PartialVideoTheme | VideoTheme;
  children: React.ReactNode;
}

export const VideoThemeProvider: React.FC<VideoThemeProviderProps> = ({
  theme,
  children,
}) => {
  const parentTheme = useContext(ThemeContext);

  const mergedTheme = useMemo<VideoTheme>(() => {
    if (!theme) {
      return parentTheme;
    }
    return {
      mode: theme.mode ?? parentTheme.mode,
      colors: {
        ...parentTheme.colors,
        ...theme.colors,
      },
      typography: {
        ...parentTheme.typography,
        ...theme.typography,
        mathScale:
          theme.typography?.mathScale ?? parentTheme.typography.mathScale ?? 1,
      },
      layout: {
        ...parentTheme.layout,
        ...theme.layout,
      },
      motion: {
        ...parentTheme.motion,
        ...theme.motion,
      },
      effects: {
        ...parentTheme.effects,
        ...theme.effects,
      },
    };
  }, [parentTheme, theme]);

  return (
    <ThemeContext.Provider value={mergedTheme}>{children}</ThemeContext.Provider>
  );
};

export const useVideoTheme = (): VideoTheme => {
  return useContext(ThemeContext);
};
