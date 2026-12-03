import katex from 'katex';
import React, {useId, useMemo} from 'react';
import {useVideoTheme} from './ThemeContext';

export interface LatexProps {
  latex: string;
  displayMode?: boolean;
  fontSize?: number | 'inherit';
  inlineScale?: number;
  color?: string;
  style?: React.CSSProperties;
}

export const Latex: React.FC<LatexProps> = ({
  latex,
  displayMode = false,
  fontSize,
  inlineScale,
  color,
  style,
}) => {
  const theme = useVideoTheme();
  const resolvedColor = color ?? theme.colors.textPrimary;
  const resolvedBaseSize = fontSize ?? theme.typography.bodySize;
  const resolvedInlineScale = displayMode ? 1 : (inlineScale ?? 0.85);
  const mathScale = theme.typography.mathScale ?? 1;
  const computedFontSize: number | string =
    resolvedBaseSize === 'inherit'
      ? `${(resolvedInlineScale * mathScale).toFixed(3)}em`
      : Math.round(resolvedBaseSize * resolvedInlineScale * mathScale * 10) / 10;

  const html = useMemo(() => {
    return katex.renderToString(latex, {
      displayMode,
      throwOnError: false,
      trust: false,
      strict: false,
    });
  }, [latex, displayMode]);

  return (
    <span
      style={
        {
          fontSize: computedFontSize,
          color: resolvedColor,
          lineHeight: 1.2,
          display: displayMode ? 'block' : 'inline-block',
          '--remotion-ui-font': theme.typography.fontFamily,
          ...style,
        } as React.CSSProperties
      }
      dangerouslySetInnerHTML={{__html: html}}
    />
  );
};

export interface SvgLatexProps {
  latex: string;
  x: number;
  y: number;
  fontSize?: number;
  color?: string;
  anchor?: 'start' | 'center' | 'end';
  vAnchor?: 'top' | 'center' | 'bottom';
  opacity?: number;
  boxWidth?: number;
  boxHeight?: number;
  halo?: boolean | string;
  rotation?: number;
}

/**
 * Renders a LaTeX expression inside an inline <svg> via <foreignObject>
 * so axis ticks, curve labels, tables, and vectors match Computer Modern typography.
 */
export const SvgLatex: React.FC<SvgLatexProps> = ({
  latex,
  x,
  y,
  fontSize,
  color,
  anchor = 'center',
  vAnchor = 'center',
  opacity = 1,
  boxWidth = 260,
  boxHeight = 64,
  halo = false,
  rotation = 0,
}) => {
  const theme = useVideoTheme();
  const resolvedFontSize = fontSize ?? Math.round(theme.typography.bodySize * 0.86);
  const rawId = useId();
  const filterId = `latex-halo-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const resolvedColor = color ?? theme.colors.textPrimary;
  const haloColor = typeof halo === 'string' ? halo : theme.colors.background;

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
