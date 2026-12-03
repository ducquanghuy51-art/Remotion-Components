import React, {createContext, useContext, useMemo} from 'react';
import {
  useRemotionTimelineSnapshot,
  useRemotionVideoConfig,
} from './timeline/remotionBridge';

export interface StaticFrameContextValue {
  frame?: number;
  defaultFrame: number;
  fps: number;
  width: number;
  height: number;
  durationInFrames: number;
}

export interface StaticFrameProviderProps {
  children: React.ReactNode;
  /**
   * Explicit frame to pin animations to. When set, overrides the Remotion timeline
   * (or supplies the active frame outside Remotion).
   */
  frame?: number;
  /**
   * Fallback frame used when rendered outside Remotion without an explicit `frame`.
   * Defaults to 120 so entrance animations and curves appear in their settled state.
   */
  defaultFrame?: number;
  /** Canvas frame rate used outside Remotion (default: 30). */
  fps?: number;
  /** Canvas width used outside Remotion (default: 1920). */
  width?: number;
  /** Canvas height used outside Remotion (default: 1080). */
  height?: number;
  /** Composition duration used outside Remotion (default: 180). */
  durationInFrames?: number;
}

export interface SafeVideoConfig {
  width: number;
  height: number;
  fps: number;
  durationInFrames: number;
  /** True when rendered outside Remotion `<Player>`/`<Composition>` or pinned via `StaticFrameProvider`. */
  isStatic: boolean;
  /** True when an explicit `frame` was pinned via `StaticFrameProvider`. */
  hasExplicitFrame: boolean;
}

export interface SafeTimeInfo {
  frame: number;
  seconds: number;
  fps: number;
  durationFrames: number;
  durationSec: number;
  isStatic: boolean;
  hasExplicitFrame: boolean;
}

export interface ResolveTimingFramesOptions {
  frames?: number;
  seconds?: number;
  fps: number;
  fallbackFrames?: number;
  fallbackSeconds?: number;
}

export const DEFAULT_STATIC_FRAME = 120;

export const DEFAULT_STATIC_VIDEO_CONFIG: Omit<StaticFrameContextValue, 'frame'> = {
  defaultFrame: DEFAULT_STATIC_FRAME,
  fps: 30,
  width: 1920,
  height: 1080,
  durationInFrames: 180,
};

const StaticFrameContext = createContext<StaticFrameContextValue | null>(null);

export const StaticFrameProvider: React.FC<StaticFrameProviderProps> = ({
  children,
  frame,
  defaultFrame,
  fps,
  width,
  height,
  durationInFrames,
}) => {
  const parent = useContext(StaticFrameContext);

  const value = useMemo<StaticFrameContextValue>(
    () => ({
      frame: frame ?? parent?.frame,
      defaultFrame: defaultFrame ?? parent?.defaultFrame ?? DEFAULT_STATIC_FRAME,
      fps: fps ?? parent?.fps ?? DEFAULT_STATIC_VIDEO_CONFIG.fps,
      width: width ?? parent?.width ?? DEFAULT_STATIC_VIDEO_CONFIG.width,
      height: height ?? parent?.height ?? DEFAULT_STATIC_VIDEO_CONFIG.height,
      durationInFrames:
        durationInFrames ??
        parent?.durationInFrames ??
        DEFAULT_STATIC_VIDEO_CONFIG.durationInFrames,
    }),
    [parent, frame, defaultFrame, fps, width, height, durationInFrames]
  );

  return <StaticFrameContext.Provider value={value}>{children}</StaticFrameContext.Provider>;
};

/**
 * Resolves a timing duration or delay into frames, giving explicit `frames` priority
 * over FPS-independent `seconds`, then `fallbackSeconds`, then `fallbackFrames`.
 */
export function resolveTimingFrames({
  frames,
  seconds,
  fps,
  fallbackFrames = 0,
  fallbackSeconds,
}: ResolveTimingFramesOptions): number {
  const safeFps =
    fps > 0 && Number.isFinite(fps) ? fps : DEFAULT_STATIC_VIDEO_CONFIG.fps;
  if (typeof frames === 'number' && Number.isFinite(frames)) {
    return frames;
  }
  if (typeof seconds === 'number' && Number.isFinite(seconds)) {
    return Math.round(seconds * safeFps);
  }
  if (typeof fallbackSeconds === 'number' && Number.isFinite(fallbackSeconds)) {
    return Math.round(fallbackSeconds * safeFps);
  }
  return Number.isFinite(fallbackFrames) ? fallbackFrames : 0;
}

/**
 * Safe drop-in replacement for Remotion's `useCurrentFrame()`.
 * Tracks the active Remotion timeline inside `<Composition>` / `<Player>`,
 * and safely falls back to `StaticFrameProvider` or a settled frame outside Remotion.
 */
export function useSafeFrame(fallbackFrame?: number): number {
  const staticCtx = useContext(StaticFrameContext);
  const remotionSnapshot = useRemotionTimelineSnapshot();

  if (staticCtx?.frame !== undefined) {
    return staticCtx.frame;
  }

  if (remotionSnapshot.isRemotionActive && remotionSnapshot.frame !== null) {
    return remotionSnapshot.frame;
  }

  return fallbackFrame ?? staticCtx?.defaultFrame ?? DEFAULT_STATIC_FRAME;
}

/**
 * Safe drop-in replacement for Remotion's `useVideoConfig()`.
 * Reads active Remotion dimensions/fps inside `<Composition>` / `<Player>`,
 * or falls back to `StaticFrameProvider` / 1920×1080@30fps defaults in standard React apps.
 */
export function useSafeVideoConfig(): SafeVideoConfig {
  const staticCtx = useContext(StaticFrameContext);
  const remotionConfig = useRemotionVideoConfig();

  if (remotionConfig !== null && staticCtx?.frame === undefined) {
    return {
      width: staticCtx?.width ?? remotionConfig.width,
      height: staticCtx?.height ?? remotionConfig.height,
      fps: staticCtx?.fps ?? remotionConfig.fps,
      durationInFrames:
        staticCtx?.durationInFrames ?? remotionConfig.durationInFrames,
      isStatic: false,
      hasExplicitFrame: false,
    };
  }

  return {
    width:
      staticCtx?.width ??
      remotionConfig?.width ??
      DEFAULT_STATIC_VIDEO_CONFIG.width,
    height:
      staticCtx?.height ??
      remotionConfig?.height ??
      DEFAULT_STATIC_VIDEO_CONFIG.height,
    fps:
      staticCtx?.fps ?? remotionConfig?.fps ?? DEFAULT_STATIC_VIDEO_CONFIG.fps,
    durationInFrames:
      staticCtx?.durationInFrames ??
      remotionConfig?.durationInFrames ??
      DEFAULT_STATIC_VIDEO_CONFIG.durationInFrames,
    isStatic: true,
    hasExplicitFrame: staticCtx?.frame !== undefined,
  };
}

/**
 * Returns dual-unit timeline information (frames and seconds) safely across
 * Remotion compositions, Player embeds, and static/SSR environments.
 */
export function useSafeTime(fallbackFrame?: number): SafeTimeInfo {
  const frame = useSafeFrame(fallbackFrame);
  const {fps, durationInFrames, isStatic, hasExplicitFrame} =
    useSafeVideoConfig();
  const safeFps =
    fps > 0 && Number.isFinite(fps) ? fps : DEFAULT_STATIC_VIDEO_CONFIG.fps;

  return {
    frame,
    seconds: frame / safeFps,
    fps: safeFps,
    durationFrames: durationInFrames,
    durationSec: durationInFrames / safeFps,
    isStatic,
    hasExplicitFrame,
  };
}
