import React from 'react';

export interface VideoTheme {
  mode: 'dark' | 'light';
  colors: {
    background: string;
    surface: string;
    surfaceElevated: string;
    surfaceOverlay: string;
    surfaceCode: string;
    surfaceCodeHeader: string;
    border: string;
    borderSubtle: string;
    textPrimary: string;
    textSecondary: string;
    textMuted: string;
    textOnAccent: string;
    accent: string;
    accentSoft: string;
    grid: string;
    axis: string;
    success: string;
    warning: string;
    danger: string;
  };
  typography: {
    fontFamily: string;
    monoFamily: string;
    titleSize: number;
    headingSize: number;
    bodySize: number;
    mathScale?: number;
  };
  motion: {
    defaultDamping: number;
    defaultStiffness: number;
  };
}

export interface PartialVideoTheme {
  mode?: 'dark' | 'light';
  colors?: Partial<VideoTheme['colors']>;
  typography?: Partial<VideoTheme['typography']>;
  motion?: Partial<VideoTheme['motion']>;
}

export const DARK_THEME: VideoTheme = {
  mode: 'dark',
  colors: {
    background: '#0f172a',
    surface: '#1e293b',
    surfaceElevated: '#1e293b',
    surfaceOverlay: 'rgba(15, 23, 42, 0.92)',
    surfaceCode: '#0b1120',
    surfaceCodeHeader: '#111a2e',
    border: 'rgba(148, 163, 184, 0.25)',
    borderSubtle: 'rgba(148, 163, 184, 0.14)',
    textPrimary: '#f8fafc',
    textSecondary: '#cbd5e1',
    textMuted: '#94a3b8',
    textOnAccent: '#0f172a',
    accent: '#38bdf8',
    accentSoft: 'rgba(56, 189, 248, 0.28)',
    grid: '#1e293b',
    axis: '#cbd5e1',
    success: '#34d399',
    warning: '#fbbf24',
    danger: '#f87171',
  },
  typography: {
    fontFamily: '"Plus Jakarta Sans", system-ui, -apple-system, sans-serif',
    monoFamily: '"JetBrains Mono", ui-monospace, SFMono-Regular, monospace',
    titleSize: 96,
    headingSize: 56,
    bodySize: 28,
    mathScale: 1,
  },
  motion: {
    defaultDamping: 20,
    defaultStiffness: 120,
  },
};

export const LIGHT_THEME: VideoTheme = {
  mode: 'light',
  colors: {
    background: '#f8fafc',
    surface: '#ffffff',
    surfaceElevated: '#f1f5f9',
    surfaceOverlay: 'rgba(255, 255, 255, 0.94)',
    surfaceCode: '#ffffff',
    surfaceCodeHeader: '#f1f5f9',
    border: 'rgba(15, 23, 42, 0.16)',
    borderSubtle: 'rgba(15, 23, 42, 0.08)',
    textPrimary: '#0f172a',
    textSecondary: '#334155',
    textMuted: '#64748b',
    textOnAccent: '#ffffff',
    accent: '#0284c7',
    accentSoft: 'rgba(2, 132, 199, 0.18)',
    grid: '#e2e8f0',
    axis: '#475569',
    success: '#059669',
    warning: '#d97706',
    danger: '#dc2626',
  },
  typography: {
    fontFamily: '"Plus Jakarta Sans", system-ui, -apple-system, sans-serif',
    monoFamily: '"JetBrains Mono", ui-monospace, SFMono-Regular, monospace',
    titleSize: 96,
    headingSize: 56,
    bodySize: 28,
    mathScale: 1,
  },
  motion: {
    defaultDamping: 20,
    defaultStiffness: 120,
  },
};

export const DEFAULT_THEME: VideoTheme = DARK_THEME;

export interface MotionTimingProps {
  delayFrames?: number;
  durationFrames?: number;
}
