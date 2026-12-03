export {
  StaticFrameProvider,
  useSafeFrame,
  useSafeVideoConfig,
  useSafeTime,
  resolveTimingFrames,
  DEFAULT_STATIC_FRAME,
  DEFAULT_STATIC_VIDEO_CONFIG,
} from '../TimelineContext';
export type {
  StaticFrameProviderProps,
  StaticFrameContextValue,
  SafeVideoConfig,
  SafeTimeInfo,
  ResolveTimingFramesOptions,
} from '../TimelineContext';
export {
  useMotionProgress,
  EASING_PRESETS,
  applyEasing,
} from './useMotionProgress';
export type {
  EasingPreset,
  EffectQuality,
  StaticBehavior,
  BaseEffectProps,
  UseMotionProgressOptions,
  MotionProgressResult,
} from './useMotionProgress';
