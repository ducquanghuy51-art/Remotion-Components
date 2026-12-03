import React from 'react';
import {useVideoTheme} from '@lib/core';

export interface CodeToken {
  text: string;
  color: string;
}

export type CodeTokenizer = (line: string, mode?: 'dark' | 'light') => CodeToken[];

const KEYWORDS = new Set([
  'import',
  'from',
  'export',
  'const',
  'let',
  'return',
  'if',
  'else',
  'for',
  'function',
  'type',
  'interface',
  'true',
  'false',
]);

/**
 * Deterministic lightweight tokenizer returning static inline token colors.
 */
export const tokenizeCodeLine = (
  line: string,
  mode: 'dark' | 'light' = 'dark'
): CodeToken[] => {
  const palette =
    mode === 'light'
      ? {
          plain: '#0f172a',
          string: '#15803d',
          number: '#b45309',
          keyword: '#0369a1',
          type: '#6d28d9',
          punctuation: '#64748b',
          comment: '#94a3b8',
        }
      : {
          plain: '#e2e8f0',
          string: '#86efac',
          number: '#fbbf24',
          keyword: '#38bdf8',
          type: '#c4b5fd',
          punctuation: '#94a3b8',
          comment: '#64748b',
        };

  const commentIdx = line.indexOf('//');
  const codePart = commentIdx >= 0 ? line.slice(0, commentIdx) : line;
  const commentPart = commentIdx >= 0 ? line.slice(commentIdx) : '';

  const tokens: CodeToken[] = [];
  const regex = /('[^']*'|"[^"]*"|`[^`]*`|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*\b|[^\s\w'"]+|\s+)/g;
  let match: RegExpExecArray | null = regex.exec(codePart);

  while (match !== null) {
    const val = match[0];
    let color = palette.plain;

    if (
      (val.startsWith("'") && val.endsWith("'")) ||
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith('`') && val.endsWith('`'))
    ) {
      color = palette.string;
    } else if (/^\d/.test(val)) {
      color = palette.number;
    } else if (KEYWORDS.has(val)) {
      color = palette.keyword;
    } else if (/^[A-Z]/.test(val)) {
      color = palette.type;
    } else if (/^[=<>+\-*/{}()[\],.;:]+$/.test(val)) {
      color = palette.punctuation;
    }

    tokens.push({text: val, color});
    match = regex.exec(codePart);
  }

  if (commentPart) {
    tokens.push({text: commentPart, color: palette.comment});
  }

  return tokens;
};

export interface CodeWindowProps {
  filename?: string;
  languageLabel?: string;
  children: React.ReactNode;
  width?: number | string;
  fontSize?: number;
  lineHeight?: number;
  style?: React.CSSProperties;
}

export const CodeWindow: React.FC<CodeWindowProps> = ({
  filename = 'index.tsx',
  languageLabel = 'TypeScript',
  children,
  width = 1120,
  fontSize = 24,
  lineHeight = 40,
  style,
}) => {
  const theme = useVideoTheme();

  const windowStyle: React.CSSProperties = {
    width,
    backgroundColor: theme.colors.surfaceCode,
    border: `1px solid ${theme.colors.border}`,
    borderRadius: 14,
    fontFamily: theme.typography.monoFamily,
    fontSize,
    lineHeight: `${lineHeight}px`,
    boxSizing: 'border-box',
    ...style,
  };

  const headerStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '14px 22px',
    backgroundColor: theme.colors.surfaceCodeHeader,
    borderTopLeftRadius: 13,
    borderTopRightRadius: 13,
    borderBottom: `1px solid ${theme.colors.borderSubtle}`,
    fontFamily: theme.typography.fontFamily,
  };

  const bodyStyle: React.CSSProperties = {
    position: 'relative',
    width: '100%',
    boxSizing: 'border-box',
  };

  return (
    <div style={windowStyle}>
      <div style={headerStyle}>
        <span style={{fontSize: 18, fontWeight: 600, color: theme.colors.textSecondary}}>
          {filename}
        </span>
        <span style={{fontSize: 15, color: theme.colors.textMuted}}>{languageLabel}</span>
      </div>
      <div style={bodyStyle}>{children}</div>
    </div>
  );
};
