export {DEFAULT_THEME, DARK_THEME, LIGHT_THEME} from './tokens';
export type {VideoTheme, PartialVideoTheme, MotionTimingProps} from './tokens';
export {VideoThemeProvider, useVideoTheme} from './ThemeContext';
export type {VideoThemeProviderProps} from './ThemeContext';
export {
  StaticFrameProvider,
  useSafeFrame,
  useSafeVideoConfig,
  DEFAULT_STATIC_FRAME,
  DEFAULT_STATIC_VIDEO_CONFIG,
} from './TimelineContext';
export type {
  StaticFrameProviderProps,
  StaticFrameContextValue,
  SafeVideoConfig,
} from './TimelineContext';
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
export {Fade} from './Fade';
export type {FadeProps} from './Fade';
export {SpringSlide} from './SpringSlide';
export type {SpringSlideProps} from './SpringSlide';
export {ClipWipe} from './ClipWipe';
export type {ClipWipeProps, WipeDirection} from './ClipWipe';
export {StageLayout} from './StageLayout';
export type {StageLayoutProps} from './StageLayout';
export {Latex, SvgLatex} from './Latex';
export type {LatexProps, SvgLatexProps} from './Latex';
