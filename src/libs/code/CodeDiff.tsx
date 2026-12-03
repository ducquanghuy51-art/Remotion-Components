import React from 'react';
import {ClipWipe, Fade, useVideoTheme} from '@lib/core';
import {CodeTokenizer, tokenizeCodeLine} from './CodeWindow';

export interface CodeDiffRow {
  type: 'unchanged' | 'removed' | 'added';
  text: string;
}

export interface CodeDiffProps {
  rows: CodeDiffRow[];
  delayFrames?: number;
  revealAddFrames?: number;
  staggerFrames?: number;
  fontSize?: number;
  lineHeight?: number;
  paddingTop?: number;
  paddingBottom?: number;
  showLineNumbers?: boolean;
  tokenizeLine?: CodeTokenizer;
}

export const CodeDiff: React.FC<CodeDiffProps> = ({
  rows,
  delayFrames = 0,
  revealAddFrames = 20,
  staggerFrames = 4,
  fontSize = 24,
  lineHeight = 40,
  paddingTop = 24,
  paddingBottom = 24,
  showLineNumbers = true,
  tokenizeLine,
}) => {
  const theme = useVideoTheme();

  return (
    <div
      style={{
        paddingTop,
        paddingBottom,
        fontSize,
        lineHeight: `${lineHeight}px`,
        fontFamily: theme.typography.monoFamily,
      }}
    >
      {rows.map((row, idx) => {
        const tokens = tokenizeLine
          ? tokenizeLine(row.text, theme.mode)
          : tokenizeCodeLine(row.text, theme.mode);
        const bgColor =
          row.type === 'removed'
            ? 'rgba(239, 68, 68, 0.16)'
            : row.type === 'added'
              ? 'rgba(52, 211, 153, 0.16)'
              : 'transparent';
        const prefix = row.type === 'removed' ? '-' : row.type === 'added' ? '+' : ' ';
        const prefixColor =
          row.type === 'removed'
            ? theme.colors.danger
            : row.type === 'added'
              ? theme.colors.success
              : theme.colors.textMuted;

        const lineNode = (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              height: lineHeight,
              paddingLeft: 24,
              paddingRight: 28,
              backgroundColor: bgColor,
              whiteSpace: 'pre',
              opacity: row.type === 'removed' ? 0.72 : 1,
            }}
          >
            {showLineNumbers && (
              <span
                style={{
                  minWidth: 38,
                  marginRight: 14,
                  textAlign: 'right',
                  color: theme.colors.textMuted,
                  fontVariantNumeric: 'tabular-nums',
                  userSelect: 'none',
                }}
              >
                {idx + 1}
              </span>
            )}
            <span
              style={{
                width: 24,
                fontWeight: 700,
                color: prefixColor,
                userSelect: 'none',
              }}
            >
              {prefix}
            </span>
            <span
              style={{
                textDecoration: row.type === 'removed' ? 'line-through' : 'none',
              }}
            >
              {tokens.map((tok, tIdx) => (
                <span key={`dtok-${tIdx}`} style={{color: tok.color}}>
                  {tok.text}
                </span>
              ))}
            </span>
          </div>
        );

        if (row.type === 'added') {
          return (
            <Fade key={`diff-${idx}`} delayFrames={delayFrames + idx * staggerFrames} inFrames={10}>
              <ClipWipe
                direction="ltr"
                delayFrames={delayFrames + idx * staggerFrames}
                durationFrames={revealAddFrames}
              >
                {lineNode}
              </ClipWipe>
            </Fade>
          );
        }

        return <React.Fragment key={`diff-${idx}`}>{lineNode}</React.Fragment>;
      })}
    </div>
  );
};
