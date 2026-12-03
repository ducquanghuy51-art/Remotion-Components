import React from 'react';
import {useSafeFrame, useVideoTheme} from '@lib/core';
import {CodeTokenizer, tokenizeCodeLine} from './CodeWindow';

export interface CodeRevealProps {
  lines: string[];
  mode?: 'line' | 'typewriter';
  framesPerStep?: number;
  charsPerFrame?: number;
  delayFrames?: number;
  fontSize?: number;
  lineHeight?: number;
  paddingTop?: number;
  paddingBottom?: number;
  showLineNumbers?: boolean;
  showCursor?: boolean;
  tokenizeLine?: CodeTokenizer;
}

export const CodeReveal: React.FC<CodeRevealProps> = ({
  lines,
  mode = 'line',
  framesPerStep = 8,
  charsPerFrame = 1.6,
  delayFrames = 0,
  fontSize = 24,
  lineHeight = 40,
  paddingTop = 24,
  paddingBottom = 24,
  showLineNumbers = true,
  showCursor = true,
  tokenizeLine,
}) => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();
  const localFrame = Math.max(0, frame - delayFrames);

  const visibleLineCount =
    mode === 'line'
      ? Math.min(lines.length, Math.floor(localFrame / Math.max(1, framesPerStep)) + 1)
      : lines.length;

  const totalCharBudget = Math.floor(localFrame * charsPerFrame);
  let remainingChars = totalCharBudget;
  const cursorVisible = showCursor && Math.floor(localFrame / 15) % 2 === 0;

  return (
    <div
      style={{
        paddingTop,
        paddingBottom,
        paddingLeft: 24,
        paddingRight: 28,
        fontSize,
        lineHeight: `${lineHeight}px`,
        fontFamily: theme.typography.monoFamily,
      }}
    >
      {lines.map((line, idx) => {
        let displayText = '';
        let hasCursor = false;

        if (mode === 'line') {
          if (idx < visibleLineCount) {
            displayText = line;
            hasCursor = idx === visibleLineCount - 1 && visibleLineCount <= lines.length;
          }
        } else {
          if (remainingChars > 0) {
            if (remainingChars >= line.length) {
              displayText = line;
              remainingChars -= line.length + 1;
              if (idx === lines.length - 1) {
                hasCursor = true;
              }
            } else {
              displayText = line.slice(0, remainingChars);
              remainingChars = 0;
              hasCursor = true;
            }
          } else if (idx === 0 && totalCharBudget === 0) {
            hasCursor = true;
          }
        }

        const tokens = tokenizeLine
          ? tokenizeLine(displayText, theme.mode)
          : tokenizeCodeLine(displayText, theme.mode);
        const lineVisible = mode === 'line' ? idx < visibleLineCount : displayText.length > 0 || hasCursor;

        return (
          <div
            key={`cr-${idx}`}
            style={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              height: lineHeight,
              whiteSpace: 'pre',
              opacity: lineVisible ? 1 : 0,
            }}
          >
            {showLineNumbers && (
              <span
                style={{
                  minWidth: 42,
                  marginRight: 24,
                  textAlign: 'right',
                  color: theme.colors.textMuted,
                  fontVariantNumeric: 'tabular-nums',
                  userSelect: 'none',
                }}
              >
                {idx + 1}
              </span>
            )}
            <span>
              {tokens.map((tok, tIdx) => (
                <span key={`tok-${tIdx}`} style={{color: tok.color}}>
                  {tok.text}
                </span>
              ))}
              {hasCursor && cursorVisible && (
                <span
                  style={{
                    display: 'inline-block',
                    width: 11,
                    height: Math.round(fontSize * 1.05),
                    backgroundColor: theme.colors.accent,
                    verticalAlign: 'middle',
                    marginLeft: 2,
                  }}
                />
              )}
            </span>
          </div>
        );
      })}
    </div>
  );
};
