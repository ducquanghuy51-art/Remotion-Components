import katex from 'katex';
import React, {useMemo} from 'react';
import {useVideoTheme} from './ThemeContext';

export interface LatexProps {
  latex: string;
  displayMode?: boolean;
  fontSize?: number;
  color?: string;
  style?: React.CSSProperties;
}

export const Latex: React.FC<LatexProps> = ({
  latex,
  displayMode = false,
  fontSize = 32,
  color,
  style,
}) => {
  const theme = useVideoTheme();
  const resolvedColor = color ?? theme.colors.textPrimary;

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
      style={{
        fontSize,
        color: resolvedColor,
        lineHeight: 1.2,
        display: displayMode ? 'block' : 'inline-block',
        ...style,
      }}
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
  opacity?: number;
  boxWidth?: number;
  boxHeight?: number;
}

/**
 * Renders a LaTeX expression inside an inline <svg> via <foreignObject>
 * so axis ticks, curve labels, and vectors match Computer Modern typography.
 */
export const SvgLatex: React.FC<SvgLatexProps> = ({
  latex,
  x,
  y,
  fontSize = 24,
  color,
  anchor = 'center',
  opacity = 1,
  boxWidth = 260,
  boxHeight = 64,
}) => {
  const theme = useVideoTheme();
  const resolvedColor = color ?? theme.colors.textPrimary;
  let foX = x - boxWidth / 2;
  let justifyContent: React.CSSProperties['justifyContent'] = 'center';

  if (anchor === 'start') {
    foX = x;
    justifyContent = 'flex-start';
  } else if (anchor === 'end') {
    foX = x - boxWidth;
    justifyContent = 'flex-end';
  }

  return (
    <foreignObject
      x={foX}
      y={y - boxHeight / 2}
      width={boxWidth}
      height={boxHeight}
      style={{overflow: 'visible', pointerEvents: 'none'}}
    >
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent,
          opacity,
        }}
      >
        <Latex latex={latex} fontSize={fontSize} color={resolvedColor} />
      </div>
    </foreignObject>
  );
};
