import React from 'react';
import {useSafeFrame, useSafeVideoConfig, useVideoTheme} from '@lib/core';
import {interpolate, spring} from 'remotion';
import {CodeTokenizer, tokenizeCodeLine} from './CodeWindow';

export interface LineHighlighterProps {
  lines: string[];
  focusRange: [number, number];
  prevFocusRange?: [number, number];
  delayFrames?: number;
  dimOpacity?: number;
  fontSize?: number;
  lineHeight?: number;
  paddingTop?: number;
  paddingBottom?: number;
  showLineNumbers?: boolean;
  accentColor?: string;
  tokenizeLine?: CodeTokenizer;
}

export const LineHighlighter: React.FC<LineHighlighterProps> = ({
  lines,
  focusRange,
  prevFocusRange,
  delayFrames = 0,
  dimOpacity = 0.32,
  fontSize = 24,
  lineHeight = 40,
  paddingTop = 24,
  paddingBottom = 24,
  showLineNumbers = true,
  accentColor,
  tokenizeLine,
}) => {
  const theme = useVideoTheme();
  const resolvedAccent = accentColor ?? theme.colors.accent;
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();

  const localFrame = Math.max(0, frame - delayFrames);
  const progress = prevFocusRange
    ? spring({
        frame: localFrame,
        fps,
        config: {damping: 20, stiffness: 130},
      })
    : 1;

  const startFrom = prevFocusRange ? prevFocusRange[0] : focusRange[0];
  const endFrom = prevFocusRange ? prevFocusRange[1] : focusRange[1];

  const currentStart = interpolate(progress, [0, 1], [startFrom, focusRange[0]]);
  const currentEnd = interpolate(progress, [0, 1], [endFrom, focusRange[1]]);

  const barTop = paddingTop + (currentStart - 1) * lineHeight;
  const barHeight = Math.max(lineHeight, (currentEnd - currentStart + 1) * lineHeight);

  return (
    <div
      style={{
        position: 'relative',
        paddingTop,
        paddingBottom,
        paddingLeft: 24,
        paddingRight: 28,
        fontSize,
        lineHeight: `${lineHeight}px`,
        fontFamily: theme.typography.monoFamily,
      }}
    >
      {/* Sliding focus bar */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: barTop,
          height: barHeight,
          backgroundColor: theme.colors.accentSoft,
          borderLeft: `4px solid ${resolvedAccent}`,
          pointerEvents: 'none',
        }}
      />

      {lines.map((line, idx) => {
        const lineNum = idx + 1;
        const inTarget = lineNum >= focusRange[0] && lineNum <= focusRange[1];
        const inPrev = prevFocusRange
          ? lineNum >= prevFocusRange[0] && lineNum <= prevFocusRange[1]
          : inTarget;

        const targetOpacity = inTarget ? 1 : dimOpacity;
        const startOpacity = inPrev ? 1 : dimOpacity;
        const lineOpacity = interpolate(progress, [0, 1], [startOpacity, targetOpacity]);
        const tokens = tokenizeLine
          ? tokenizeLine(line, theme.mode)
          : tokenizeCodeLine(line, theme.mode);

        return (
          <div
            key={`lh-${idx}`}
            style={{
              position: 'relative',
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              height: lineHeight,
              whiteSpace: 'pre',
              opacity: lineOpacity,
            }}
          >
            {showLineNumbers && (
              <span
                style={{
                  minWidth: 42,
                  marginRight: 24,
                  textAlign: 'right',
                  color: inTarget ? resolvedAccent : theme.colors.textMuted,
                  fontVariantNumeric: 'tabular-nums',
                  userSelect: 'none',
                }}
              >
                {lineNum}
              </span>
            )}
            <span>
              {tokens.map((tok, tIdx) => (
                <span key={`tok-${tIdx}`} style={{color: tok.color}}>
                  {tok.text}
                </span>
              ))}
            </span>
          </div>
        );
      })}
    </div>
  );
};
