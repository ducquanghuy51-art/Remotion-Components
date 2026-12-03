export {
  DEFAULT_THEME,
  DARK_THEME,
  LIGHT_THEME,
  ACADEMIC_PAPER_THEME,
  HIGH_CONTRAST_THEME,
} from './tokens';
export type {
  VideoTheme,
  PartialVideoTheme,
  VideoThemeEffects,
  VideoThemeLayout,
  MotionTimingProps,
} from './tokens';
export {VideoThemeProvider, useVideoTheme} from './ThemeContext';
export type {VideoThemeProviderProps} from './ThemeContext';
export {SeedProvider, useDeterministicSeed} from './SeedContext';
export type {SeedProviderProps, SeedContextValue} from './SeedContext';
export {
  RenderCapabilitiesProvider,
  useRenderCapabilities,
} from './RenderCapabilitiesContext';
export type {
  RenderCapabilitiesProviderProps,
  RenderCapabilitiesContextValue,
  RenderEnvironment,
} from './RenderCapabilitiesContext';
export {
  StaticFrameProvider,
  useSafeFrame,
  useSafeVideoConfig,
  useSafeTime,
  resolveTimingFrames,
  computeSubTimelineFrame,
  DEFAULT_STATIC_FRAME,
  DEFAULT_STATIC_VIDEO_CONFIG,
  useMotionProgress,
  EASING_PRESETS,
  applyEasing,
} from './timeline';
export type {
  StaticFrameProviderProps,
  StaticFrameContextValue,
  SubTimelineTransform,
  SafeVideoConfig,
  SafeTimeInfo,
  ResolveTimingFramesOptions,
  EasingPreset,
  EffectQuality,
  StaticBehavior,
  BaseEffectProps,
  UseMotionProgressOptions,
  MotionProgressResult,
} from './timeline';
export {
  mapDomainToSvg,
  computePolylineLength,
  niceTickValues,
  piTickValues,
  formatPiLatex,
  sampleCurveSegments,
  clipLineToBox,
  clipPolygonHalfPlane,
  projectCavalier3D,
  projectOrbit3D,
  buildSpringCoilPath,
  traceStreamline2D,
  solveOdeRK4,
  generatePolygonVertices,
  sampleSpectralCurve,
  computeHistogramBins,
  binNumericValues,
  computeQuartiles,
  computeLinearRegression,
  computeQuadraticRegression,
} from './geometry';
export type {
  Point2D,
  Point3D,
  ProjectedPoint,
  StreamlineBounds,
  OdeSample,
  SpectralPeakInput,
  HistogramBinInput,
  ComputedHistogramBin,
  QuartileSummary,
  LinearRegressionResult,
  QuadraticRegressionResult,
} from './geometry';
export {
  Fade,
  SpringSlide,
  ClipWipe,
  ScalePop,
  StaggerGroup,
} from './motion';
export type {
  FadeProps,
  SpringSlideProps,
  ClipWipeProps,
  WipeDirection,
  ScalePopProps,
  StaggerGroupProps,
  StaggerEffect,
  StaggerOrder,
  StaggerLayout,
} from './motion';
export {
  SpotlightMask,
  HighlighterSweep,
  PulseWave,
  SvgPulseWave,
  AuroraMeshBackdrop,
  DotGridBackdrop,
  ParticleField,
  FilmGrainOverlay,
  TiltCard3D,
  MotionBlurTrail,
} from './effects';
export type {
  SpotlightMaskProps,
  SpotlightTarget,
  SpotlightShape,
  HighlighterSweepProps,
  HighlightVariant,
  PulseWaveProps,
  SvgPulseWaveProps,
  PulseWaveMode,
  AuroraMeshBackdropProps,
  DotGridBackdropProps,
  DotGridVariant,
  DotGridShape,
  ParticleFieldProps,
  ParticlePreset,
  FilmGrainOverlayProps,
  TiltCard3DProps,
  TiltCardMode,
  MotionBlurTrailProps,
} from './effects';
export {
  StageLayout,
  STAGE_Z_LAYERS,
  computeStageSafeInsets,
  deriveStageContextValue,
  useStageContext,
} from './StageLayout';
export type {
  StageLayoutProps,
  StageOrientation,
  StageSafeAreaPreset,
  StageSafeInsets,
  StageContextValue,
} from './StageLayout';
export {SafeAreaBox} from './SafeAreaBox';
export type {SafeAreaBoxProps} from './SafeAreaBox';
export {Latex, SvgLatex, colorizeLatex} from './Latex';
export type {
  LatexProps,
  SvgLatexProps,
  LatexColorMap,
  LatexColorValue,
} from './Latex';
export {
  MathBackendProvider,
  useMathBackend,
  KATEX_DOM_BACKEND,
} from './MathBackendContext';
export type {
  MathBackendProviderProps,
  MathRenderBackend,
  MathRenderRequest,
  MathRenderOutput,
} from './MathBackendContext';
export {
  DEFAULT_KATEX_FONT_SPECS,
  extractPrimaryFontFamily,
  getThemeFontSpecs,
  waitForCoreFonts,
  useWaitForCoreFonts,
} from './fonts';
export type {
  CoreFontSpec,
  FontFaceSetLike,
  WaitForCoreFontsOptions,
  UseWaitForCoreFontsOptions,
  CoreFontsReadinessResult,
} from './fonts';
export {useSvgId} from './useSvgId';
export {
  parseHexRgb,
  parseRgbColor,
  toRgba,
  lerpRgbColor,
  isBrightColor,
  getRelativeLuminance,
  getContrastRatio,
  pickReadableTextColor,
} from './colorUtils';
