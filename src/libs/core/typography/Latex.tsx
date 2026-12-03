import React, {useMemo} from 'react';
import {
  MathRenderBackend,
  useMathBackend,
} from '../runtime/MathBackendContext';
import {useVideoTheme} from '../runtime/ThemeContext';
import {DEFAULT_THEME, VideoTheme} from '../kernel/tokens';
import {useSvgId} from '../kernel/useSvgId';

export type LatexColorValue =
  | string
  | number;

export type LatexColorMap = Record<string, LatexColorValue>;

const SAFE_COLOR_PATTERN =
  /^(#[0-9a-fA-F]{3,8}|[a-zA-Z]{3,24}|rgb\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}\s*\))$/;

const SEMANTIC_THEME_COLOR_KEYS = new Set([
  'accent',
  'success',
  'warning',
  'danger',
  'textPrimary',
  'textSecondary',
  'textMuted',
]);

function resolveLatexTokenColor(
  value: LatexColorValue,
  theme: VideoTheme
): string | null {
  const palette = theme.colors.seriesPalette;

  if (typeof value === 'number' && Number.isInteger(value) && value >= 0) {
    if (palette.length === 0) {
      return theme.colors.accent;
    }
    return palette[value % palette.length];
  }

  if (typeof value !== 'string') {
    return null;
  }

  const trimmed = value.trim();
  if (trimmed.startsWith('series:')) {
    const idx = Number.parseInt(trimmed.slice('series:'.length), 10);
    if (Number.isInteger(idx) && idx >= 0 && palette.length > 0) {
      return palette[idx % palette.length];
    }
    return theme.colors.accent;
  }

  if (SEMANTIC_THEME_COLOR_KEYS.has(trimmed)) {
    return theme.colors[
      trimmed as
        | 'accent'
        | 'success'
        | 'warning'
        | 'danger'
        | 'textPrimary'
        | 'textSecondary'
        | 'textMuted'
    ];
  }

  return SAFE_COLOR_PATTERN.test(trimmed) ? trimmed : null;
}

function escapeRegExp(literal: string): string {
  return literal.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Safely wraps matched LaTeX tokens in `\\textcolor{<color>}{<token>}` compatible
 * with KaTeX `trust: false`. Supports direct colors, semantic theme color keys
 * (`'accent'`, `'success'`, `'warning'`, `'danger'`), and `seriesPalette` indices (`0`, `1`, `'series:2'`).
 */
export function colorizeLatex(
  latex: string,
  tokenColors: LatexColorMap,
  theme: VideoTheme = DEFAULT_THEME
): string {
  const entries = Object.entries(tokenColors)
    .map(([token, colorSpec]) => ({
      token,
      color: resolveLatexTokenColor(colorSpec, theme),
    }))
    .filter(
      (entry): entry is {token: string; color: string} =>
        entry.token.length > 0 && entry.color !== null
    )
    .sort((a, b) => b.token.length - a.token.length);

  if (entries.length === 0) {
    return latex;
  }

  const colorByToken = new Map<string, string>(
    entries.map((entry) => [entry.token, entry.color])
  );

  // Preserve existing \textcolor{...}{...} groups untouched while matching longest tokens first
  const tokenAlternation = entries.map((e) => escapeRegExp(e.token)).join('|');
  const matcher = new RegExp(
    `(\\\\textcolor\\{[^}]*\\}\\{[^}]*\\})|(${tokenAlternation})`,
    'g'
  );

  return latex.replace(
    matcher,
    (fullMatch, existingColored: string | undefined, matchedToken: string | undefined, offset: number) => {
      if (existingColored || !matchedToken) {
        return fullMatch;
      }

      // Avoid clobbering LaTeX command names (e.g. matching "x" inside "\text" or "\exp")
      if (/^[a-zA-Z]/.test(matchedToken)) {
        const prevChar = offset > 0 ? latex[offset - 1] : '';
        if (prevChar === '\\') {
          return fullMatch;
        }
        if (/^[a-zA-Z]$/.test(matchedToken)) {
          const nextChar = latex[offset + matchedToken.length] ?? '';
          if (/[a-zA-Z]/.test(prevChar) || /[a-zA-Z]/.test(nextChar)) {
            return fullMatch;
          }
        }
      }

      const color = colorByToken.get(matchedToken);
      if (!color) {
        return fullMatch;
      }
      return `\\textcolor{${color}}{${matchedToken}}`;
    }
  );
}

export interface LatexProps {
  latex: string;
  displayMode?: boolean;
  fontSize?: number | 'inherit';
  inlineScale?: number;
  color?: string;
  /** Optional map of LaTeX sub-expressions to colors or theme series indices (0, 1, 'accent', 'success', ...). */
  colorMap?: LatexColorMap;
  /** Accessible natural-language description for screen readers (defaults to raw `latex`). */
  spokenLabel?: string;
  /** Optional per-instance math renderer backend override (defaults to `MathBackendProvider` / KaTeX DOM). */
  backend?: MathRenderBackend;
  style?: React.CSSProperties;
}

export const Latex: React.FC<LatexProps> = ({
  latex,
  displayMode = false,
  fontSize,
  inlineScale,
  color,
  colorMap,
  spokenLabel,
  backend,
  style,
}) => {
  const theme = useVideoTheme();
  const contextBackend = useMathBackend();
  const activeBackend = backend ?? contextBackend;
  const resolvedColor = color ?? theme.colors.textPrimary;
  const resolvedBaseSize = fontSize ?? theme.typography.bodySize;
  const resolvedInlineScale = displayMode ? 1 : (inlineScale ?? 0.85);
  const mathScale = theme.typography.mathScale ?? 1;
  const computedFontSize: number | string =
    resolvedBaseSize === 'inherit'
      ? `${(resolvedInlineScale * mathScale).toFixed(3)}em`
      : Math.round(resolvedBaseSize * resolvedInlineScale * mathScale * 10) / 10;

  const processedLatex = useMemo(
    () => (colorMap ? colorizeLatex(latex, colorMap, theme) : latex),
    [latex, colorMap, theme]
  );

  const rendered = useMemo(
    () =>
      activeBackend.render({
        latex: processedLatex,
        displayMode,
        fontSize: computedFontSize,
        color: resolvedColor,
        theme,
      }),
    [activeBackend, processedLatex, displayMode, computedFontSize, resolvedColor, theme]
  );

  const accessibleLabel = spokenLabel ?? latex;

  const rootStyle = {
    fontSize: computedFontSize,
    color: resolvedColor,
    lineHeight: 1.2,
    display: displayMode ? 'block' : 'inline-block',
    '--remotion-ui-font': theme.typography.fontFamily,
    ...style,
  } as React.CSSProperties;

  if (rendered.kind === 'svg') {
    return (
      <span
        role="math"
        aria-label={accessibleLabel}
        data-math-backend={activeBackend.id}
        style={rootStyle}
        dangerouslySetInnerHTML={{__html: rendered.svgMarkup}}
      />
    );
  }

  return (
    <span
      role="math"
      aria-label={accessibleLabel}
      data-math-backend={activeBackend.id}
      style={rootStyle}
      dangerouslySetInnerHTML={{__html: rendered.html}}
    />
  );
};

export interface SvgLatexProps {
  latex: string;
  x: number;
  y: number;
  fontSize?: number;
  color?: string;
  /** Optional map of LaTeX sub-expressions to colors or theme series indices. */
  colorMap?: LatexColorMap;
  /** Accessible natural-language description for screen readers (defaults to raw `latex`). */
  spokenLabel?: string;
  /** Optional per-instance math renderer backend override. */
  backend?: MathRenderBackend;
  anchor?: 'start' | 'center' | 'end';
  vAnchor?: 'top' | 'center' | 'bottom';
  opacity?: number;
  boxWidth?: number;
  boxHeight?: number;
  halo?: boolean | string;
  rotation?: number;
}

/**
 * Renders a LaTeX expression inside an inline <svg>.
 * Uses pure vector SVG placement when a pure-SVG `MathRenderBackend` (e.g. MathJax SVG / Typst WASM)
 * is provided, and falls back to `<foreignObject>` + KaTeX for the default DOM backend.
 */
export const SvgLatex: React.FC<SvgLatexProps> = ({
  latex,
  x,
  y,
  fontSize,
  color,
  colorMap,
  spokenLabel,
  backend,
  anchor = 'center',
  vAnchor = 'center',
  opacity = 1,
  boxWidth = 260,
  boxHeight = 64,
  halo = false,
  rotation = 0,
}) => {
  const theme = useVideoTheme();
  const contextBackend = useMathBackend();
  const activeBackend = backend ?? contextBackend;
  const resolvedFontSize = fontSize ?? Math.round(theme.typography.bodySize * 0.86);
  const filterId = useSvgId('latex-halo');
  const resolvedColor = color ?? theme.colors.textPrimary;
  const haloColor = typeof halo === 'string' ? halo : theme.colors.background;
  const accessibleLabel = spokenLabel ?? latex;

  const processedLatex = useMemo(
    () => (colorMap ? colorizeLatex(latex, colorMap, theme) : latex),
    [latex, colorMap, theme]
  );

  // Pure vector SVG path (zero <foreignObject>) when a vector math backend is installed
  if (activeBackend.supportsPureSvg) {
    const output = activeBackend.render({
      latex: processedLatex,
      displayMode: false,
      fontSize: resolvedFontSize,
      color: resolvedColor,
      theme,
    });
    if (output.kind === 'svg') {
      const svgW = output.widthPx ?? boxWidth;
      const svgH = output.heightPx ?? boxHeight;
      const svgX =
        anchor === 'start' ? x : anchor === 'end' ? x - svgW : x - svgW / 2;
      const svgY =
        vAnchor === 'top' ? y : vAnchor === 'bottom' ? y - svgH : y - svgH / 2;

      return (
        <g
          key={filterId}
          role="img"
          aria-label={accessibleLabel}
          data-math-backend={activeBackend.id}
          opacity={opacity}
          transform={rotation !== 0 ? `rotate(${rotation} ${x} ${y})` : undefined}
          style={{color: resolvedColor, pointerEvents: 'none'}}
        >
          <svg
            x={svgX}
            y={svgY}
            width={svgW}
            height={svgH}
            viewBox={output.viewBox}
            overflow="visible"
            dangerouslySetInnerHTML={{__html: output.svgMarkup}}
          />
        </g>
      );
    }
  }

  let foX = x - boxWidth / 2;
  let justifyContent: React.CSSProperties['justifyContent'] = 'center';

  if (anchor === 'start') {
    foX = x;
    justifyContent = 'flex-start';
  } else if (anchor === 'end') {
    foX = x - boxWidth;
    justifyContent = 'flex-end';
  }

  let foY = y - boxHeight / 2;
  let alignItems: React.CSSProperties['alignItems'] = 'center';

  if (vAnchor === 'top') {
    foY = y;
    alignItems = 'flex-start';
  } else if (vAnchor === 'bottom') {
    foY = y - boxHeight;
    alignItems = 'flex-end';
  }

  const content = (
    <foreignObject
      x={foX}
      y={foY}
      width={boxWidth}
      height={boxHeight}
      role="img"
      aria-label={accessibleLabel}
      data-math-backend={activeBackend.id}
      style={{overflow: 'visible', pointerEvents: 'none'}}
    >
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems,
          justifyContent,
          opacity,
        }}
      >
        <Latex
          latex={latex}
          colorMap={colorMap}
          spokenLabel={accessibleLabel}
          backend={activeBackend}
          fontSize={resolvedFontSize}
          inlineScale={1}
          color={resolvedColor}
          style={
            halo
              ? {
                  textShadow: `0 0 6px ${haloColor}, 0 0 3px ${haloColor}, 1px 1px 0 ${haloColor}, -1px -1px 0 ${haloColor}, 1px -1px 0 ${haloColor}, -1px 1px 0 ${haloColor}`,
                }
              : undefined
          }
        />
      </div>
    </foreignObject>
  );

  if (rotation !== 0) {
    return (
      <g key={filterId} transform={`rotate(${rotation} ${x} ${y})`}>
        {content}
      </g>
    );
  }

  return content;
};
