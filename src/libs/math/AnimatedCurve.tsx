import React, {useMemo} from 'react';
import {interpolate} from 'remotion';
import {
  computePolylineLength,
  Point2D,
  sampleCurveSegments,
  SvgLatex,
  useSafeFrame,
  useVideoTheme,
} from '@lib/core';
import {useCoordinateSystem} from './CoordinateContext';

export interface AnimatedCurveProps {
  fn?: (x: number) => number;
  parametric?: (t: number) => [number, number];
  fromX?: number;
  toX?: number;
  tDomain?: [number, number];
  samples?: number;
  asymptotes?: number[];
  discontinuityThreshold?: number;
  stroke?: string;
  strokeWidth?: number;
  dashed?: boolean;
  strokeDasharray?: string;
  delayFrames?: number;
  durationFrames?: number;
  label?: string;
  labelOffset?: Point2D;
}

interface CurveSegmentInfo {
  points: Point2D[];
  pathData: string;
  length: number;
  startLength: number;
}

const buildTrimmedPath = (points: readonly Point2D[], visibleLength: number): string => {
  if (points.length < 2 || visibleLength <= 0) {
    return '';
  }
  const out: string[] = [`M ${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`];
  let acc = 0;
  for (let i = 1; i < points.length; i++) {
    const prev = points[i - 1];
    const curr = points[i];
    const segLen = Math.hypot(curr.x - prev.x, curr.y - prev.y);
    if (acc + segLen <= visibleLength) {
      out.push(`L ${curr.x.toFixed(2)} ${curr.y.toFixed(2)}`);
      acc += segLen;
    } else {
      const remain = Math.max(0, visibleLength - acc);
      const ratio = segLen > 0 ? remain / segLen : 0;
      const ix = prev.x + (curr.x - prev.x) * ratio;
      const iy = prev.y + (curr.y - prev.y) * ratio;
      out.push(`L ${ix.toFixed(2)} ${iy.toFixed(2)}`);
      break;
    }
  }
  return out.join(' ');
};

export const AnimatedCurve: React.FC<AnimatedCurveProps> = ({
  fn,
  parametric,
  fromX,
  toX,
  tDomain = [0, 1],
  samples = 120,
  asymptotes,
  discontinuityThreshold,
  stroke,
  strokeWidth = 5,
  dashed = false,
  strokeDasharray,
  delayFrames = 0,
  durationFrames = 32,
  label,
  labelOffset = {x: 14, y: -18},
}) => {
  const theme = useVideoTheme();
  const resolvedStroke = stroke ?? theme.colors.accent;
  const frame = useSafeFrame();
  const {xDomain, yDomain, plotBounds, toSvgX, toSvgY} = useCoordinateSystem();

  const startX = fromX ?? xDomain[0];
  const endX = toX ?? xDomain[1];

  const {segments, totalLength, labelAnchor} = useMemo(() => {
    let rawSegments: Point2D[][] = [];
    const safeSamples = Math.max(2, samples);

    if (parametric) {
      const [t0, t1] = tDomain;
      const pts: Point2D[] = [];
      for (let i = 0; i <= safeSamples; i++) {
        const t = t0 + ((t1 - t0) * i) / safeSamples;
        const [x, y] = parametric(t);
        if (Number.isFinite(x) && Number.isFinite(y)) {
          pts.push({x: toSvgX(x), y: toSvgY(y)});
        }
      }
      if (pts.length >= 2) {
        rawSegments = [pts];
      }
    } else if (fn) {
      rawSegments = sampleCurveSegments(
        fn,
        startX,
        endX,
        safeSamples,
        yDomain,
        toSvgX,
        toSvgY,
        {
          asymptotes,
          jumpThreshold: discontinuityThreshold,
        }
      );
    }

    let runningLength = 0;
    const builtSegments: CurveSegmentInfo[] = rawSegments.map((pts) => {
      const segLen = computePolylineLength(pts);
      const pathData = pts
        .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${pt.x.toFixed(2)} ${pt.y.toFixed(2)}`)
        .join(' ');
      const info: CurveSegmentInfo = {
        points: pts,
        pathData,
        length: segLen,
        startLength: runningLength,
      };
      runningLength += segLen;
      return info;
    });

    // Pick a label anchor point that stays inside visible plotBounds
    let anchorPt: Point2D | null = null;
    for (let s = builtSegments.length - 1; s >= 0 && !anchorPt; s--) {
      const pts = builtSegments[s].points;
      for (let p = pts.length - 1; p >= 0; p--) {
        const pt = pts[p];
        if (
          pt.x >= plotBounds.left &&
          pt.x <= plotBounds.right &&
          pt.y >= plotBounds.top &&
          pt.y <= plotBounds.bottom
        ) {
          anchorPt = pt;
          break;
        }
      }
    }
    if (!anchorPt && builtSegments.length > 0) {
      const lastSeg = builtSegments[builtSegments.length - 1].points;
      anchorPt = lastSeg[lastSeg.length - 1] ?? null;
    }

    return {
      segments: builtSegments,
      totalLength: runningLength,
      labelAnchor: anchorPt,
    };
  }, [
    fn,
    parametric,
    startX,
    endX,
    tDomain,
    samples,
    asymptotes,
    discontinuityThreshold,
    yDomain,
    plotBounds,
    toSvgX,
    toSvgY,
  ]);

  const localFrame = frame - delayFrames;
  const progress =
    durationFrames > 0
      ? interpolate(localFrame, [0, durationFrames], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : localFrame >= 0
        ? 1
        : 0;

  const drawnLength = totalLength * progress;

  return (
    <g>
      {segments.map((seg, idx) => {
        const segEnd = seg.startLength + seg.length;
        const localVisible = Math.max(0, Math.min(seg.length, drawnLength - seg.startLength));
        if (localVisible <= 0 && !dashed) {
          return (
            <path
              key={idx}
              d={seg.pathData}
              fill="none"
              stroke={resolvedStroke}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              strokeDasharray={seg.length}
              strokeDashoffset={seg.length}
            />
          );
        }

        if (dashed) {
          const trimmed =
            drawnLength >= segEnd ? seg.pathData : buildTrimmedPath(seg.points, localVisible);
          if (!trimmed) {
            return null;
          }
          return (
            <path
              key={idx}
              d={trimmed}
              fill="none"
              stroke={resolvedStroke}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              strokeDasharray={strokeDasharray ?? '10 8'}
            />
          );
        }

        return (
          <path
            key={idx}
            d={seg.pathData}
            fill="none"
            stroke={resolvedStroke}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={seg.length}
            strokeDashoffset={Math.max(0, seg.length - localVisible)}
          />
        );
      })}
      {label && labelAnchor && (
        <SvgLatex
          latex={label}
          x={labelAnchor.x + labelOffset.x}
          y={labelAnchor.y + labelOffset.y}
          fontSize={25}
          color={theme.colors.textPrimary}
          anchor="start"
          opacity={progress}
          halo
        />
      )}
    </g>
  );
};
