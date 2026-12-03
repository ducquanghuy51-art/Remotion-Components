import React, {createContext, useContext, useMemo} from 'react';
import {Internals} from 'remotion';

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
 * Safe drop-in replacement for Remotion's `useCurrentFrame()`.
 * Tracks the active Remotion timeline inside `<Composition>` / `<Player>`,
 * and safely falls back to `StaticFrameProvider` or a settled frame outside Remotion.
 */
export function useSafeFrame(fallbackFrame?: number): number {
  const staticCtx = useContext(StaticFrameContext);
  const canUseRemotionHooks = useContext(Internals.CanUseRemotionHooks);
  const timelineState = useContext(Internals.TimelineContext);
  const sequenceContext = useContext(Internals.SequenceContext);
  const unsafeConfig = Internals.useUnsafeVideoConfig();

  if (staticCtx?.frame !== undefined) {
    return staticCtx.frame;
  }

  if (canUseRemotionHooks && unsafeConfig !== null && timelineState !== null) {
    let rawFrame = timelineState.frame[unsafeConfig.id];
    if (rawFrame === undefined) {
      if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
        rawFrame = Internals.Timeline.getFrameForComposition(unsafeConfig.id);
      } else {
        rawFrame = 0;
      }
    }
    const clamped = Internals.Timeline.clampFrameToCompositionRange(
      rawFrame,
      unsafeConfig.durationInFrames
    );
    const contextOffset = sequenceContext
      ? sequenceContext.cumulatedFrom + sequenceContext.relativeFrom
      : 0;
    return (clamped - contextOffset) * (sequenceContext?.playbackRate ?? 1);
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
  const unsafeConfig = Internals.useUnsafeVideoConfig();

  if (unsafeConfig !== null && staticCtx?.frame === undefined) {
    return {
      width: staticCtx?.width ?? unsafeConfig.width,
      height: staticCtx?.height ?? unsafeConfig.height,
      fps: staticCtx?.fps ?? unsafeConfig.fps,
      durationInFrames: staticCtx?.durationInFrames ?? unsafeConfig.durationInFrames,
      isStatic: false,
    };
  }

  return {
    width: staticCtx?.width ?? unsafeConfig?.width ?? DEFAULT_STATIC_VIDEO_CONFIG.width,
    height: staticCtx?.height ?? unsafeConfig?.height ?? DEFAULT_STATIC_VIDEO_CONFIG.height,
    fps: staticCtx?.fps ?? unsafeConfig?.fps ?? DEFAULT_STATIC_VIDEO_CONFIG.fps,
    durationInFrames:
      staticCtx?.durationInFrames ??
      unsafeConfig?.durationInFrames ??
      DEFAULT_STATIC_VIDEO_CONFIG.durationInFrames,
    isStatic: true,
  };
}
