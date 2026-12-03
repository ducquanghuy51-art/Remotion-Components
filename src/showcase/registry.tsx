import React from 'react';
import {AbsoluteFill} from 'remotion';
import {
  DefiniteIntegral,
  PROBABILITY_STATS_DURATION_FRAMES,
  ProbabilityStatisticsPresentation,
} from '../examples';
import {
  ACADEMIC_PAPER_THEME,
  AnimatedNumber,
  ArcMotion,
  AtmosphericVignette,
  AuroraMeshBackdrop,
  BackdropStage,
  type BackdropStagePreset,
  BlueprintGridBackdrop,
  BlurFocusReveal,
  CameraRig,
  ClipWipe,
  ConstellationBackdrop,
  ContourWaveBackdrop,
  DARK_THEME,
  DepthParallaxStack,
  DotGridBackdrop,
  EmphasisImpulse,
  EquationSweep,
  Fade,
  FilmGrainOverlay,
  FlipCard3D,
  getThemeFontSpecs,
  GlassSurface,
  HIGH_CONTRAST_THEME,
  HighlighterSweep,
  KATEX_DOM_BACKEND,
  KineticText,
  Latex,
  LeaderCallout,
  LeaderCalloutGroup,
  LIGHT_THEME,
  MaskedRise,
  MathBackendProvider,
  type MathRenderBackend,
  MorphContainer,
  MotionBeat,
  MotionBlurTrail,
  MotionChoreography,
  ParallaxLayer,
  ParticleField,
  pickReadableTextColor,
  PrismSplitReveal,
  PulseWave,
  RenderCapabilitiesProvider,
  SafeAreaBox,
  ScalePop,
  SeedProvider,
  ShimmerSheen,
  SpotlightMask,
  SpringSlide,
  STAGE_Z_LAYERS,
  StageLayout,
  StaggerGroup,
  StaticFrameProvider,
  StrokeDraw,
  SvgLatex,
  SvgLeaderCallout,
  SvgMotionGroup,
  SvgPulseWave,
  TiltCard3D,
  useMotionProgress,
  useRenderCapabilities,
  useSafeFrame,
  useSafeTime,
  useSafeVideoConfig,
  useStageContext,
  useVideoTheme,
  VideoThemeProvider,
} from '@lib/core';
import {
  BentoGridFrame,
  CalloutBox,
  ComparisonFrame,
  FocusInsetFrame,
  LowerThird,
  SlideFrame,
  SplitFrame,
  StepBadge,
  TitleCard,
} from '@lib/general';
import {
  AnimatedCurve,
  AsymptoteLine,
  CobwebPlot,
  CombinatorialGrid,
  CoordinatePlane,
  DihedralAngleMarker,
  FormulaReveal,
  GeoAngle,
  GeoCircle,
  GeoLine,
  GeometryCanvas,
  GeoPoint,
  GeoPolygon,
  GeoSegment,
  HalfPlaneRegion,
  ModularCircle,
  NumberLine,
  OxyzAxes,
  PointMarker,
  Polyhedron3D,
  ProbabilityTree,
  RiemannSum,
  ShadedArea,
  SignTable,
  SolidOfRevolution,
  Space3DCanvas,
  SpacePlaneSlice,
  SpaceSegment,
  StepDerivation,
  TangentLine,
  TermGrouping,
  UnitCircle,
  VariationTable,
  VectorArrow,
  VennDiagram,
} from '@lib/math';
import {
  CircularMotionRig,
  CollisionTrack,
  ElectricCircuit,
  ElectromagneticInduction,
  EnergyBarGauge,
  EnergyLevelDiagram,
  FieldLines2D,
  ForceVector,
  GasPistonChamber,
  InclinedPlaneRig,
  KeplerOrbit,
  NuclearDecayView,
  PendulumRig,
  PhasorDiagram,
  PhysicsStage,
  PulleySystem,
  RayOpticsBench,
  RigidBodyPivot,
  RlcPhasor,
  SpringOscillator,
  StandingWave,
  ThermoCycleDiagram,
  TrajectoryMotion,
  VectorSumDiagram,
  WaveInterference2D,
  WaveVisualizer,
  YoungSlitPattern,
} from '@lib/physics';
import {
  BeakerVessel,
  BohrAtom,
  CrystalLattice3D,
  ElectrochemicalCell,
  EnergyProfile,
  EquilibriumShiftLab,
  HessCycleDiagram,
  LabApparatus,
  MoleculeDiagram,
  OrbitalDiagram,
  OrganicStructureBuilder,
  PeriodicTableHighlight,
  PhaseDiagramPT,
  ReactionEquation,
  ReactionKineticsView,
  SpectrumAnalyzer,
  TitrationBench,
} from '@lib/chemistry';
import {
  BarChart,
  BoxPlotChart,
  ComboChart,
  ComparisonMatrix,
  DataTable,
  FunnelChart,
  HeatmapMatrix,
  HistogramChart,
  KpiStatCard,
  LineChart,
  PieDonutChart,
  RadarChart,
  ScatterRegressionChart,
  TraceTruthTable,
  WaterfallChart,
} from '@lib/charts';
import {
  CodeAnnotation,
  CodeDiff,
  CodeReveal,
  CodeStepPlayer,
  CodeWindow,
  ExecutionWatchPanel,
  FileTreeExplorer,
  HttpApiPlayground,
  LineHighlighter,
  NotebookCodeCell,
  PseudocodeBlock,
  TerminalConsole,
} from '@lib/code';
import {
  LIBRARY_SUBGROUPS,
  resolveItemSubgroup,
  type LibrarySubgroup,
  type ShowcaseLibraryId,
} from './subgroups';

export {LIBRARY_SUBGROUPS, type LibrarySubgroup, type ShowcaseLibraryId};

export interface PropDoc {
  name: string;
  type: string;
  defaultValue: string;
  description: string;
}

export interface ShowcaseScene {
  label: string;
  frame: number;
}

export interface ShowcaseItem {
  id: string;
  libraryId: ShowcaseLibraryId;
  libraryLabel: string;
  subgroupId: string;
  subgroupLabel: string;
  packageName: string;
  name: string;
  filePath: string;
  summary: string;
  durationInFrames: number;
  fps: number;
  width: number;
  height: number;
  demoComponent: React.FC;
  usageCode: string;
  props: PropDoc[];
  scenes?: ShowcaseScene[];
  /** Enables live 16:9 / 9:16 / 1:1 viewport switching in the Showcase preview bar. */
  supportsMultiAspect?: boolean;
}

type RawShowcaseItem = Omit<ShowcaseItem, 'subgroupId' | 'subgroupLabel'>;

const LatexDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <StageLayout padding={64}>
      <div style={{display: 'flex', flexDirection: 'column', gap: 36, alignItems: 'center', width: '100%'}}>
        <Fade inFrames={16}>
          <Latex
            latex="\int_0^2 x^2 \, dx = \left[ \frac{x^3}{3} \right]_0^2 = \frac{8}{3}"
            displayMode
            fontSize={66}
            color={theme.colors.textPrimary}
            colorMap={{
              'x^2': 0,
              'dx': 1,
              '\\frac{x^3}{3}': 'accent',
              '\\frac{8}{3}': 'success',
            }}
            spokenLabel="Tích phân xác định từ 0 đến 2 của x bình phương dx bằng tám phần ba"
          />
        </Fade>
        <Fade delayFrames={14} inFrames={16}>
          <Latex
            latex="E = m c^2, \quad \vec{F} = m\vec{a}, \quad \Delta H^\circ = -285.8\text{ kJ/mol}"
            fontSize={38}
            color={theme.colors.textSecondary}
            colorMap={{
              E: 0,
              m: 1,
              'c^2': 'warning',
              '\\vec{F}': 0,
              '\\vec{a}': 2,
              '-285.8': 'danger',
            }}
            spokenLabel="Công thức năng lượng Einstein, định luật II Newton và biến thiên enthalpy chuẩn"
          />
        </Fade>
        <Fade delayFrames={26} inFrames={16}>
          <div
            style={{
              display: 'flex',
              gap: 18,
              alignItems: 'center',
              flexWrap: 'wrap',
              justifyContent: 'center',
              padding: '14px 24px',
              borderRadius: theme.layout.radiusMd,
              backgroundColor: theme.colors.surface,
              border: `1px solid ${theme.colors.border}`,
              fontSize: 22,
              fontFamily: theme.typography.monoFamily,
              color: theme.colors.textMuted,
            }}
          >
            <span>colorMap synced to theme.colors.seriesPalette</span>
            <span style={{color: theme.colors.seriesPalette[0], fontWeight: 700}}>series:0</span>
            <span style={{color: theme.colors.seriesPalette[1], fontWeight: 700}}>series:1</span>
            <span style={{color: theme.colors.success, fontWeight: 700}}>success</span>
            <span style={{color: theme.colors.warning, fontWeight: 700}}>warning</span>
            <span style={{color: theme.colors.accent, fontWeight: 700}}>role=&quot;math&quot; + spokenLabel</span>
          </div>
        </Fade>
      </div>
    </StageLayout>
  );
};

const DEMO_PURE_SVG_MATH_BACKEND: MathRenderBackend = {
  id: 'demo-vector-svg',
  supportsPureSvg: true,
  render: ({latex, color, theme}) => {
    const cleanText = latex
      .replace(/\\textcolor\{[^}]*\}\{([^}]*)\}/g, '$1')
      .replace(/\\vec\{([^}]*)\}/g, '$1⃗')
      .replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, '$1 / $2');
    return {
      kind: 'svg',
      viewBox: '0 0 420 96',
      widthPx: 420,
      heightPx: 96,
      svgMarkup: `<g>
        <rect x="6" y="8" width="408" height="80" rx="14" fill="${theme.colors.surfaceElevated}" stroke="${color}" stroke-width="2" />
        <text x="210" y="56" text-anchor="middle" fill="${color}" font-size="30" font-weight="700" font-family="serif">${cleanText}</text>
      </g>`,
    };
  },
};

const MathBackendProviderDemo: React.FC = () => {
  const theme = useVideoTheme();
  const fontSpecs = getThemeFontSpecs(theme, true);
  const uniqueFamilies = Array.from(new Set(fontSpecs.map((s) => s.family)));

  return (
    <StageLayout padding={56}>
      <div style={{display: 'flex', flexDirection: 'column', gap: 28, width: '100%'}}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
            gap: 28,
            width: '100%',
          }}
        >
          <div
            style={{
              backgroundColor: theme.colors.surface,
              border: `1px solid ${theme.colors.border}`,
              borderRadius: theme.layout.radiusLg,
              padding: 28,
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
            }}
          >
            <div style={{fontSize: 22, fontWeight: 700, color: theme.colors.accent, fontFamily: theme.typography.monoFamily}}>
              1. Default: KATEX_DOM_BACKEND (&lt;foreignObject&gt;)
            </div>
            <div style={{fontSize: 20, color: theme.colors.textMuted}}>
              Backend ID: <strong style={{color: theme.colors.textPrimary}}>{KATEX_DOM_BACKEND.id}</strong> · supportsPureSvg: false
            </div>
            <svg viewBox="0 0 560 150" style={{width: '100%', height: 'auto', display: 'block'}}>
              <rect
                x={8}
                y={8}
                width={544}
                height={134}
                rx={theme.layout.radiusMd}
                fill={theme.colors.background}
                stroke={theme.colors.border}
              />
              <SvgLatex
                latex="\vec{F} = m\vec{a} \implies a = \frac{F}{m}"
                x={280}
                y={75}
                boxWidth={500}
                boxHeight={100}
                fontSize={38}
                colorMap={{'\\vec{F}': 0, 'm': 1, '\\vec{a}': 2}}
                spokenLabel="Lực bằng khối lượng nhân gia tốc"
              />
            </svg>
          </div>

          <MathBackendProvider backend={DEMO_PURE_SVG_MATH_BACKEND}>
            <div
              style={{
                backgroundColor: theme.colors.surface,
                border: `1px solid ${theme.colors.accent}`,
                borderRadius: theme.layout.radiusLg,
                padding: 28,
                display: 'flex',
                flexDirection: 'column',
                gap: 16,
              }}
            >
              <div style={{fontSize: 22, fontWeight: 700, color: theme.colors.success, fontFamily: theme.typography.monoFamily}}>
                2. Custom Pure-SVG Backend (Zero &lt;foreignObject&gt;)
              </div>
              <div style={{fontSize: 20, color: theme.colors.textMuted}}>
                Backend ID: <strong style={{color: theme.colors.textPrimary}}>{DEMO_PURE_SVG_MATH_BACKEND.id}</strong> · supportsPureSvg: true
              </div>
              <svg viewBox="0 0 560 150" style={{width: '100%', height: 'auto', display: 'block'}}>
                <rect
                  x={8}
                  y={8}
                  width={544}
                  height={134}
                  rx={theme.layout.radiusMd}
                  fill={theme.colors.background}
                  stroke={theme.colors.border}
                />
                <SvgLatex
                  latex="a = \frac{F}{m}"
                  x={280}
                  y={75}
                  fontSize={34}
                  color={theme.colors.success}
                  spokenLabel="Gia tốc bằng lực chia khối lượng dạng vector SVG thuần"
                />
              </svg>
            </div>
          </MathBackendProvider>
        </div>

        <div
          style={{
            backgroundColor: theme.colors.surface,
            border: `1px solid ${theme.colors.border}`,
            borderRadius: theme.layout.radiusLg,
            padding: '22px 28px',
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
          }}
        >
          <div style={{fontSize: 22, fontWeight: 700, color: theme.colors.warning, fontFamily: theme.typography.monoFamily}}>
            Headless Font Readiness Guard · waitForCoreFonts() &amp; useWaitForCoreFonts()
          </div>
          <div style={{fontSize: 20, color: theme.colors.textSecondary}}>
            Auto-tracks <strong>{fontSpecs.length}</strong> font faces (Vietnamese UI + Mono + KaTeX) via Remotion{' '}
            <code style={{fontFamily: theme.typography.monoFamily}}>delayRender()</code> to prevent FOUT on frame 0:
          </div>
          <div style={{display: 'flex', gap: 12, flexWrap: 'wrap'}}>
            {uniqueFamilies.map((family) => (
              <span
                key={family}
                style={{
                  padding: '6px 14px',
                  borderRadius: theme.layout.radiusSm,
                  backgroundColor: theme.colors.background,
                  border: `1px solid ${theme.colors.border}`,
                  color: theme.colors.textPrimary,
                  fontSize: 18,
                  fontFamily: theme.typography.monoFamily,
                }}
              >
                {family}
              </span>
            ))}
          </div>
        </div>
      </div>
    </StageLayout>
  );
};

const FadeDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <StageLayout padding={80}>
      <div style={{display: 'flex', flexDirection: 'column', gap: 36, alignItems: 'center'}}>
        <Fade inFrames={22} outFrames={14} totalFrames={90} easing="editorialOut" blurPx={8}>
          <div
            style={{
              fontSize: 72,
              fontWeight: 700,
              color: theme.colors.textPrimary,
              letterSpacing: '-0.02em',
            }}
          >
            Editorial Fade + Optical Blur
          </div>
        </Fade>
        <Fade delayFrames={14} inFrames={20} fromOpacity={0.22} toOpacity={1} easing="emphasizedDecelerate">
          <div
            style={{
              padding: '16px 32px',
              borderRadius: theme.layout.radiusMd,
              backgroundColor: theme.colors.surface,
              border: `1px solid ${theme.colors.border}`,
              fontSize: 30,
              color: theme.colors.accent,
              fontFamily: theme.typography.monoFamily,
            }}
          >
            fromOpacity: 0.22 → 1.00 · exit=&quot;emphasizedAccelerate&quot;
          </div>
        </Fade>
      </div>
    </StageLayout>
  );
};

const SpringSlideDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <StageLayout padding={80}>
      <div style={{display: 'flex', flexDirection: 'column', gap: 28, alignItems: 'center'}}>
        <SpringSlide fromY={64} fromOpacity={0} springPreset="editorial" totalFrames={90} exit="auto">
          <div style={{fontSize: 64, fontWeight: 700, color: theme.colors.textPrimary}}>
            Perceptual Spring &amp; Auto Exit
          </div>
        </SpringSlide>
        <SpringSlide fromX={-160} fromY={24} arcHeight={-54} delayFrames={10} springPreset="bouncy" fromOpacity={0}>
          <div
            style={{
              padding: '16px 28px',
              borderRadius: theme.layout.radiusMd,
              backgroundColor: theme.colors.surface,
              border: `2px solid ${theme.colors.accent}`,
              fontSize: 32,
              fontWeight: 600,
              color: theme.colors.accent,
            }}
          >
            springPreset=&quot;bouncy&quot; · Disney arcHeight=&#123;-54&#125; · fromOpacity=&#123;0&#125;
          </div>
        </SpringSlide>
      </div>
    </StageLayout>
  );
};

const ClipWipeDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <StageLayout padding={72}>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 28, width: '100%', maxWidth: 1320}}>
        {[
          {dir: 'ltr' as const, label: 'ltr · editorialOut · featherPx=28', feather: 28, delay: 0, color: theme.colors.accent},
          {dir: 'center-x' as const, label: 'center-x · Symmetrical Open', feather: 0, delay: 10, color: theme.colors.success},
          {dir: 'circle' as const, label: 'circle · Radial Iris Clip', feather: 0, delay: 20, color: theme.colors.warning},
          {dir: 'diagonal' as const, label: 'diagonal · Polygon Sweep', feather: 0, delay: 30, color: theme.colors.seriesPalette[1]},
        ].map((item) => (
          <ClipWipe
            key={item.dir}
            direction={item.dir}
            delayFrames={item.delay}
            durationFrames={34}
            featherPx={item.feather}
          >
            <div
              style={{
                padding: '32px 28px',
                backgroundColor: theme.colors.surface,
                border: `2px solid ${item.color}`,
                borderRadius: theme.layout.radiusLg,
                fontSize: 30,
                fontWeight: 700,
                color: theme.colors.textPrimary,
                textAlign: 'center',
              }}
            >
              {item.label}
            </div>
          </ClipWipe>
        ))}
      </div>
    </StageLayout>
  );
};

const StageInfoBadge: React.FC = () => {
  const theme = useVideoTheme();
  const stage = useStageContext();
  return (
    <div style={{display: 'flex', flexDirection: 'column', gap: 16}}>
      <div style={{fontSize: 48, fontWeight: 700, color: theme.colors.textPrimary}}>
        StageLayout &amp; Safe-Area Context
      </div>
      <div style={{fontSize: 28, color: theme.colors.textMuted}}>
        orientation: {stage.orientation} · aspect: {stage.aspectRatio.toFixed(2)} · safeArea:{' '}
        {stage.safeArea} ({stage.safeInsets.left}px H / {stage.safeInsets.top}px V)
      </div>
    </div>
  );
};

const StageLayoutDemo: React.FC = () => {
  const {width, height} = useSafeVideoConfig();
  const preset = height > width ? 'social-vertical' : 'broadcast-title';
  return (
    <StageLayout safeArea={preset} applySafeInsets showSafeGuides align="start">
      <StageInfoBadge />
    </StageLayout>
  );
};

const SafeAreaBoxDemo: React.FC = () => {
  const theme = useVideoTheme();
  const landscapeScale = 0.56;
  const portraitScale = 0.45;
  return (
    <StageLayout padding={48}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 48,
          width: '100%',
          height: '100%',
        }}
      >
        <div
          style={{
            position: 'relative',
            width: Math.round(1920 * landscapeScale),
            height: Math.round(1080 * landscapeScale),
            borderRadius: theme.layout.radiusLg,
            overflow: 'hidden',
            border: `1px solid ${theme.colors.border}`,
            flexShrink: 0,
          }}
        >
          <div
            style={{
              width: 1920,
              height: 1080,
              transform: `scale(${landscapeScale})`,
              transformOrigin: 'top left',
            }}
          >
            <StaticFrameProvider frame={120} width={1920} height={1080} fps={30}>
              <StageLayout safeArea="broadcast-title" showSafeGuides>
                <AuroraMeshBackdrop intensity={0.7} />
                <SafeAreaBox>
                  <CalloutBox label="16:9 Broadcast Title Safe">
                    Full-bleed backdrop stays edge-to-edge while SafeAreaBox pads foreground copy cleanly inside TV/Player safe margins.
                  </CalloutBox>
                </SafeAreaBox>
              </StageLayout>
            </StaticFrameProvider>
          </div>
        </div>

        <div
          style={{
            position: 'relative',
            width: Math.round(1080 * portraitScale),
            height: Math.round(1920 * portraitScale),
            borderRadius: theme.layout.radiusLg + 4,
            overflow: 'hidden',
            border: `1px solid ${theme.colors.border}`,
            flexShrink: 0,
          }}
        >
          <div
            style={{
              width: 1080,
              height: 1920,
              transform: `scale(${portraitScale})`,
              transformOrigin: 'top left',
            }}
          >
            <StaticFrameProvider frame={120} width={1080} height={1920} fps={30}>
              <StageLayout safeArea="social-vertical" showSafeGuides>
                <DotGridBackdrop variant="pattern" />
                <SafeAreaBox justify="center">
                  <SplitFrame
                    padding={24}
                    gap={28}
                    left={
                      <StepBadge
                        step="9:16"
                        label="Auto Portrait Stack"
                        description="Avoids Shorts/Reels HUD"
                      />
                    }
                    right={
                      <CalloutBox label="Vertical Safe">
                        <Latex latex="\int_a^b f(x)\,dx = F(b) - F(a)" fontSize={36} />
                      </CalloutBox>
                    }
                  />
                </SafeAreaBox>
              </StageLayout>
            </StaticFrameProvider>
          </div>
        </div>
      </div>
    </StageLayout>
  );
};

const SeedProviderDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <StageLayout padding={56}>
      <div style={{display: 'flex', flexDirection: 'column', gap: 24, width: '100%', height: '100%'}}>
        <div style={{fontSize: 38, fontWeight: 700, color: theme.colors.textPrimary}}>
          SeedProvider — Hierarchical Deterministic Entropy (Zero Duplicate Siblings)
        </div>
        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, flex: 1}}>
          {['slide-optics', 'slide-thermo'].map((scopeSeed, idx) => (
            <div
              key={scopeSeed}
              style={{
                position: 'relative',
                borderRadius: theme.layout.radiusLg,
                border: `1px solid ${theme.colors.border}`,
                backgroundColor: theme.colors.surface,
                overflow: 'hidden',
                padding: 28,
              }}
            >
              <SeedProvider seed={scopeSeed}>
                <ParticleField preset="electrons" count={18} />
                <div style={{position: 'relative', zIndex: STAGE_Z_LAYERS.content}}>
                  <StepBadge
                    step={idx + 1}
                    label={`SeedProvider("${scopeSeed}")`}
                    description="Children omit manual seed prop yet generate unique trajectories"
                  />
                </div>
              </SeedProvider>
            </div>
          ))}
        </div>
      </div>
    </StageLayout>
  );
};

const VideoThemeProviderDemo: React.FC = () => (
  <StageLayout padding={44}>
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
        gridTemplateRows: 'repeat(2, minmax(0, 1fr))',
        gap: 24,
        width: '100%',
        height: '100%',
      }}
    >
      {[
        {label: 'DARK_THEME', desc: 'Default studio dark', preset: DARK_THEME, latex: 'E = mc^2'},
        {label: 'LIGHT_THEME', desc: 'Crisp editorial light', preset: LIGHT_THEME, latex: 'a^2 + b^2 = c^2'},
        {label: 'ACADEMIC_PAPER_THEME', desc: 'Warm textbook ivory', preset: ACADEMIC_PAPER_THEME, latex: '\\int_0^1 x^2\\,dx = \\frac{1}{3}'},
        {label: 'HIGH_CONTRAST_THEME', desc: 'WCAG AAA projector contrast', preset: HIGH_CONTRAST_THEME, latex: 'F = G\\frac{m_1 m_2}{r^2}'},
      ].map((card, i) => (
        <VideoThemeProvider key={card.label} theme={card.preset}>
          <div
            style={{
              width: '100%',
              height: '100%',
              padding: card.preset.layout.panelPadding,
              borderRadius: card.preset.layout.radiusLg,
              backgroundColor: card.preset.colors.background,
              border: `1px solid ${card.preset.colors.border}`,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: 18,
              boxSizing: 'border-box',
            }}
          >
            <StepBadge step={i + 1} label={card.label} description={card.desc} size={52} />
            <CalloutBox label={`radiusMd: ${card.preset.layout.radiusMd}px · strokeBold: ${card.preset.layout.strokeBold}px`}>
              <Latex latex={card.latex} fontSize={30} />
            </CalloutBox>
          </div>
        </VideoThemeProvider>
      ))}
    </div>
  </StageLayout>
);

const SubTimelineReadout: React.FC<{label: string; accent: string}> = ({label, accent}) => {
  const theme = useVideoTheme();
  const localFrame = useSafeFrame();
  const progress = Math.min(1, Math.max(0, localFrame / 45));

  return (
    <div
      style={{
        backgroundColor: theme.colors.surface,
        border: `1px solid ${theme.colors.border}`,
        borderRadius: theme.layout.radiusMd,
        padding: 20,
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
      }}
    >
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <span style={{fontSize: 20, fontWeight: 700, color: accent, fontFamily: theme.typography.monoFamily}}>
          {label}
        </span>
        <span style={{fontSize: 20, fontWeight: 700, color: theme.colors.textPrimary, fontFamily: theme.typography.monoFamily}}>
          f = {localFrame.toFixed(1)}
        </span>
      </div>
      <div
        style={{
          height: 16,
          width: '100%',
          borderRadius: 999,
          backgroundColor: theme.colors.background,
          overflow: 'hidden',
          border: `1px solid ${theme.colors.border}`,
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${Math.round(progress * 100)}%`,
            backgroundColor: accent,
          }}
        />
      </div>
    </div>
  );
};

const StaticFrameProviderDemo: React.FC = () => {
  const theme = useVideoTheme();
  const sampleBars = [
    {label: 'Q1', value: 42},
    {label: 'Q2', value: 78},
    {label: 'Q3', value: 64},
    {label: 'Q4', value: 95},
  ];
  return (
    <StageLayout padding={44}>
      <div style={{display: 'flex', flexDirection: 'column', gap: 24, width: '100%'}}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
            gap: 24,
            width: '100%',
          }}
        >
          {[
            {frame: 6, label: 'Pinned: frame={6}'},
            {frame: 22, label: 'Pinned: frame={22}'},
            {frame: 120, label: 'Pinned: frame={120}'},
          ].map((snap) => (
            <div
              key={snap.frame}
              style={{
                backgroundColor: theme.colors.surface,
                border: `1px solid ${theme.colors.border}`,
                borderRadius: theme.layout.radiusMd,
                padding: 20,
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
              }}
            >
              <div
                style={{
                  fontSize: 20,
                  fontWeight: 700,
                  color: theme.colors.accent,
                  fontFamily: theme.typography.monoFamily,
                }}
              >
                {snap.label}
              </div>
              <StaticFrameProvider frame={snap.frame} fps={30}>
                <BarChart data={sampleBars} width={520} height={300} showValues />
              </StaticFrameProvider>
            </div>
          ))}
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
            gap: 24,
            width: '100%',
          }}
        >
          <SubTimelineReadout label="Root timeline (1.0x)" accent={theme.colors.accent} />
          <StaticFrameProvider playbackRate={0.5}>
            <SubTimelineReadout label="Sub-timeline: playbackRate={0.5}" accent={theme.colors.warning} />
          </StaticFrameProvider>
          <StaticFrameProvider offsetFrames={12} loopFrames={45}>
            <SubTimelineReadout label="Sub-timeline: offset=12 loop=45" accent={theme.colors.success} />
          </StaticFrameProvider>
        </div>
      </div>
    </StageLayout>
  );
};

const RenderCapabilitiesTile: React.FC<{title: string; badgeBg: string}> = ({
  title,
  badgeBg,
}) => {
  const theme = useVideoTheme();
  const caps = useRenderCapabilities();
  const time = useSafeTime();
  const badgeText = pickReadableTextColor(badgeBg);

  return (
    <TiltCard3D padding={28} borderRadius={18} style={{height: '100%'}}>
      <div style={{display: 'flex', flexDirection: 'column', gap: 18, height: '100%'}}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
          }}
        >
          <span
            style={{
              fontSize: 28,
              fontWeight: 700,
              color: theme.colors.textPrimary,
            }}
          >
            {title}
          </span>
          <span
            style={{
              padding: '6px 14px',
              borderRadius: 999,
              backgroundColor: badgeBg,
              color: badgeText,
              fontFamily: theme.typography.monoFamily,
              fontSize: 18,
              fontWeight: 700,
            }}
          >
            {caps.quality}
          </span>
        </div>

        <div
          style={{
            fontFamily: theme.typography.monoFamily,
            fontSize: 20,
            color: theme.colors.textSecondary,
            lineHeight: 1.5,
          }}
        >
          <div>reducedMotion: {String(caps.reducedMotion)}</div>
          <div>environment: {caps.environment}</div>
          <div>
            t = {time.seconds.toFixed(2)}s (frame {time.frame} @ {time.fps}fps)
          </div>
        </div>

        <div
          style={{
            marginTop: 'auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingTop: 12,
          }}
        >
          <ScalePop durationSec={0.8} fromScale={0.8}>
            <Latex latex="F = m \cdot a" fontSize={32} />
          </ScalePop>
          <PulseWave size={96} maxRadius={42} periodSec={1.5} />
        </div>
      </div>
    </TiltCard3D>
  );
};

const RenderCapabilitiesProviderDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <StageLayout padding={64}>
      <div style={{display: 'flex', flexDirection: 'column', gap: 28, width: '100%'}}>
        <div style={{fontSize: 40, fontWeight: 700, color: theme.colors.textPrimary}}>
          RenderCapabilitiesProvider — Global Quality, Reduced Motion &amp; Dual-Unit Time
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
            gap: 28,
            width: '100%',
            height: 460,
          }}
        >
          <RenderCapabilitiesProvider quality="balanced" environment="player">
            <RenderCapabilitiesTile title="Balanced Player" badgeBg={theme.colors.accent} />
          </RenderCapabilitiesProvider>
          <RenderCapabilitiesProvider quality="fast" environment="player">
            <RenderCapabilitiesTile title="Fast Draft Tier" badgeBg={theme.colors.warning} />
          </RenderCapabilitiesProvider>
          <RenderCapabilitiesProvider quality="balanced" reducedMotion environment="static">
            <RenderCapabilitiesTile title="Reduced Motion" badgeBg={theme.colors.success} />
          </RenderCapabilitiesProvider>
        </div>
      </div>
    </StageLayout>
  );
};

const UseMotionProgressDemo: React.FC = () => {
  const theme = useVideoTheme();
  const tracks = [
    {label: 'editorialOut (Bezier)', easing: 'editorialOut' as const, color: theme.colors.accent},
    {label: 'emphasizedDecelerate', easing: 'emphasizedDecelerate' as const, color: theme.colors.success},
    {label: 'anticipate (Pullback)', easing: 'anticipate' as const, color: theme.colors.warning},
    {label: 'springPreset="bouncy"', springPreset: 'bouncy' as const, easing: 'spring' as const, color: theme.colors.seriesPalette[1]},
    {label: 'rate: thereAndBack', rateFunction: 'thereAndBack' as const, color: theme.colors.danger},
  ];

  const TrackRow: React.FC<{item: (typeof tracks)[number]}> = ({item}) => {
    const {progress, velocity, phase} = useMotionProgress({
      delayFrames: 6,
      durationFrames: 45,
      easing: item.easing ?? 'linear',
      springPreset: item.springPreset,
      rateFunction: item.rateFunction,
      outFrames: 12,
      totalFrames: 90,
    });
    const clamped = Math.max(0, Math.min(1, progress));

    return (
      <div style={{display: 'flex', alignItems: 'center', gap: 20, width: '100%'}}>
        <div
          style={{
            width: 320,
            fontFamily: theme.typography.monoFamily,
            fontSize: 21,
            fontWeight: 600,
            color: theme.colors.textPrimary,
          }}
        >
          {item.label}
        </div>
        <div
          style={{
            flex: 1,
            height: 22,
            borderRadius: 999,
            backgroundColor: theme.colors.surface,
            border: `1px solid ${theme.colors.border}`,
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: `${(clamped * 100).toFixed(2)}%`,
              height: '100%',
              borderRadius: 999,
              backgroundColor: item.color,
            }}
          />
        </div>
        <div
          style={{
            width: 240,
            textAlign: 'right',
            fontFamily: theme.typography.monoFamily,
            fontSize: 19,
            color: theme.colors.textMuted,
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          {(progress * 100).toFixed(0)}% · v={velocity.toFixed(1)} · {phase}
        </div>
      </div>
    );
  };

  return (
    <StageLayout padding={88}>
      <div style={{display: 'flex', flexDirection: 'column', gap: 24, width: '100%', maxWidth: 1320}}>
        <div style={{fontSize: 40, fontWeight: 700, color: theme.colors.textPrimary}}>
          useMotionProgress v2: Cubic-Bezier, Perceptual Springs, Rate Functions &amp; Dual-Phase Exit
        </div>
        {tracks.map((t) => (
          <TrackRow key={t.label} item={t} />
        ))}
      </div>
    </StageLayout>
  );
};

const ScalePopDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <StageLayout padding={88}>
      <div style={{display: 'flex', gap: 36, alignItems: 'center', justifyContent: 'center'}}>
        {[
          {title: 'Squash & Stretch', sub: 'springPreset="bouncy" · alpha=0.14', delay: 0, preset: 'bouncy' as const, squash: 0.14, color: theme.colors.accent},
          {title: 'Snappy Pop', sub: 'springPreset="snappy" · zero overshoot', delay: 12, preset: 'snappy' as const, squash: 0.06, color: theme.colors.success},
          {title: 'Editorial Settled', sub: 'springPreset="editorial" · exit="auto"', delay: 24, preset: 'editorial' as const, squash: 0, color: theme.colors.warning},
        ].map((card) => (
          <ScalePop
            key={card.title}
            delayFrames={card.delay}
            springPreset={card.preset}
            squashStretch={card.squash}
            totalFrames={90}
            exit="auto"
            fromScale={0.68}
          >
            <div
              style={{
                width: 400,
                padding: '44px 32px',
                borderRadius: theme.layout.radiusLg,
                backgroundColor: theme.colors.surface,
                border: `2px solid ${card.color}`,
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
                alignItems: 'center',
              }}
            >
              <div style={{fontSize: 32, fontWeight: 700, color: theme.colors.textPrimary}}>
                {card.title}
              </div>
              <div
                style={{
                  fontSize: 19,
                  fontFamily: theme.typography.monoFamily,
                  color: card.color,
                  textAlign: 'center',
                }}
              >
                {card.sub}
              </div>
            </div>
          </ScalePop>
        ))}
      </div>
    </StageLayout>
  );
};

const StaggerGroupDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <StageLayout padding={80}>
      <div style={{display: 'flex', flexDirection: 'column', gap: 28, width: '100%', maxWidth: 1180}}>
        <div style={{fontSize: 36, fontWeight: 700, color: theme.colors.textPrimary}}>
          StaggerGroup v2 (order=&quot;grid-radial&quot; · totalStaggerFrames=45 · lagRatio=0.25 · distribution=&quot;easeOut&quot;)
        </div>
        <StaggerGroup
          layout="grid"
          columns={3}
          effect="scale-pop"
          order="grid-radial"
          gridOrigin="center"
          distribution="easeOut"
          totalStaggerFrames={45}
          lagRatio={0.25}
          initialDelayFrames={4}
          springPreset="snappy"
          gap={22}
        >
          {[
            '1. MotionMath',
            '2. Perceptual',
            '3. Dual-Phase',
            '4. Grid Radial',
            '5. LaggedStart',
            '6. Velocity ODE',
            '7. Editorial Out',
            '8. Squash/Stretch',
            '9. Reduced Motion',
          ].map((label, idx) => (
            <div
              key={label}
              style={{
                padding: '24px 20px',
                borderRadius: theme.layout.radiusLg,
                backgroundColor: theme.colors.surface,
                border: `1px solid ${theme.colors.border}`,
                display: 'flex',
                flexDirection: 'column',
                gap: 6,
              }}
            >
              <div style={{fontSize: 25, fontWeight: 700, color: theme.colors.accent}}>
                {label}
              </div>
              <div style={{fontSize: 18, color: theme.colors.textMuted}}>
                Cell #{idx + 1} bounded radial wave
              </div>
            </div>
          ))}
        </StaggerGroup>
      </div>
    </StageLayout>
  );
};

const MaskedRiseDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <StageLayout padding={88}>
      <div style={{display: 'flex', flexDirection: 'column', gap: 36, width: '100%', maxWidth: 1420}}>
        <MaskedRise
          direction="up"
          durationFrames={26}
          tiltDeg={2.2}
          overflowPadding="0.2em"
          totalFrames={105}
          exit="auto"
        >
          <div style={{fontSize: 64, fontWeight: 700, color: theme.colors.textPrimary, lineHeight: 1.2}}>
            Đạo hàm &amp; Tích phân xác định — Định lý Cơ bản
          </div>
        </MaskedRise>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 28}}>
          {[
            {dir: 'up' as const, delay: 10, label: 'direction="up" · tiltDeg=1.8', title: 'Trồi từ đường cắt đáy'},
            {dir: 'left' as const, delay: 18, label: 'direction="left" · editorialOut', title: 'Trượt ngang qua khe cắt'},
            {dir: 'down' as const, delay: 26, label: 'direction="down" · exit="auto"', title: 'Hạ xuống & rút êm'},
          ].map((item) => (
            <MaskedRise
              key={item.dir}
              direction={item.dir}
              delayFrames={item.delay}
              durationFrames={24}
              tiltDeg={item.dir === 'up' ? 1.8 : 0}
              totalFrames={105}
              exit="auto"
            >
              <div
                style={{
                  padding: 32,
                  borderRadius: theme.layout.radiusLg,
                  backgroundColor: theme.colors.surface,
                  border: `1px solid ${theme.colors.border}`,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                }}
              >
                <div style={{fontSize: 28, fontWeight: 700, color: theme.colors.accent}}>{item.title}</div>
                <div style={{fontSize: 20, fontFamily: theme.typography.monoFamily, color: theme.colors.textMuted}}>
                  {item.label}
                </div>
              </div>
            </MaskedRise>
          ))}
        </div>
      </div>
    </StageLayout>
  );
};

const BlurFocusRevealDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <StageLayout padding={88}>
      <div style={{display: 'flex', flexDirection: 'column', gap: 36, alignItems: 'center', width: '100%'}}>
        <BlurFocusReveal fromBlurPx={16} fromScale={0.93} fromY={14} durationFrames={28} totalFrames={105} exit="auto">
          <div
            style={{
              padding: '44px 64px',
              borderRadius: theme.layout.radiusLg,
              backgroundColor: theme.colors.surface,
              border: `2px solid ${theme.colors.accent}`,
              textAlign: 'center',
            }}
          >
            <Latex
              latex="\int_a^b f'(x)\,dx = f(b) - f(a)"
              displayMode
              fontSize={58}
              colorMap={{'f\'(x)': 0, 'f(b)': 'accent', 'f(a)': 'success'}}
            />
          </div>
        </BlurFocusReveal>
        <div style={{display: 'flex', gap: 28}}>
          <BlurFocusReveal delayFrames={14} fromBlurPx={12} fromScale={1.06} fromY={-8} durationFrames={24}>
            <div style={{padding: '22px 32px', borderRadius: theme.layout.radiusMd, backgroundColor: theme.colors.surface, border: `1px solid ${theme.colors.border}`, fontSize: 24, color: theme.colors.textSecondary}}>
              Foreground Focus-In (fromScale=1.06)
            </div>
          </BlurFocusReveal>
          <BlurFocusReveal delayFrames={24} quality="fast" durationFrames={24}>
            <div style={{padding: '22px 32px', borderRadius: theme.layout.radiusMd, backgroundColor: theme.colors.surface, border: `1px solid ${theme.colors.border}`, fontSize: 24, color: theme.colors.textSecondary}}>
              Auto-Degrades Blur on quality=&quot;fast&quot;
            </div>
          </BlurFocusReveal>
        </div>
      </div>
    </StageLayout>
  );
};

const ArcMotionDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <StageLayout padding={64}>
      <div style={{position: 'relative', width: 1440, height: 780, borderRadius: theme.layout.radiusLg, backgroundColor: theme.colors.surface, border: `1px solid ${theme.colors.border}`}}>
        <div style={{position: 'absolute', left: 160, top: 560, transform: 'translate(-50%, -50%)', padding: '14px 24px', borderRadius: theme.layout.radiusMd, backgroundColor: theme.colors.background, border: `2px solid ${theme.colors.border}`, fontSize: 24, fontWeight: 700, color: theme.colors.textPrimary}}>
          A (Origin)
        </div>
        <div style={{position: 'absolute', left: 1260, top: 240, transform: 'translate(-50%, -50%)', padding: '14px 24px', borderRadius: theme.layout.radiusMd, backgroundColor: theme.colors.background, border: `2px solid ${theme.colors.success}`, fontSize: 24, fontWeight: 700, color: theme.colors.success}}>
          B (Target)
        </div>
        <ArcMotion
          from={{x: 160, y: 560}}
          to={{x: 1260, y: 240}}
          curvature={0.34}
          autoOrient
          showGhostPath
          ghostPathColor={theme.colors.accent}
          delayFrames={8}
          durationFrames={56}
          easing="editorialOut"
        >
          <div
            style={{
              padding: '14px 22px',
              borderRadius: 999,
              backgroundColor: theme.colors.accent,
              color: theme.colors.textOnAccent,
              fontSize: 24,
              fontWeight: 700,
              boxShadow: '0 10px 28px rgba(0,0,0,0.35)',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
            }}
          >
            <span>Arc Packet</span>
            <span>→</span>
          </div>
        </ArcMotion>
        <ArcMotion
          from={{x: 160, y: 560}}
          to={{x: 1260, y: 240}}
          curvature={-0.25}
          showGhostPath
          ghostPathColor={theme.colors.warning}
          delayFrames={22}
          durationFrames={56}
          springPreset="gentle"
        >
          <div
            style={{
              padding: '12px 20px',
              borderRadius: theme.layout.radiusMd,
              backgroundColor: theme.colors.warning,
              color: '#0f172a',
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            <Latex latex="\Delta E = h\nu" fontSize={26} color="#0f172a" />
          </div>
        </ArcMotion>
      </div>
    </StageLayout>
  );
};

const FlipCard3DDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <StageLayout padding={88}>
      <div style={{display: 'flex', gap: 48, alignItems: 'center', justifyContent: 'center', width: '100%'}}>
        <FlipCard3D
          delayFrames={28}
          durationFrames={34}
          springPreset="gentle"
          dynamicShading
          style={{width: 560, height: 340}}
          front={
            <div
              style={{
                width: '100%',
                height: '100%',
                borderRadius: theme.layout.radiusLg,
                backgroundColor: theme.colors.surface,
                border: `2px solid ${theme.colors.accent}`,
                padding: 40,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                gap: 18,
              }}
            >
              <div style={{fontSize: 22, fontFamily: theme.typography.monoFamily, color: theme.colors.accent}}>
                ĐỀ BÀI (FRONT FACE · 0°)
              </div>
              <Latex latex="\int_0^2 x^2\,dx = \;?" displayMode fontSize={48} />
            </div>
          }
          back={
            <div
              style={{
                width: '100%',
                height: '100%',
                borderRadius: theme.layout.radiusLg,
                backgroundColor: theme.colors.surfaceElevated,
                border: `2px solid ${theme.colors.success}`,
                padding: 40,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                gap: 18,
              }}
            >
              <div style={{fontSize: 22, fontFamily: theme.typography.monoFamily, color: theme.colors.success}}>
                LỜI GIẢI (BACK FACE · 180°)
              </div>
              <Latex latex="\left[\frac{x^3}{3}\right]_0^2 = \frac{8}{3}" displayMode fontSize={48} color={theme.colors.success} />
            </div>
          }
        />

        <FlipCard3D
          delayFrames={10}
          durationFrames={30}
          fromAngleDeg={-78}
          axis="x"
          style={{width: 480, height: 340}}
          front={
            <div
              style={{
                width: '100%',
                height: '100%',
                borderRadius: theme.layout.radiusLg,
                backgroundColor: theme.colors.surface,
                border: `2px solid ${theme.colors.warning}`,
                padding: 40,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                gap: 16,
              }}
            >
              <div style={{fontSize: 22, fontFamily: theme.typography.monoFamily, color: theme.colors.warning}}>
                UNFOLD MODE (axis=&quot;x&quot;)
              </div>
              <div style={{fontSize: 30, fontWeight: 700, color: theme.colors.textPrimary}}>
                Mở gập bản vẽ từ -78° → 0°
              </div>
              <div style={{fontSize: 22, color: theme.colors.textSecondary}}>
                Tự chuyển sang cross-fade phẳng khi reducedMotion = true.
              </div>
            </div>
          }
        />
      </div>
    </StageLayout>
  );
};

const EmphasisImpulseDemo: React.FC = () => {
  const theme = useVideoTheme();
  const impulses: Array<{type: 'pop' | 'shake-x' | 'nod-y' | 'wiggle' | 'jello-squash' | 'heartbeat' | 'float-ambient'; delay: number; color: string; desc: string}> = [
    {type: 'pop', delay: 8, color: theme.colors.accent, desc: 'thereAndBack scale'},
    {type: 'shake-x', delay: 22, color: theme.colors.danger, desc: 'damped error shake'},
    {type: 'nod-y', delay: 36, color: theme.colors.success, desc: 'vertical confirm nod'},
    {type: 'wiggle', delay: 50, color: theme.colors.warning, desc: 'Manim Wiggle ±5.5°'},
    {type: 'jello-squash', delay: 64, color: theme.colors.seriesPalette[1], desc: 'sx * sy = 1 squash'},
    {type: 'heartbeat', delay: 78, color: theme.colors.seriesPalette[2], desc: 'double pulse beat'},
    {type: 'float-ambient', delay: 0, color: theme.colors.seriesPalette[3], desc: 'continuous float'},
  ];

  return (
    <StageLayout padding={72}>
      <div style={{display: 'flex', flexDirection: 'column', gap: 28, width: '100%', maxWidth: 1400}}>
        <div style={{fontSize: 40, fontWeight: 700, color: theme.colors.textPrimary}}>
          EmphasisImpulse — 7 Manim-Inspired Closed-Form Micro-Impulses
        </div>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 24}}>
          {impulses.map((item) => (
            <EmphasisImpulse
              key={item.type}
              type={item.type}
              atFrame={item.delay}
              durationFrames={item.type === 'float-ambient' ? 60 : 26}
              repeatEveryFrames={item.type === 'float-ambient' ? 0 : 90}
              intensity={1.15}
            >
              <div
                style={{
                  padding: '28px 22px',
                  borderRadius: theme.layout.radiusLg,
                  backgroundColor: theme.colors.surface,
                  border: `2px solid ${item.color}`,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                }}
              >
                <div style={{fontSize: 26, fontWeight: 700, fontFamily: theme.typography.monoFamily, color: item.color}}>
                  {item.type}
                </div>
                <div style={{fontSize: 20, color: theme.colors.textSecondary}}>{item.desc}</div>
              </div>
            </EmphasisImpulse>
          ))}
        </div>
      </div>
    </StageLayout>
  );
};

const SvgMotionGroupDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <StageLayout padding={72}>
      <div style={{display: 'flex', flexDirection: 'column', gap: 20, width: '100%', maxWidth: 1320}}>
        <div style={{fontSize: 38, fontWeight: 700, color: theme.colors.textPrimary}}>
          SvgMotionGroup — Exact User-Space Anchor Matrix inside &lt;svg&gt;
        </div>
        <svg viewBox="0 0 1200 520" style={{width: '100%', height: 'auto', display: 'block', backgroundColor: theme.colors.surface, borderRadius: theme.layout.radiusLg, border: `1px solid ${theme.colors.border}`}}>
          <circle cx={320} cy={260} r={8} fill={theme.colors.danger} />
          <text x={320} y={440} textAnchor="middle" fill={theme.colors.textSecondary} fontSize={24}>
            origin=[320, 260] · rotate -45° → 0° &amp; scale
          </text>
          <SvgMotionGroup origin={[320, 260]} fromScale={0.45} fromRotateDeg={-45} fromOpacity={0} springPreset="bouncy" delayFrames={8}>
            <polygon points="320,130 432,325 208,325" fill="none" stroke={theme.colors.accent} strokeWidth={5} />
            <circle cx={320} cy={260} r={42} fill={theme.colors.accentSoft} stroke={theme.colors.accent} strokeWidth={3} />
          </SvgMotionGroup>

          <circle cx={860} cy={260} r={8} fill={theme.colors.success} />
          <text x={860} y={440} textAnchor="middle" fill={theme.colors.textSecondary} fontSize={24}>
            origin=[860, 260] · squashStretch=0.18
          </text>
          <SvgMotionGroup origin={[860, 260]} fromX={140} fromScale={0.5} squashStretch={0.18} springPreset="snappy" delayFrames={16} totalFrames={100} exit="auto">
            <rect x={750} y={170} width={220} height={180} rx={20} fill={theme.colors.surfaceElevated} stroke={theme.colors.success} strokeWidth={4} />
            <SvgLatex latex="\vec{v}_0" x={860} y={260} fontSize={44} color={theme.colors.success} />
          </SvgMotionGroup>
        </svg>
      </div>
    </StageLayout>
  );
};

const StrokeDrawDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <StageLayout padding={72}>
      <div style={{display: 'flex', flexDirection: 'column', gap: 20, width: '100%', maxWidth: 1320}}>
        <div style={{fontSize: 38, fontWeight: 700, color: theme.colors.textPrimary}}>
          StrokeDraw — SSR-Safe pathLength=1 (Manim Write &amp; DrawBorderThenFill)
        </div>
        <svg viewBox="0 0 1200 500" style={{width: '100%', height: 'auto', display: 'block', backgroundColor: theme.colors.surface, borderRadius: theme.layout.radiusLg, border: `1px solid ${theme.colors.border}`}}>
          <StrokeDraw direction="forward" durationFrames={38} delayFrames={4} fillFadeRatio={0.3} targetFillOpacity={0.22}>
            <polygon
              points="210,110 340,330 80,330"
              fill={theme.colors.accent}
              stroke={theme.colors.accent}
              strokeWidth={5}
              strokeLinejoin="round"
            />
          </StrokeDraw>
          <text x={210} y={390} textAnchor="middle" fill={theme.colors.textSecondary} fontSize={22}>
            forward + fillFadeRatio=0.3
          </text>

          <StrokeDraw direction="center-out" durationFrames={42} delayFrames={16}>
            <path
              d="M 430 240 Q 515 90 600 240 T 770 240"
              fill="none"
              stroke={theme.colors.warning}
              strokeWidth={6}
              strokeLinecap="round"
            />
          </StrokeDraw>
          <text x={600} y={390} textAnchor="middle" fill={theme.colors.textSecondary} fontSize={22}>
            center-out (symmetric write)
          </text>

          <StrokeDraw direction="reverse" durationFrames={40} delayFrames={28} fillFadeRatio={0.28} targetFillOpacity={0.25}>
            <circle
              cx={990}
              cy={220}
              r={105}
              fill={theme.colors.success}
              stroke={theme.colors.success}
              strokeWidth={5}
            />
          </StrokeDraw>
          <text x={990} y={390} textAnchor="middle" fill={theme.colors.textSecondary} fontSize={22}>
            reverse + fillFadeRatio=0.28
          </text>
        </svg>
      </div>
    </StageLayout>
  );
};

const KineticTextDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <StageLayout padding={76}>
      <div style={{display: 'flex', flexDirection: 'column', gap: 28, width: '100%', maxWidth: 1460}}>
        <KineticText
          text="Đạo hàm & Tích phân xác định — Chuẩn dấu tiếng Việt"
          splitBy="word"
          preset="mask-up"
          totalRevealFrames={28}
          overflowPadding="0.18em"
          style={{fontSize: 54, fontWeight: 700, color: theme.colors.textPrimary, lineHeight: 1.25}}
        />
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 24}}>
          {[
            {label: 'blur-fade (splitBy="word")', preset: 'blur-fade' as const, splitBy: 'word' as const, delay: 14, text: 'Biến đổi liên tục không làm mất dấu tiếng Việt'},
            {label: 'spring-pop (splitBy="grapheme")', preset: 'spring-pop' as const, splitBy: 'grapheme' as const, delay: 22, text: 'Định lý Lagrange: Ước lượng tối ưu'},
            {label: 'wave-rise (order="center-out")', preset: 'wave-rise' as const, splitBy: 'word' as const, delay: 30, text: 'Phổ quang học & Bước sóng ánh sáng'},
            {label: 'typewriter (showCursor=true)', preset: 'typewriter' as const, splitBy: 'grapheme' as const, delay: 36, text: 'Kết quả hội tụ: I = 8/3 ≈ 2.667'},
          ].map((item) => (
            <div
              key={item.label}
              style={{
                padding: '24px 28px',
                borderRadius: theme.layout.radiusLg,
                backgroundColor: theme.colors.surface,
                border: `1px solid ${theme.colors.border}`,
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
              }}
            >
              <div style={{fontSize: 19, fontFamily: theme.typography.monoFamily, color: theme.colors.accent}}>
                {item.label}
              </div>
              <KineticText
                text={item.text}
                preset={item.preset}
                splitBy={item.splitBy}
                order={item.preset === 'wave-rise' ? 'center-out' : 'forward'}
                delayFrames={item.delay}
                totalRevealFrames={34}
                style={{fontSize: 30, fontWeight: 600, color: theme.colors.textPrimary, lineHeight: 1.35}}
              />
            </div>
          ))}
        </div>
      </div>
    </StageLayout>
  );
};

const AnimatedNumberDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <StageLayout padding={84}>
      <div style={{display: 'flex', flexDirection: 'column', gap: 36, width: '100%', maxWidth: 1440}}>
        <div style={{fontSize: 40, fontWeight: 700, color: theme.colors.textPrimary}}>
          AnimatedNumber — Tabular Precision, Scientific LaTeX &amp; Mechanical Odometer
        </div>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 28}}>
          <div style={{padding: 36, borderRadius: theme.layout.radiusLg, backgroundColor: theme.colors.surface, border: `2px solid ${theme.colors.accent}`, display: 'flex', flexDirection: 'column', gap: 14}}>
            <div style={{fontSize: 21, fontFamily: theme.typography.monoFamily, color: theme.colors.accent}}>
              mode=&quot;odometer&quot;
            </div>
            <AnimatedNumber
              from={0}
              to={2847}
              mode="odometer"
              delayFrames={6}
              durationFrames={48}
              style={{fontSize: 74, fontWeight: 700, color: theme.colors.textPrimary}}
            />
            <div style={{fontSize: 20, color: theme.colors.textMuted}}>Rolling digit drums with tabular-nums</div>
          </div>

          <div style={{padding: 36, borderRadius: theme.layout.radiusLg, backgroundColor: theme.colors.surface, border: `2px solid ${theme.colors.success}`, display: 'flex', flexDirection: 'column', gap: 14}}>
            <div style={{fontSize: 21, fontFamily: theme.typography.monoFamily, color: theme.colors.success}}>
              mode=&quot;interpolate&quot; · locale=&quot;vi-VN&quot;
            </div>
            <AnimatedNumber
              from={0}
              to={98.45}
              decimals={2}
              suffix="%"
              locale="vi-VN"
              delayFrames={12}
              durationFrames={44}
              style={{fontSize: 70, fontWeight: 700, color: theme.colors.success}}
            />
            <div style={{fontSize: 20, color: theme.colors.textMuted}}>Zero horizontal jitter across digits</div>
          </div>

          <div style={{padding: 36, borderRadius: theme.layout.radiusLg, backgroundColor: theme.colors.surface, border: `2px solid ${theme.colors.warning}`, display: 'flex', flexDirection: 'column', gap: 14}}>
            <div style={{fontSize: 21, fontFamily: theme.typography.monoFamily, color: theme.colors.warning}}>
              formatLatex (Riemann → 8/3)
            </div>
            <AnimatedNumber
              from={1.85}
              to={2.667}
              delayFrames={16}
              durationFrames={50}
              latexFontSize={48}
              formatLatex={(v) => `S \\approx ${v.toFixed(3)}`}
              style={{color: theme.colors.textPrimary}}
            />
            <div style={{fontSize: 20, color: theme.colors.textMuted}}>Seamless KaTeX math rendering</div>
          </div>
        </div>
      </div>
    </StageLayout>
  );
};

const MorphContainerDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <StageLayout padding={64}>
      <div style={{position: 'relative', width: 1440, height: 780, borderRadius: theme.layout.radiusLg, backgroundColor: theme.colors.background, border: `1px solid ${theme.colors.border}`, overflow: 'hidden'}}>
        <MorphContainer
          transitionFrames={28}
          springPreset="gentle"
          states={[
            {
              atFrame: 0,
              x: 72,
              y: 64,
              width: 340,
              height: 110,
              borderRadius: 18,
              backgroundColor: theme.colors.surface,
              borderColor: theme.colors.accent,
              borderWidth: 2,
            },
            {
              atFrame: 42,
              x: 260,
              y: 190,
              width: 920,
              height: 400,
              borderRadius: 28,
              backgroundColor: theme.colors.surfaceElevated,
              borderColor: theme.colors.success,
              borderWidth: 3,
            },
            {
              atFrame: 96,
              x: 880,
              y: 540,
              width: 480,
              height: 150,
              borderRadius: 999,
              backgroundColor: theme.colors.surface,
              borderColor: theme.colors.warning,
              borderWidth: 3,
            },
          ]}
        >
          {(curr) => (
            <div
              style={{
                width: '100%',
                height: '100%',
                padding: 28,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                gap: 12,
                textAlign: 'center',
              }}
            >
              <div style={{fontSize: 20, fontFamily: theme.typography.monoFamily, color: curr.borderColor}}>
                State #{curr.stateIndex + 1} · {Math.round(curr.width)}×{Math.round(curr.height)}px · r={Math.round(curr.borderRadius)}
              </div>
              {curr.stateIndex === 1 ? (
                <Latex latex="\Delta E = h\nu = \frac{hc}{\lambda}" displayMode fontSize={48} />
              ) : (
                <div style={{fontSize: 28, fontWeight: 700, color: theme.colors.textPrimary}}>
                  {curr.stateIndex === 0 ? 'Magic Move Card' : 'Docked Summary Pill'}
                </div>
              )}
            </div>
          )}
        </MorphContainer>
      </div>
    </StageLayout>
  );
};

const MotionChoreographyDemo: React.FC = () => {
  const theme = useVideoTheme();
  const stage = useStageContext();
  const isCompact = stage.isPortrait || stage.aspectRatio < 1.15;

  return (
    <StageLayout padding={0}>
      <SafeAreaBox style={{display: 'flex', flexDirection: 'column', justifyContent: 'center', width: '100%', height: '100%'}}>
        <MotionChoreography defaultOverlapRatio={0.3} gap={isCompact ? 24 : 32}>
          <MotionBeat durationFrames={26}>
            <KineticText
              text="Định lý Cơ bản của Giải tích"
              preset="mask-up"
              splitBy="word"
              totalRevealFrames={22}
              style={{fontSize: isCompact ? 50 : 62, fontWeight: 700, color: theme.colors.textPrimary}}
            />
          </MotionBeat>

          <MotionBeat durationFrames={28} overlapRatio={0.25}>
            <BlurFocusReveal fromBlurPx={14} fromScale={0.95} durationFrames={24}>
              <div
                style={{
                  padding: isCompact ? '24px 28px' : '28px 44px',
                  borderRadius: theme.layout.radiusLg,
                  backgroundColor: theme.colors.surface,
                  border: `2px solid ${theme.colors.accent}`,
                  display: 'flex',
                  flexDirection: isCompact ? 'column' : 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 24,
                }}
              >
                <Latex latex="\int_0^2 x^2\,dx = \frac{8}{3}" displayMode fontSize={isCompact ? 42 : 50} />
                <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
                  <span style={{fontSize: 24, color: theme.colors.textMuted}}>Giá trị số:</span>
                  <AnimatedNumber
                    from={0}
                    to={2.667}
                    decimals={3}
                    durationFrames={28}
                    style={{fontSize: 46, fontWeight: 700, color: theme.colors.success}}
                  />
                </div>
              </div>
            </BlurFocusReveal>
          </MotionBeat>

          <MotionBeat durationFrames={32}>
            <StaggerGroup
              layout="grid"
              columns={isCompact ? 1 : 3}
              effect="masked-rise"
              order="center-out"
              totalStaggerFrames={28}
              lagRatio={0.25}
              gap={18}
            >
              {[
                {step: '1. Nguyên hàm', desc: 'F(x) = x³/3'},
                {step: '2. Thế cận', desc: 'F(2) - F(0)'},
                {step: '3. Kết luận', desc: 'Diện tích = 8/3'},
              ].map((card) => (
                <div
                  key={card.step}
                  style={{
                    padding: '20px 24px',
                    borderRadius: theme.layout.radiusMd,
                    backgroundColor: theme.colors.surfaceElevated,
                    border: `1px solid ${theme.colors.border}`,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 6,
                  }}
                >
                  <div style={{fontSize: 24, fontWeight: 700, color: theme.colors.accent}}>{card.step}</div>
                  <div style={{fontSize: 21, color: theme.colors.textSecondary}}>{card.desc}</div>
                </div>
              ))}
            </StaggerGroup>
          </MotionBeat>
        </MotionChoreography>
      </SafeAreaBox>
    </StageLayout>
  );
};

const SpotlightMaskDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <StageLayout padding={80}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 36,
          width: 1520,
        }}
      >
        {[
          {title: 'Bước 1: Giả thiết', latex: 'X \\sim \\mathcal{N}(\\mu, \\sigma^2)'},
          {title: 'Bước 2: Chuẩn hóa', latex: 'Z = \\frac{X - \\mu}{\\sigma}'},
          {title: 'Bước 3: Kết luận', latex: 'P(|Z| \\le 1.96) = 95\\%'},
        ].map((card) => (
          <div
            key={card.title}
            style={{
              height: 360,
              padding: 36,
              borderRadius: 20,
              backgroundColor: theme.colors.surface,
              border: `1px solid ${theme.colors.border}`,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              gap: 24,
            }}
          >
            <div style={{fontSize: 28, fontWeight: 700, color: theme.colors.textPrimary}}>
              {card.title}
            </div>
            <Latex latex={card.latex} fontSize={36} color={theme.colors.accent} />
          </div>
        ))}
      </div>

      <SpotlightMask
        unit="px"
        transitionFrames={22}
        featherPx={14}
        targets={[
          {
            atFrame: 0,
            group: 'step1',
            x: 432,
            y: 540,
            width: 495,
            height: 390,
            borderRadius: 24,
            label: {text: 'Phân phối gốc', placement: 'top'},
          },
          {
            atFrame: 48,
            group: 'compare',
            x: 432,
            y: 540,
            width: 495,
            height: 390,
            borderRadius: 24,
            label: {latex: 'X', placement: 'bottom'},
          },
          {
            atFrame: 48,
            group: 'compare',
            x: 1488,
            y: 540,
            width: 495,
            height: 390,
            borderRadius: 24,
            label: {text: 'Đối chiếu 95%', placement: 'bottom'},
          },
          {
            atFrame: 96,
            group: 'step3',
            x: 960,
            y: 540,
            width: 495,
            height: 390,
            borderRadius: 24,
            label: {latex: 'Z', placement: 'top'},
          },
        ]}
      />
    </StageLayout>
  );
};

const HighlighterSweepDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <StageLayout padding={90}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '32px 64px',
          width: 1540,
          fontSize: 36,
          fontWeight: 600,
          color: theme.colors.textPrimary,
        }}
      >
        <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
          <span>Marker:</span>
          <HighlighterSweep variant="marker" delayFrames={4} durationFrames={20}>
            <span>Xác suất Bayes</span>
          </HighlighterSweep>
        </div>

        <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
          <span>Box:</span>
          <HighlighterSweep variant="box" delayFrames={12} durationFrames={22} padding={10} color={theme.colors.accent}>
            <Latex latex="F'(x) = f(x)" fontSize={36} />
          </HighlighterSweep>
        </div>

        <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
          <span>Underline:</span>
          <HighlighterSweep variant="underline" delayFrames={20} durationFrames={22} color={theme.colors.accent}>
            <Latex latex="\int_a^b f(x)\,dx" fontSize={36} />
          </HighlighterSweep>
        </div>

        <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
          <span>Double Underline:</span>
          <HighlighterSweep variant="double-underline" delayFrames={30} durationFrames={22} color={theme.colors.success}>
            <Latex latex="E = mc^2" fontSize={38} color={theme.colors.success} />
          </HighlighterSweep>
        </div>

        <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
          <span>Cross (Triệt tiêu):</span>
          <HighlighterSweep variant="cross" delayFrames={42} durationFrames={22} padding={8}>
            <Latex latex="2x" fontSize={38} />
          </HighlighterSweep>
          <HighlighterSweep variant="strikethrough" delayFrames={52} durationFrames={18} padding={6}>
            <Latex latex="+ 0" fontSize={38} />
          </HighlighterSweep>
        </div>

        <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
          <span>Circle &amp; Wave:</span>
          <HighlighterSweep variant="circle" delayFrames={60} durationFrames={22} padding={10} color={theme.colors.warning}>
            <Latex latex="\Delta > 0" fontSize={36} />
          </HighlighterSweep>
          <HighlighterSweep variant="underline-wave" delayFrames={70} durationFrames={20} padding={8} color={theme.colors.danger}>
            <span>Lưu ý dấu</span>
          </HighlighterSweep>
        </div>
      </div>
    </StageLayout>
  );
};

const PulseWaveDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <StageLayout padding={80}>
      <div style={{display: 'flex', alignItems: 'center', gap: 76}}>
        <PulseWave maxRadius={92} minRadius={18} rings={3} color={theme.colors.accent}>
          <div
            style={{
              padding: '20px 34px',
              borderRadius: 999,
              backgroundColor: theme.colors.surface,
              border: `2px solid ${theme.colors.accent}`,
              fontSize: 28,
              fontWeight: 700,
              color: theme.colors.textPrimary,
            }}
          >
            Circle Beacon
          </div>
        </PulseWave>

        <PulseWave
          shape="rect"
          boxWidth={230}
          boxHeight={86}
          maxRadius={58}
          minRadius={16}
          borderRadius={16}
          rings={3}
          color={theme.colors.success}
        >
          <div
            style={{
              width: 230,
              height: 86,
              borderRadius: 16,
              backgroundColor: theme.colors.surface,
              border: `2px solid ${theme.colors.success}`,
              fontSize: 26,
              fontWeight: 700,
              color: theme.colors.textPrimary,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            Rect Border Ripple
          </div>
        </PulseWave>

        <svg
          width={420}
          height={320}
          viewBox="0 0 420 320"
          style={{
            backgroundColor: theme.colors.surface,
            borderRadius: 20,
            border: `1px solid ${theme.colors.border}`,
          }}
        >
          <line x1={30} y1={260} x2={390} y2={260} stroke={theme.colors.axis} strokeWidth={2} />
          <line x1={60} y1={30} x2={60} y2={290} stroke={theme.colors.axis} strokeWidth={2} />
          <path
            d="M 60 240 Q 210 40 360 220"
            fill="none"
            stroke={theme.colors.success}
            strokeWidth={4}
          />
          <SvgPulseWave
            cx={210}
            cy={135}
            shape="crosshair"
            rings={3}
            minRadius={10}
            maxRadius={58}
            color={theme.colors.warning}
            mode="loop"
            periodFrames={48}
          />
          <text
            x={210}
            y={46}
            textAnchor="middle"
            fill={theme.colors.textPrimary}
            fontSize={20}
            fontWeight={600}
            fontFamily={theme.typography.fontFamily}
          >
            SvgPulseWave (Crosshair)
          </text>
        </svg>
      </div>
    </StageLayout>
  );
};

const LeaderCalloutDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <StageLayout padding={64}>
      <div
        style={{
          position: 'relative',
          width: 1520,
          height: 680,
          borderRadius: 24,
          backgroundColor: theme.colors.surface,
          border: `1px solid ${theme.colors.border}`,
          overflow: 'hidden',
        }}
      >
        <svg
          width={1520}
          height={680}
          viewBox="0 0 1520 680"
          style={{display: 'block'}}
        >
          <line x1={120} y1={560} x2={1380} y2={560} stroke={theme.colors.axis} strokeWidth={2} />
          <line x1={220} y1={70} x2={220} y2={600} stroke={theme.colors.axis} strokeWidth={2} />
          <path
            d="M 220 520 C 440 500 540 160 720 160 C 900 160 1000 440 1280 280"
            fill="none"
            stroke={theme.colors.accent}
            strokeWidth={5}
          />
          <SvgLeaderCallout
            anchorX={720}
            anchorY={160}
            placement="top-left"
            distancePx={125}
            routing="elbow-45"
            marker="ring"
            latex="f'(x_0) = 0"
            badgeWidth={195}
            badgeHeight={54}
            color={theme.colors.warning}
            delayFrames={6}
            durationFrames={26}
          />
        </svg>

        <LeaderCalloutGroup
          width={1520}
          height={680}
          minGapPx={96}
          delayFrames={24}
          staggerFrames={14}
          items={[
            {
              id: 'c1',
              anchorX: 890,
              anchorY: 295,
              labelX: 1120,
              labelY: 270,
              routing: 'elbow-45',
              marker: 'dot',
              title: 'Điểm uốn đồ thị',
              latex: "f''(x_1) = 0",
              color: theme.colors.success,
              badgeVariant: 'glass',
            },
            {
              id: 'c2',
              anchorX: 1015,
              anchorY: 345,
              labelX: 1120,
              labelY: 290,
              routing: 'orthogonal',
              marker: 'arrow',
              title: 'Chống đè nhãn tự động',
              subtitle: 'LeaderCalloutGroup tách dọc',
              color: theme.colors.accent,
              badgeVariant: 'solid',
            },
          ]}
        />
      </div>
    </StageLayout>
  );
};

const EquationSweepDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <StageLayout padding={90}>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 54,
          alignItems: 'center',
        }}
      >
        <div style={{textAlign: 'center'}}>
          <div style={{fontSize: 22, color: theme.colors.textMuted, marginBottom: 14}}>
            mode=&quot;reveal&quot; (Tia sáng bộc lộ công thức KaTeX)
          </div>
          <EquationSweep
            latex="\int_0^2 x^2 \, dx = \left[\frac{x^3}{3}\right]_0^2 = \frac{8}{3}"
            displayMode
            fontSize={56}
            mode="reveal"
            delayFrames={4}
            durationFrames={42}
            beamColor={theme.colors.accent}
          />
        </div>

        <div style={{textAlign: 'center'}}>
          <div style={{fontSize: 22, color: theme.colors.textMuted, marginBottom: 14}}>
            mode=&quot;sweep-highlight&quot; (Dẫn mắt đọc theo từng hạng tử)
          </div>
          <EquationSweep
            latex="e^{i\pi} + 1 = 0 \quad \Longleftrightarrow \quad \nabla \times \mathbf{E} = -\frac{\partial \mathbf{B}}{\partial t}"
            displayMode
            fontSize={48}
            mode="sweep-highlight"
            dimBaseOpacity={0.28}
            delayFrames={36}
            durationFrames={50}
            beamColor={theme.colors.warning}
          />
        </div>
      </div>
    </StageLayout>
  );
};

const AuroraMeshBackdropDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <StageLayout padding={80}>
      <AuroraMeshBackdrop
        variant="ribbons"
        angleDeg={-22}
        quietCenter={0.6}
        periodFrames={180}
        intensity={1}
      />
      <GlassSurface
        elevation="lg"
        rimLight
        sheen
        borderRadius={24}
        padding={40}
        style={{
          position: 'relative',
          zIndex: 1,
          padding: '40px 60px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 16,
        }}
      >
        <div style={{fontSize: 38, fontWeight: 700, color: theme.colors.textPrimary}}>
          AuroraMeshBackdrop v2
        </div>
        <div style={{fontSize: 20, color: theme.colors.textMuted}}>
          variant=&quot;ribbons&quot; · GPU translate3d · quietCenter=0.6 · 5-stop luminance ramp
        </div>
        <Latex
          latex="\mathcal{F}\{f(t)\}(\omega) = \int_{-\infty}^{\infty} f(t)\,e^{-i\omega t}\,dt"
          fontSize={36}
          color={theme.colors.accent}
        />
      </GlassSurface>
    </StageLayout>
  );
};

const DotGridBackdropDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <StageLayout padding={80}>
      <DotGridBackdrop
        variant="ripple"
        shape="hex"
        spacing={48}
        dotRadius={3.2}
        edgeFadePct={18}
        quietCenter={0.55}
        periodFrames={90}
        bandWidth={210}
      />
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          padding: '24px 42px',
          borderRadius: 18,
          backgroundColor: theme.colors.surfaceOverlay,
          border: `1px solid ${theme.colors.border}`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 6,
        }}
      >
        <div style={{fontSize: 34, fontWeight: 700, color: theme.colors.textPrimary}}>
          DotGridBackdrop v2 (variant=&quot;ripple&quot; · shape=&quot;hex&quot;)
        </div>
        <div style={{fontSize: 20, color: theme.colors.textMuted}}>
          GPU &lt;mask&gt; wave engine · ≤ 12 SVG nodes · edgeFadePct + quietCenter
        </div>
      </div>
    </StageLayout>
  );
};

const ParticleFieldDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <StageLayout padding={80}>
      <ParticleField
        preset="flow"
        shape="streak"
        count={48}
        depthStrata={3}
        edgeFadePx={72}
        avoidCenterPct={0.6}
        seamlessLoop
      />
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          padding: '28px 48px',
          borderRadius: 20,
          backgroundColor: theme.colors.surfaceOverlay,
          border: `2px solid ${theme.colors.accent}`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 8,
        }}
      >
        <div style={{fontSize: 32, fontWeight: 700, color: theme.colors.textPrimary}}>
          ParticleField v2 (preset=&quot;flow&quot; · shape=&quot;streak&quot;)
        </div>
        <div style={{fontSize: 21, color: theme.colors.textMuted}}>
          3 depth strata · seamlessLoop · edgeFadePx=72 · avoidCenterPct=0.6
        </div>
      </div>
    </StageLayout>
  );
};

const FilmGrainOverlayDemo: React.FC = () => {
  const theme = useVideoTheme();
  const grainVariant = theme.mode === 'light' ? 'paper-fibers' : 'silver-halide';
  return (
    <StageLayout padding={80}>
      <AuroraMeshBackdrop
        variant="spotlight-wash"
        quietCenter={0.45}
        intensity={0.95}
        periodFrames={160}
      />
      <FilmGrainOverlay
        variant={grainVariant}
        opacity={0.1}
        quality="balanced"
        tiled
        tileSizePx={256}
      />
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 14,
        }}
      >
        <div style={{fontSize: 52, fontWeight: 700, color: theme.colors.textPrimary}}>
          FilmGrainOverlay v2
        </div>
        <div style={{fontSize: 24, color: theme.colors.textSecondary}}>
          {grainVariant} · 256×256 tiled &lt;pattern&gt; cache · adaptive blendMode
        </div>
      </div>
    </StageLayout>
  );
};

const BlueprintGridBackdropDemo: React.FC = () => {
  const frame = useSafeFrame();
  const baseTheme = useVideoTheme();
  const variant: 'polar' | 'horizon-3d' | 'graph-paper' =
    frame < 60 ? 'polar' : frame < 120 ? 'horizon-3d' : 'graph-paper';
  const activeTheme =
    variant === 'graph-paper' ? ACADEMIC_PAPER_THEME : baseTheme;

  return (
    <VideoThemeProvider theme={activeTheme}>
      <StageLayout padding={80}>
        <BlueprintGridBackdrop
          variant={variant}
          majorStepPx={120}
          subdivisions={5}
          radialDivisions={12}
          showCrosshairs
          periodFrames={120}
          radialFade={0.62}
        />
        <GlassSurface
          elevation="lg"
          rimLight
          borderRadius={22}
          padding={36}
          style={{
            position: 'relative',
            zIndex: 1,
            padding: '36px 56px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 14,
          }}
        >
          <div
            style={{
              fontSize: 38,
              fontWeight: 700,
              color: activeTheme.colors.textPrimary,
            }}
          >
            BlueprintGridBackdrop · variant=&quot;{variant}&quot;
          </div>
          <Latex
            latex={
              variant === 'polar'
                ? 'z = r e^{i\\theta} = r(\\cos\\theta + i\\sin\\theta)'
                : variant === 'horizon-3d'
                  ? 'y_{\\text{screen}}(z) = y_h + \\frac{f H_0}{z}'
                  : '\\Delta x = 24\\text{px}, \\quad 5\\times 5\\text{ millimeter drafting grid}'
            }
            fontSize={34}
            color={activeTheme.colors.accent}
          />
          <div style={{fontSize: 19, color: activeTheme.colors.textMuted}}>
            Cycles polar (0–59) · horizon-3d (60–119) · graph-paper on ACADEMIC_PAPER_THEME (120–179)
          </div>
        </GlassSurface>
      </StageLayout>
    </VideoThemeProvider>
  );
};

const ContourWaveBackdropDemo: React.FC = () => {
  const frame = useSafeFrame();
  const theme = useVideoTheme();
  const variant = frame < 90 ? 'topographic' : 'silks';

  return (
    <StageLayout padding={80}>
      <ContourWaveBackdrop
        variant={variant}
        levels={7}
        frequency={1}
        amplitude={variant === 'silks' ? 54 : 1.05}
        filledBands
        quietCenter={0.55}
        periodFrames={180}
      />
      <GlassSurface
        elevation="lg"
        rimLight
        sheen
        borderRadius={22}
        padding={36}
        style={{
          position: 'relative',
          zIndex: 1,
          padding: '36px 56px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 14,
        }}
      >
        <div style={{fontSize: 38, fontWeight: 700, color: theme.colors.textPrimary}}>
          ContourWaveBackdrop · variant=&quot;{variant}&quot;
        </div>
        <Latex
          latex={
            variant === 'topographic'
              ? '\\Phi(x,y,\\theta) = c_k \\;\\text{(Marching Squares + Segment Stitching)}'
              : 'y_k(x,t) = y_{0,k} + A\\big(\\sin(\\omega x + \\theta) + 0.48\\cos(2\\omega x - \\theta)\\big)'
          }
          fontSize={30}
          color={theme.colors.accent}
        />
        <div style={{fontSize: 19, color: theme.colors.textMuted}}>
          Cycles topographic isolines (0–89) · layered harmonic silks (90–179) · quietCenter=0.55
        </div>
      </GlassSurface>
    </StageLayout>
  );
};

const ConstellationBackdropDemo: React.FC = () => {
  const frame = useSafeFrame();
  const theme = useVideoTheme();
  const variant = frame < 105 ? 'network' : 'flow-streams';

  return (
    <StageLayout padding={80}>
      <AuroraMeshBackdrop variant="spotlight-wash" intensity={0.55} quietCenter={0.5} />
      <ConstellationBackdrop
        variant={variant}
        count={variant === 'network' ? 28 : 22}
        connectRadiusPx={220}
        quietCenter={0.5}
        showPulse
        periodFrames={210}
      />
      <GlassSurface
        elevation="lg"
        rimLight
        sheen
        borderRadius={22}
        padding={36}
        style={{
          position: 'relative',
          zIndex: 1,
          padding: '36px 56px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 14,
        }}
      >
        <div style={{fontSize: 38, fontWeight: 700, color: theme.colors.textPrimary}}>
          ConstellationBackdrop · variant=&quot;{variant}&quot;
        </div>
        <Latex
          latex={
            variant === 'network'
              ? '\\alpha_{ij} = \\max\\!\\left(0,\\, 1 - \\frac{\\|\\mathbf{p}_j - \\mathbf{p}_i\\|}{R}\\right)^2'
              : '\\nabla \\cdot \\mathbf{v} = 0,\\quad \\mathbf{v} = \\left(\\frac{\\partial \\Psi}{\\partial y}, -\\frac{\\partial \\Psi}{\\partial x}\\right)'
          }
          fontSize={32}
          color={theme.colors.accent}
        />
        <div style={{fontSize: 19, color: theme.colors.textMuted}}>
          Cycles network proximity graph (0–104) · RK2 curl flow-streams (105–209)
        </div>
      </GlassSurface>
    </StageLayout>
  );
};

const BACKDROP_STAGE_PRESET_CYCLE: BackdropStagePreset[] = [
  'studio-aurora',
  'engineering-blueprint',
  'academic-notebook',
  'quantum-mesh',
  'topographic-zen',
  'cyber-constellation',
  'horizon-stage',
];

const BackdropStageDemo: React.FC = () => {
  const frame = useSafeFrame();
  const baseTheme = useVideoTheme();
  const presetIndex =
    Math.floor(Math.max(0, frame) / 30) % BACKDROP_STAGE_PRESET_CYCLE.length;
  const preset = BACKDROP_STAGE_PRESET_CYCLE[presetIndex];
  const activeTheme =
    preset === 'academic-notebook' ? ACADEMIC_PAPER_THEME : baseTheme;

  return (
    <VideoThemeProvider theme={activeTheme}>
      <StageLayout padding={80}>
        <BackdropStage
          preset={preset}
          quietCenter="strong"
          withVignette
          withGrain
        >
          <div
            style={{
              width: '100%',
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <GlassSurface
              elevation="lg"
              rimLight
              sheen={preset !== 'academic-notebook'}
              borderRadius={24}
              padding={40}
              style={{
                padding: '40px 60px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 16,
              }}
            >
              <div
                style={{
                  fontSize: 38,
                  fontWeight: 700,
                  color: activeTheme.colors.textPrimary,
                }}
              >
                BackdropStage · preset=&quot;{preset}&quot;
              </div>
              <Latex
                latex="\text{CR}(\text{text}, \text{bg}) \ge 7.0:1 \quad (\text{quietCenter}=\text{strong})"
                fontSize={32}
                color={activeTheme.colors.accent}
              />
              <div style={{fontSize: 19, color: activeTheme.colors.textMuted}}>
                7 curated WCAG-balanced STEM backdrop stacks · automatic vignette, grain &amp; theme calibration
              </div>
            </GlassSurface>
          </div>
        </BackdropStage>
      </StageLayout>
    </VideoThemeProvider>
  );
};

const GlassSurfaceDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <StageLayout padding={72}>
      <AuroraMeshBackdrop intensity={1} periodFrames={180} />
      <DotGridBackdrop variant="pattern" intensity={0.45} />
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          flexDirection: 'column',
          gap: 32,
          width: '100%',
          maxWidth: 1620,
        }}
      >
        <div style={{fontSize: 40, fontWeight: 700, color: theme.colors.textPrimary}}>
          GlassSurface — Liquid Glass Elevations &amp; 45° Rim Bevel
        </div>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 28}}>
          {(['sm', 'md', 'lg', 'floating'] as const).map((level, idx) => (
            <GlassSurface
              key={level}
              elevation={level}
              rimLight
              sheen={idx === 2 || idx === 3}
              sheenMode="loop"
              delayFrames={idx * 10}
              borderRadius={22}
              padding={30}
            >
              <div style={{display: 'flex', flexDirection: 'column', gap: 14}}>
                <div
                  style={{
                    fontSize: 20,
                    fontWeight: 700,
                    color: theme.colors.accent,
                    letterSpacing: '0.04em',
                    textTransform: 'uppercase',
                  }}
                >
                  elevation=&quot;{level}&quot;
                </div>
                <Latex
                  latex={
                    idx === 0
                      ? 'E = mc^2'
                      : idx === 1
                        ? '\\nabla \\cdot \\mathbf{E} = \\frac{\\rho}{\\varepsilon_0}'
                        : idx === 2
                          ? 'i\\hbar \\frac{\\partial \\psi}{\\partial t} = \\hat{H}\\psi'
                          : 'e^{i\\pi} + 1 = 0'
                  }
                  fontSize={28}
                />
                <div style={{fontSize: 19, color: theme.colors.textSecondary, lineHeight: 1.45}}>
                  Theme-aware elevation shadow + contrast-safe fast fallback.
                </div>
              </div>
            </GlassSurface>
          ))}
        </div>
      </div>
    </StageLayout>
  );
};

const ShimmerSheenDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <StageLayout padding={80}>
      <AuroraMeshBackdrop intensity={0.85} periodFrames={180} />
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 44,
          width: '100%',
          maxWidth: 1500,
        }}
      >
        <ShimmerSheen mode="loop" periodSec={2.4} pauseRatio={0.35} borderRadius={24}>
          <GlassSurface elevation="lg" padding={42} borderRadius={24}>
            <div style={{display: 'flex', flexDirection: 'column', gap: 16}}>
              <div style={{fontSize: 24, fontWeight: 700, color: theme.colors.accent}}>
                mode=&quot;loop&quot; · pauseRatio=0.35
              </div>
              <div style={{fontSize: 34, fontWeight: 700, color: theme.colors.textPrimary}}>
                Keynote Specular Pass
              </div>
              <Latex latex="\\int_{-\\infty}^{\\infty} e^{-x^2}\\,dx = \\sqrt{\\pi}" fontSize={36} />
            </div>
          </GlassSurface>
        </ShimmerSheen>

        <ShimmerSheen mode="impulse" delayFrames={18} durationFrames={32} borderRadius={24}>
          <GlassSurface elevation="lg" padding={42} borderRadius={24}>
            <div style={{display: 'flex', flexDirection: 'column', gap: 16}}>
              <div style={{fontSize: 24, fontWeight: 700, color: theme.colors.success}}>
                mode=&quot;impulse&quot; · delayFrames=18
              </div>
              <div style={{fontSize: 34, fontWeight: 700, color: theme.colors.textPrimary}}>
                Single Keyframe Glint
              </div>
              <Latex latex="\\Delta G^\\circ = \\Delta H^\\circ - T\\Delta S^\\circ" fontSize={36} />
            </div>
          </GlassSurface>
        </ShimmerSheen>
      </div>
    </StageLayout>
  );
};

const TiltCard3DDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <StageLayout padding={80}>
      <AuroraMeshBackdrop intensity={0.95} periodFrames={180} />
      <div style={{position: 'relative', zIndex: 1, display: 'flex', gap: 48, alignItems: 'center'}}>
        <TiltCard3D
          mode="entrance"
          delayFrames={4}
          padding={40}
          borderRadius={22}
          elevation="lg"
          rimLight
          shimmer
          shimmerMode="impulse"
        >
          <div style={{width: 440, display: 'flex', flexDirection: 'column', gap: 14}}>
            <div style={{fontSize: 32, fontWeight: 700, color: theme.colors.textPrimary}}>
              Entrance Tilt + Rim Light
            </div>
            <div style={{fontSize: 22, color: theme.colors.textSecondary}}>
              Powered by GlassSurface, Fresnel specular tracking, and theme elevationShadows.
            </div>
          </div>
        </TiltCard3D>
        <TiltCard3D
          mode="float"
          maxRotateX={7}
          maxRotateY={9}
          periodFrames={110}
          padding={40}
          borderRadius={22}
          elevation="floating"
          rimLight
        >
          <div style={{width: 440, display: 'flex', flexDirection: 'column', gap: 14}}>
            <div style={{fontSize: 32, fontWeight: 700, color: theme.colors.accent}}>
              Ambient Float + Fresnel
            </div>
            <Latex latex="|\\psi\\rangle = \\alpha|0\\rangle + \\beta|1\\rangle" fontSize={32} />
          </div>
        </TiltCard3D>
      </div>
    </StageLayout>
  );
};

const DepthParallaxStackDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <StageLayout padding={0}>
      <DepthParallaxStack
        perspectivePx={1200}
        driftPx={{x: 56, y: 28}}
        driftPeriodSec={4}
        focusZ={0}
        dofBlurMaxPx={3}
        quality="high"
      >
        <ParallaxLayer z={-420} atmosphericFade={0.28}>
          <div style={{width: '100%', height: '100%', position: 'relative'}}>
            <AuroraMeshBackdrop intensity={0.9} periodFrames={180} />
            <DotGridBackdrop variant="pattern" spacing={48} intensity={0.7} />
          </div>
        </ParallaxLayer>

        <ParallaxLayer z={0}>
          <div
            style={{
              width: '100%',
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <GlassSurface elevation="lg" padding={48} borderRadius={26} sheen sheenMode="loop">
              <div style={{display: 'flex', flexDirection: 'column', gap: 16, width: 760}}>
                <div style={{fontSize: 22, fontWeight: 700, color: theme.colors.accent}}>
                  Focal Plane · z = 0px
                </div>
                <div style={{fontSize: 42, fontWeight: 700, color: theme.colors.textPrimary}}>
                  DepthParallaxStack &amp; ParallaxLayer
                </div>
                <Latex
                  latex="\\Delta x(z) = \\Delta x_{\\text{cam}} \\cdot \\frac{f}{f - z}"
                  fontSize={36}
                />
              </div>
            </GlassSurface>
          </div>
        </ParallaxLayer>

        <ParallaxLayer z={190}>
          <div
            style={{
              width: '100%',
              height: '100%',
              position: 'relative',
              pointerEvents: 'none',
            }}
          >
            <div style={{position: 'absolute', top: 148, right: 165}}>
              <GlassSurface
                elevation="floating"
                padding={20}
                borderRadius={16}
                borderColor={theme.colors.accent}
              >
                <div style={{fontSize: 22, fontWeight: 700, color: theme.colors.textPrimary}}>
                  Foreground Layer · z = +190px
                </div>
              </GlassSurface>
            </div>
            <div style={{position: 'absolute', bottom: 156, left: 160}}>
              <GlassSurface elevation="md" padding={18} borderRadius={14}>
                <div style={{fontSize: 20, fontWeight: 600, color: theme.colors.success}}>
                  preserveSize=true · 0px static distortion
                </div>
              </GlassSurface>
            </div>
          </div>
        </ParallaxLayer>
      </DepthParallaxStack>
    </StageLayout>
  );
};

const AtmosphericVignetteDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <StageLayout padding={80}>
      <AuroraMeshBackdrop intensity={1} periodFrames={180} />
      <DotGridBackdrop variant="pattern" spacing={44} intensity={0.55} />
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          display: 'grid',
          gridTemplateColumns: '1.1fr 0.9fr',
          gap: 48,
          width: '100%',
          maxWidth: 1480,
          alignItems: 'center',
        }}
      >
        <GlassSurface elevation="lg" padding={42} borderRadius={24}>
          <div style={{display: 'flex', flexDirection: 'column', gap: 16}}>
            <div style={{fontSize: 22, fontWeight: 700, color: theme.colors.accent}}>
              focusCenter=[32, 50]
            </div>
            <div style={{fontSize: 40, fontWeight: 700, color: theme.colors.textPrimary}}>
              AtmosphericVignette
            </div>
            <div style={{fontSize: 24, color: theme.colors.textSecondary, lineHeight: 1.5}}>
              Tier-1 GPU radial framing spotlighting the primary left panel while softly tinting outer corners.
            </div>
          </div>
        </GlassSurface>
        <GlassSurface elevation="sm" padding={34} borderRadius={20}>
          <div style={{display: 'flex', flexDirection: 'column', gap: 12}}>
            <div style={{fontSize: 24, fontWeight: 700, color: theme.colors.textPrimary}}>
              Theme-Adapted Edge Falloff
            </div>
            <Latex latex="I(r) = I_0 \\cdot \\left(1 - \\text{smoothstep}(r_{\\text{in}}, r_{\\text{out}}, r)\\right)" fontSize={28} />
          </div>
        </GlassSurface>
      </div>
      <AtmosphericVignette
        focusCenter={[32, 50]}
        innerRadiusPct={38}
        outerRadiusPct={95}
        cornerGlowColor={theme.colors.accent}
        cornerGlowPosition={[16, 20]}
      />
    </StageLayout>
  );
};

const CameraRigDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <StageLayout padding={0}>
      <CameraRig
        unit="percent"
        keyframes={[
          {atSec: 0, x: 50, y: 50, zoom: 1},
          {atSec: 1.5, x: 70, y: 36, zoom: 1.75},
          {atSec: 3.5, x: 30, y: 66, zoom: 1.55},
          {atSec: 5.0, x: 50, y: 50, zoom: 1},
        ]}
        shakes={[
          {atSec: 1.5, durationSec: 0.35, amplitudePx: 9, direction: [1, 0]},
        ]}
      >
        <DepthParallaxStack linkCamera perspectivePx={1200}>
          <ParallaxLayer z={-380} atmosphericFade={0.22}>
            <div style={{width: '100%', height: '100%', position: 'relative'}}>
              <AuroraMeshBackdrop intensity={0.95} periodFrames={240} />
              <DotGridBackdrop variant="pattern" spacing={48} intensity={0.6} />
            </div>
          </ParallaxLayer>
          <ParallaxLayer z={0}>
            <div style={{width: '100%', height: '100%', position: 'relative'}}>
              <div style={{position: 'absolute', left: 160, top: 140}}>
                <GlassSurface elevation="md" padding={28} borderRadius={18}>
                  <div style={{fontSize: 30, fontWeight: 700, color: theme.colors.textPrimary}}>
                    CameraRig · Pan, Zoom &amp; Impact Shake
                  </div>
                </GlassSurface>
              </div>
              <div style={{position: 'absolute', left: 1120, top: 240}}>
                <GlassSurface
                  elevation="lg"
                  padding={32}
                  borderRadius={20}
                  borderColor={theme.colors.accent}
                >
                  <div style={{display: 'flex', flexDirection: 'column', gap: 10}}>
                    <div style={{fontSize: 22, fontWeight: 700, color: theme.colors.accent}}>
                      Focus Target A · t = 1.5s (1.75×)
                    </div>
                    <Latex latex="F = m\\frac{dv}{dt}" fontSize={38} />
                  </div>
                </GlassSurface>
              </div>
              <div style={{position: 'absolute', left: 320, top: 610}}>
                <GlassSurface
                  elevation="lg"
                  padding={32}
                  borderRadius={20}
                  borderColor={theme.colors.success}
                >
                  <div style={{display: 'flex', flexDirection: 'column', gap: 10}}>
                    <div style={{fontSize: 22, fontWeight: 700, color: theme.colors.success}}>
                      Focus Target B · t = 3.5s (1.55×)
                    </div>
                    <Latex latex="\\Delta p = \\int_{t_1}^{t_2} F(t)\\,dt" fontSize={36} />
                  </div>
                </GlassSurface>
              </div>
            </div>
          </ParallaxLayer>
        </DepthParallaxStack>
      </CameraRig>
      <AtmosphericVignette focusCenter={[50, 50]} innerRadiusPct={48} outerRadiusPct={98} />
    </StageLayout>
  );
};

const PrismSplitRevealDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <StageLayout padding={80}>
      <AuroraMeshBackdrop intensity={0.9} periodFrames={180} />
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          flexDirection: 'column',
          gap: 36,
          alignItems: 'center',
        }}
      >
        <PrismSplitReveal spreadPx={28} durationFrames={30} springPreset="snappy">
          <div style={{fontSize: 64, fontWeight: 800, color: theme.colors.textPrimary}}>
            PrismSplitReveal
          </div>
        </PrismSplitReveal>
        <PrismSplitReveal delayFrames={14} spreadPx={24} durationFrames={28}>
          <GlassSurface elevation="lg" padding={36} borderRadius={22}>
            <Latex latex="n(\\lambda) = A + \\frac{B}{\\lambda^2}" fontSize={44} />
          </GlassSurface>
        </PrismSplitReveal>
      </div>
    </StageLayout>
  );
};

const OrbitingOrb: React.FC = () => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();
  const angle = (frame / 75) * Math.PI * 2;
  const x = Math.cos(angle) * 290;
  const y = Math.sin(angle * 2) * 120;

  return (
    <div
      style={{
        width: 1920,
        height: 1080,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          width: 72,
          height: 72,
          borderRadius: 999,
          backgroundColor: theme.colors.accent,
          border: `3px solid ${theme.colors.textPrimary}`,
          transform: `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`,
        }}
      />
    </div>
  );
};

const MotionBlurTrailDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <StageLayout>
      <div
        style={{
          position: 'absolute',
          top: 72,
          fontSize: 34,
          fontWeight: 700,
          color: theme.colors.textPrimary,
          zIndex: 5,
        }}
      >
        MotionBlurTrail v2 (chromatic tintMode · activeStart/End gating)
      </div>
      <MotionBlurTrail
        ghostCount={4}
        stepFrames={2}
        maxOpacity={0.44}
        tintMode="chromatic"
        activeStartFrame={0}
        activeEndFrame={110}
        style={{position: 'absolute', inset: 0}}
      >
        <OrbitingOrb />
      </MotionBlurTrail>
    </StageLayout>
  );
};

const TitleCardDemo: React.FC = () => (
  <StageLayout safeArea="broadcast-title">
    <TitleCard
      variant="glass-card"
      motionPreset="masked-rise"
      backdropPreset="studio-aurora"
      backdropQuietCenter="strong"
      eyebrow="CHƯƠNG 01 · GIẢI TÍCH HIỆN ĐẠI"
      title={
        <span>
          Tích phân xác định <Latex latex="\int_a^b f(x)\,dx" fontSize={72} />
        </span>
      }
      subtitle="Trực quan hóa diện tích hình thang cong bằng tổng Riemann & GlassSurface"
      meta="30 fps · Hỗ trợ đa tỷ lệ 16:9 / 9:16"
      showAccentRule
      fadeInFrames={18}
      outFrames={12}
      totalFrames={90}
    />
  </StageLayout>
);

const SplitFrameDemo: React.FC = () => {
  const theme = useVideoTheme();
  const {width, height} = useSafeVideoConfig();
  const isPortrait = height > width;
  return (
    <StageLayout safeArea={isPortrait ? 'social-vertical' : 'broadcast-action'} showSafeGuides={isPortrait}>
      <SplitFrame
        ratio={[1.2, 1]}
        respectSafeArea={isPortrait}
        divider="gradient"
        paneSurface="glass"
        verticalAlign="stretch"
        animatePanes
        staggerFrames={8}
        header={
          <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
            <StepBadge step={1} label="Khung chia ngăn SplitFrame v2" />
            <span style={{fontSize: 22, color: theme.colors.textMuted}}>
              {isPortrait ? 'Xếp dọc 9:16 (intrinsic)' : 'Chia đôi ngang 16:9'}
            </span>
          </div>
        }
        left={
          <div
            style={{
              width: '100%',
              height: isPortrait ? 320 : 380,
              borderRadius: theme.layout.radiusMd,
              border: `${theme.layout.strokeThin}px solid ${theme.colors.border}`,
              backgroundColor: theme.colors.surfaceElevated,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexDirection: 'column',
              gap: 12,
              fontSize: 32,
              fontWeight: 700,
              color: theme.colors.accent,
            }}
          >
            <span>Visual Pane (ratio 1.2)</span>
            <Latex latex="y = x^2 \implies \int_0^2 x^2\,dx = \frac{8}{3}" fontSize={28} />
          </div>
        }
        right={
          <div style={{display: 'flex', flexDirection: 'column', gap: 16}}>
            <div style={{fontSize: 40, fontWeight: 700, color: theme.colors.textPrimary}}>
              Adaptive SplitFrame v2
            </div>
            <div style={{fontSize: 26, color: theme.colors.textSecondary, lineHeight: theme.typography.lineHeightRatio}}>
              Hỗ trợ header/footer, đường chia gradient, bề mặt glass/card, swapOnPortrait và tự co ôm chiều cao nội dung trên 9:16.
            </div>
          </div>
        }
      />
    </StageLayout>
  );
};

const SlideFrameDemo: React.FC = () => {
  const theme = useVideoTheme();
  const {width, height} = useSafeVideoConfig();
  const isPortrait = height > width;
  return (
    <StageLayout safeArea={isPortrait ? 'social-vertical' : 'broadcast-action'} showSafeGuides={isPortrait}>
      <SlideFrame
        kicker="PHẦN 2 · GIẢI TÍCH HÀM SỐ"
        title={
          <span>
            Định lý Cơ bản của Giải tích <Latex latex="\int_a^b f(x)\,dx" fontSize={isPortrait ? 32 : 42} />
          </span>
        }
        subtitle="Master presentation container kết hợp BackdropStage, SafeAreaBox và progress bar"
        step={2}
        slideNumber={2}
        totalSlides={6}
        showProgressBar
        backdropPreset="topographic-zen"
        backdropQuietCenter="strong"
        footerLeft="Khóa học Toán 12 · Chương Nguyên hàm & Tích phân"
        footerRight="30 fps · Studio Layout"
      >
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: isPortrait ? 'column' : 'row',
            gap: isPortrait ? 20 : 32,
            alignItems: 'stretch',
            justifyContent: 'center',
            minHeight: 0,
          }}
        >
          <div
            style={{
              flex: isPortrait ? '0 0 auto' : 1.2,
              borderRadius: theme.layout.radiusLg,
              border: `1px solid ${theme.colors.border}`,
              backgroundColor: theme.colors.surfaceOverlay,
              padding: 32,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              gap: 14,
            }}
          >
            <span style={{fontSize: 22, fontWeight: 700, color: theme.colors.accent}}>
              CÔNG THỨC NEWTON – LEIBNIZ
            </span>
            <Latex latex="\int_a^b f(x)\,dx = F(b) - F(a)" fontSize={isPortrait ? 36 : 48} />
          </div>
          <div
            style={{
              flex: isPortrait ? '0 0 auto' : 1,
              borderRadius: theme.layout.radiusLg,
              border: `1px solid ${theme.colors.borderSubtle}`,
              backgroundColor: theme.colors.surfaceElevated,
              padding: 32,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: 12,
              fontSize: isPortrait ? 22 : 26,
              color: theme.colors.textSecondary,
              lineHeight: theme.typography.lineHeightRatio,
            }}
          >
            <strong style={{color: theme.colors.textPrimary}}>Tự động lo trọn bộ khung slide:</strong>
            <span>• Header có StepBadge, kicker, tiêu đề và bộ đếm 02 / 06</span>
            <span>• SafeAreaBox bảo vệ lề trên 16:9 và 9:16</span>
            <span>• Thanh tiến độ ở đáy khớp slideNumber / totalSlides</span>
          </div>
        </div>
      </SlideFrame>
    </StageLayout>
  );
};

const BentoGridFrameDemo: React.FC = () => {
  const theme = useVideoTheme();
  const {width, height} = useSafeVideoConfig();
  const isPortrait = height > width;
  return (
    <StageLayout safeArea={isPortrait ? 'social-vertical' : 'broadcast-action'} showSafeGuides={isPortrait}>
      <SlideFrame
        kicker="TỔNG HỢP KIẾN THỨC"
        title="Các hằng đẳng thức & Đạo hàm Trọng tâm"
        slideNumber={4}
        totalSlides={6}
        showProgressBar
      >
        <BentoGridFrame
          columns={3}
          portraitColumns={1}
          defaultSurface="glass"
          animateItems
          staggerFrames={6}
          items={[
            {
              id: 'bento-main',
              colSpan: 2,
              eyebrow: 'ĐỊNH LÝ CHÍNH',
              title: 'Tổng Riemann giới hạn',
              accentColor: theme.colors.accent,
              content: (
                <div style={{display: 'flex', flexDirection: 'column', gap: 12}}>
                  <Latex
                    latex="\lim_{n \to \infty} \sum_{i=1}^n f(x_i^*)\,\Delta x = \int_a^b f(x)\,dx"
                    fontSize={isPortrait ? 28 : 40}
                  />
                  <span style={{fontSize: 22, color: theme.colors.textSecondary}}>
                    Chiếm colSpan = 2 trên màn hình ngang, tự thu về 1 cột trên 9:16.
                  </span>
                </div>
              ),
              footer: 'Định nghĩa giải tích cổ điển',
            },
            {
              id: 'bento-power',
              eyebrow: 'LŨY THỪA',
              title: 'Hàm đa thức',
              accentColor: theme.colors.success,
              surface: 'card',
              content: <Latex latex="\int x^n\,dx = \frac{x^{n+1}}{n+1} + C" fontSize={30} />,
              footer: 'Điều kiện: n ≠ -1',
            },
            {
              id: 'bento-exp',
              eyebrow: 'MŨ TỰ NHIÊN',
              title: 'Bất biến đạo hàm',
              accentColor: theme.colors.warning,
              surface: 'muted',
              content: <Latex latex="\int e^x\,dx = e^x + C" fontSize={30} />,
            },
            {
              id: 'bento-trig',
              eyebrow: 'LƯỢNG GIÁC',
              title: 'Dao động điều hòa',
              accentColor: theme.colors.danger,
              surface: 'outline',
              content: <Latex latex="\int \sin x\,dx = -\cos x + C" fontSize={28} />,
            },
            {
              id: 'bento-area',
              eyebrow: 'ỨNG DỤNG',
              title: 'Thể tích tròn xoay',
              content: <Latex latex="V = \pi \int_a^b [f(x)]^2\,dx" fontSize={28} />,
            },
          ]}
        />
      </SlideFrame>
    </StageLayout>
  );
};

const ComparisonFrameDemo: React.FC = () => {
  const theme = useVideoTheme();
  const {width, height} = useSafeVideoConfig();
  const isPortrait = height > width;
  return (
    <StageLayout safeArea={isPortrait ? 'social-vertical' : 'broadcast-action'} showSafeGuides={isPortrait}>
      <SlideFrame
        kicker="SO SÁNH PHƯƠNG PHÁP GIẢI"
        title="Tìm Diện tích Giới hạn bởi Hai Đường cong"
        slideNumber={5}
        totalSlides={6}
        showProgressBar
      >
        <ComparisonFrame
          connector="vs"
          surface="glass"
          animateColumns
          staggerFrames={10}
          columns={[
            {
              id: 'method-classic',
              badge: 'CÁCH 1 · HÌNH HỌC CỔ ĐIỂN',
              title: 'Chia nhỏ Tam giác & Hình thang',
              tone: 'warning',
              content: (
                <div style={{display: 'flex', flexDirection: 'column', gap: 14}}>
                  <Latex latex="S \approx \sum_{i=1}^n f(x_i^*)\,\Delta x" fontSize={isPortrait ? 26 : 34} />
                  <span style={{fontSize: isPortrait ? 20 : 24, color: theme.colors.textSecondary, lineHeight: theme.typography.lineHeightRatio}}>
                    Cần dựng đường phụ và chỉ xấp xỉ được với đường cong phi tuyến.
                  </span>
                </div>
              ),
              summary: 'Phức tạp khi đường biên cong bậc cao',
            },
            {
              id: 'method-calculus',
              badge: 'CÁCH 2 · TÍCH PHÂN XÁC ĐỊNH',
              title: 'Áp dụng Newton – Leibniz',
              tone: 'positive',
              content: (
                <div style={{display: 'flex', flexDirection: 'column', gap: 14}}>
                  <Latex latex="S = \int_a^b \big|f(x) - g(x)\big|\,dx" fontSize={isPortrait ? 26 : 34} />
                  <span style={{fontSize: isPortrait ? 20 : 24, color: theme.colors.textSecondary, lineHeight: theme.typography.lineHeightRatio}}>
                    Tính chính xác tuyệt đối chỉ qua hai giá trị nguyên hàm tại cận.
                  </span>
                </div>
              ),
              summary: 'Tối ưu · Chính xác · Mở rộng lên 3D',
            },
          ]}
        />
      </SlideFrame>
    </StageLayout>
  );
};

const FocusInsetFrameDemo: React.FC = () => {
  const theme = useVideoTheme();
  const {width, height} = useSafeVideoConfig();
  const isPortrait = height > width;
  return (
    <StageLayout safeArea={isPortrait ? 'social-vertical' : 'broadcast-action'} showSafeGuides={isPortrait}>
      <FocusInsetFrame
        mode={isPortrait ? 'marginalia' : 'pip'}
        pipCorner="bottom-right"
        pipWidthPct={32}
        insetSurface="glass"
        insetTitle="Công thức Trọng tâm"
        respectSafeArea
        primary={
          <div
            style={{
              width: '100%',
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: isPortrait ? 12 : 36,
              boxSizing: 'border-box',
            }}
          >
            <CoordinatePlane
              xDomain={[-0.4, 2.5]}
              yDomain={[-0.4, 4.6]}
              width={isPortrait ? 920 : 1480}
              height={isPortrait ? 640 : 880}
            >
              <ShadedArea fn={(x) => x * x} fromX={0} toX={2} delayFrames={16} durationFrames={32} />
              <AnimatedCurve
                fn={(x) => x * x}
                fromX={-0.3}
                toX={2.3}
                delayFrames={4}
                durationFrames={28}
                label="f(x) = x^2"
                labelOffset={{x: -20, y: -24}}
              />
            </CoordinatePlane>
          </div>
        }
        inset={
          <div style={{display: 'flex', flexDirection: 'column', gap: 12}}>
            <Latex latex="\int_0^2 x^2\,dx = \left[\frac{x^3}{3}\right]_0^2 = \frac{8}{3}" fontSize={isPortrait ? 28 : 30} />
            <span style={{fontSize: isPortrait ? 20 : 22, color: theme.colors.textSecondary, lineHeight: 1.4}}>
              Chế độ PiP giữ đồ thị 100% sân khấu và neo góc tôn trọng safeInsets; chuyển sang marginalia gọn trên 9:16.
            </span>
          </div>
        }
      />
    </StageLayout>
  );
};

const CalloutBoxDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <StageLayout padding={140}>
      <CalloutBox label="Key Definition" delayFrames={8} width={960}>
        <div style={{display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap'}}>
          <span>The definite integral</span>
          <Latex latex="\int_a^b f(x)\,dx" fontSize={32} color={theme.colors.accent} />
          <span>measures the signed area bounded by the curve on</span>
          <Latex latex="[a, b]" fontSize={32} color={theme.colors.accent} />
          <span>.</span>
        </div>
      </CalloutBox>
    </StageLayout>
  );
};

const LowerThirdDemo: React.FC = () => {
  const theme = useVideoTheme();
  const {width, height} = useSafeVideoConfig();
  const isPortrait = height > width;
  return (
    <StageLayout safeArea={isPortrait ? 'social-vertical' : 'broadcast-title'} showSafeGuides={isPortrait}>
      <div style={{fontSize: 42, fontWeight: 600, color: theme.colors.textMuted}}>
        Main Video Canvas
      </div>
      <LowerThird
        heading="Definite Integrals"
        subheading="Section 02 · Fundamental Theorem of Calculus"
        position="bottom-left"
        delayFrames={8}
        outFrames={12}
        totalFrames={90}
      />
    </StageLayout>
  );
};

const StepBadgeDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <StageLayout align="start" padding={160}>
      <div style={{display: 'flex', flexDirection: 'column', gap: 40}}>
        <StepBadge
          step={1}
          label="Define the interval"
          description="Set integration bounds from x = 0 to x = 2."
          delayFrames={4}
        />
        <StepBadge
          step={2}
          label="Compute the antiderivative"
          description="Apply the power rule to find F(x) = x³/3."
          delayFrames={24}
          accentColor={theme.colors.warning}
        />
        <StepBadge
          step={3}
          label="Evaluate the bounds"
          description="Subtract F(0) from F(2) to obtain 8/3."
          delayFrames={44}
          accentColor={theme.colors.success}
        />
      </div>
    </StageLayout>
  );
};

const CoordinatePlaneDemo: React.FC = () => (
  <StageLayout>
    <CoordinatePlane
      xDomain={[-1, 4]}
      yDomain={[-1, 4]}
      width={980}
      height={700}
      xLabel="x"
      yLabel="y"
    />
  </StageLayout>
);

const AnimatedCurveDemo: React.FC = () => (
  <StageLayout>
    <CoordinatePlane xDomain={[-0.4, 2.5]} yDomain={[-0.4, 4.5]} width={980} height={700}>
      <AnimatedCurve
        fn={(x) => x * x}
        fromX={-0.2}
        toX={2.1}
        durationFrames={45}
        label="f(x) = x^2"
        labelOffset={{x: 16, y: -12}}
      />
      <AnimatedCurve
        fn={(x) => 2 * x}
        fromX={-0.2}
        toX={2.1}
        delayFrames={24}
        durationFrames={36}
        stroke="#fbbf24"
        label="g(x) = 2x"
        labelOffset={{x: 16, y: 18}}
      />
    </CoordinatePlane>
  </StageLayout>
);

const ShadedAreaDemo: React.FC = () => (
  <StageLayout>
    <CoordinatePlane xDomain={[-0.3, 2.4]} yDomain={[-0.3, 4.5]} width={980} height={700}>
      <ShadedArea fn={(x) => x * x} fromX={0} toX={2} delayFrames={18} durationFrames={42} />
      <AnimatedCurve
        fn={(x) => x * x}
        fromX={-0.2}
        toX={2.2}
        durationFrames={24}
        label="y = x^2"
        labelOffset={{x: -24, y: -22}}
      />
    </CoordinatePlane>
  </StageLayout>
);

const VectorArrowDemo: React.FC = () => (
  <StageLayout>
    <CoordinatePlane xDomain={[-1, 4]} yDomain={[-1, 4]} width={980} height={700}>
      <VectorArrow
        from={[0, 0]}
        to={[3, 1]}
        color="#38bdf8"
        label="\vec{u} = (3, 1)"
        delayFrames={6}
      />
      <VectorArrow
        from={[0, 0]}
        to={[1, 3]}
        color="#fbbf24"
        label="\vec{v} = (1, 3)"
        delayFrames={22}
      />
      <VectorArrow
        from={[3, 1]}
        to={[4, 4]}
        color="#34d399"
        label="\vec{u} + \vec{v}"
        delayFrames={40}
      />
    </CoordinatePlane>
  </StageLayout>
);

const FormulaRevealDemo: React.FC = () => (
  <StageLayout>
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
      <FormulaReveal
        caption="Fundamental Theorem of Calculus"
        latex="\int_a^b f(x)\,dx = F(b) - F(a)"
        captionDelayFrames={0}
        delayFrames={14}
        fontSize={68}
      />
    </AbsoluteFill>
  </StageLayout>
);

const PointMarkerDemo: React.FC = () => (
  <StageLayout>
    <CoordinatePlane
      xDomain={[-1.5, 3.5]}
      yDomain={[-1.5, 5.5]}
      width={980}
      height={700}
      originLabel="O"
    >
      <AnimatedCurve
        fn={(x) => x ** 3 - 3 * x ** 2 + 4}
        fromX={-0.8}
        toX={3.1}
        durationFrames={32}
        label="y = x^3 - 3x^2 + 4"
        labelOffset={{x: -160, y: -24}}
      />
      <PointMarker
        x={0}
        y={4}
        label="A(0; 4)"
        labelPosition="top-right"
        delayFrames={32}
      />
      <PointMarker
        x={2}
        y={0}
        label="B(2; 0)"
        labelPosition="bottom"
        delayFrames={44}
      />
      <PointMarker
        x={3}
        y={4}
        label="M(3; 4)"
        labelPosition="top-left"
        color="#34d399"
        projectToAxes
        xTickLabel="3"
        yTickLabel="4"
        delayFrames={56}
      />
    </CoordinatePlane>
  </StageLayout>
);

const VariationTableDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <StageLayout>
      <div style={{display: 'flex', flexDirection: 'column', gap: 28, alignItems: 'center'}}>
        <Latex
          latex="y = \frac{x^2 - 2x + 2}{x - 1}"
          fontSize={40}
          color={theme.colors.accent}
        />
        <VariationTable
          width={1140}
          revealMode="sequential"
          stepFrames={14}
          highlightColumn={1}
          nodes={[
            {x: '-\\infty', yPosition: 'bottom', yValue: '-\\infty'},
            {x: '0', derivativeMark: '0', yPosition: 'top', yValue: '-2'},
            {
              x: '1',
              derivativeMark: 'double-bar',
              yDoubleBar: true,
              yLeft: '-\\infty',
              yLeftPosition: 'bottom',
              yRight: '+\\infty',
              yRightPosition: 'top',
            },
            {x: '2', derivativeMark: '0', yPosition: 'bottom', yValue: '2'},
            {x: '+\\infty', yPosition: 'top', yValue: '+\\infty'},
          ]}
          intervals={[
            {sign: '+', trend: 'up'},
            {sign: '-', trend: 'down'},
            {sign: '-', trend: 'down'},
            {sign: '+', trend: 'up'},
          ]}
        />
      </div>
    </StageLayout>
  );
};

const SignTableDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <StageLayout>
      <div style={{display: 'flex', flexDirection: 'column', gap: 28, alignItems: 'center'}}>
        <Latex
          latex="f(x) = \frac{x^2 - 4}{x - 1} \ge 0"
          fontSize={38}
          color={theme.colors.accent}
        />
        <SignTable
          width={1120}
          xValues={['-\\infty', '-2', '1', '2', '+\\infty']}
          highlightSigns="+"
          rowStaggerFrames={14}
          rows={[
            {label: 'x^2 - 4', marks: ['0', '|', '0'], signs: ['+', '-', '-', '+']},
            {label: 'x - 1', marks: ['|', '0', '|'], signs: ['-', '-', '+', '+']},
            {label: 'f(x)', marks: ['0', 'double-bar', '0'], signs: ['-', '+', '-', '+']},
          ]}
        />
      </div>
    </StageLayout>
  );
};

const NumberLineDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <StageLayout>
      <div style={{display: 'flex', flexDirection: 'column', gap: 32, alignItems: 'center'}}>
        <Latex
          latex="S = [-2;\, 1) \cup [3;\, +\infty)"
          fontSize={38}
          color={theme.colors.accent}
        />
        <NumberLine
          width={1120}
          domain={[-4, 5]}
          axisLabel="x"
          bracketStyle="vn"
          ticks={[
            {value: -2, latex: '-2'},
            {value: 1, latex: '1'},
            {value: 3, latex: '3'},
          ]}
          intervals={[
            {from: '-inf', to: -2, rightBracket: ')', mode: 'exclude'},
            {from: -2, to: 1, leftBracket: '[', rightBracket: ')', mode: 'keep'},
            {from: 1, to: 3, leftBracket: '[', rightBracket: ')', mode: 'exclude'},
            {from: 3, to: '+inf', leftBracket: '[', mode: 'keep'},
          ]}
        />
      </div>
    </StageLayout>
  );
};

const StepDerivationDemo: React.FC = () => (
  <StageLayout padding={80}>
    <div style={{width: '100%', maxWidth: 1320}}>
      <StepDerivation
        focusMode="active-bright"
        stepStaggerFrames={24}
        fontSize={34}
        steps={[
          {
            id: 's1',
            left: 'P',
            relation: '=',
            right: 'x + \\frac{4}{x - 1}',
            note: 'Với điều kiện',
            noteMath: 'x > 1',
          },
          {
            id: 's2',
            relation: '=',
            right: '(x - 1) + \\frac{4}{x - 1} + 1',
            note: 'Tách hạng tử để xuất hiện cặp nghịch đảo',
          },
          {
            id: 's3',
            relation: '\\ge',
            right: '2\\sqrt{(x - 1) \\cdot \\frac{4}{x - 1}} + 1',
            note: 'Áp dụng BĐT Cô-si cho 2 số dương',
          },
          {
            id: 's4',
            relation: '=',
            right: '5',
            accent: 'result',
            note: 'Dấu bằng xảy ra khi',
            noteMath: 'x = 3',
          },
        ]}
      />
    </div>
  </StageLayout>
);

const AsymptoteLineDemo: React.FC = () => (
  <StageLayout>
    <CoordinatePlane
      xDomain={[-3, 5]}
      yDomain={[-5, 7]}
      width={980}
      height={700}
      originLabel="O"
    >
      <AsymptoteLine type="vertical" value={1} label="x = 1" delayFrames={8} />
      <AsymptoteLine
        type="oblique"
        slope={1}
        intercept={-1}
        label="y = x - 1"
        color="#fbbf24"
        delayFrames={20}
      />
      <AnimatedCurve
        fn={(x) => (x * x - 2 * x + 2) / (x - 1)}
        asymptotes={[1]}
        fromX={-2.8}
        toX={4.8}
        samples={180}
        delayFrames={30}
        durationFrames={45}
        label="y = \frac{x^2-2x+2}{x-1}"
        labelOffset={{x: -220, y: 34}}
      />
    </CoordinatePlane>
  </StageLayout>
);

const TangentLineDemo: React.FC = () => (
  <StageLayout>
    <CoordinatePlane
      xDomain={[-2.4, 2.8]}
      yDomain={[-1.5, 4.5]}
      width={980}
      height={700}
      originLabel="O"
    >
      <AnimatedCurve
        fn={(x) => 0.35 * x ** 3 - 0.9 * x + 2}
        fromX={-2.1}
        toX={2.4}
        durationFrames={28}
        label="f(x)"
        labelOffset={{x: -56, y: -12}}
      />
      <TangentLine
        fn={(x) => 0.35 * x ** 3 - 0.9 * x + 2}
        x0={(p) => -1.4 + 2.8 * p}
        span={1.5}
        showSlopeTriangle
        label="y = f'(x_0)(x - x_0) + y_0"
        delayFrames={24}
        durationFrames={72}
      />
    </CoordinatePlane>
  </StageLayout>
);

const HalfPlaneRegionDemo: React.FC = () => (
  <StageLayout>
    <CoordinatePlane
      xDomain={[-1, 6]}
      yDomain={[-1, 7]}
      width={980}
      height={700}
      originLabel="O"
    >
      <HalfPlaneRegion a={1} b={0} c={0} operator=">=" shadeTarget="excluded" delayFrames={0} />
      <HalfPlaneRegion a={0} b={1} c={0} operator=">=" shadeTarget="excluded" delayFrames={14} />
      <HalfPlaneRegion
        a={1}
        b={1}
        c={4}
        operator="<="
        shadeTarget="excluded"
        label="x + y = 4"
        delayFrames={28}
      />
      <HalfPlaneRegion
        a={2}
        b={1}
        c={6}
        operator="<="
        shadeTarget="excluded"
        label="2x + y = 6"
        delayFrames={44}
      />
      <PointMarker x={2} y={2} label="(2; 2)" color="#34d399" delayFrames={72} />
    </CoordinatePlane>
  </StageLayout>
);

const UnitCircleDemo: React.FC = () => (
  <StageLayout>
    <UnitCircle
      fromAngle={0}
      toAngle={(2 * Math.PI) / 3}
      showSpecialAngles
      showProjections
      showTanAxis
      angleLabel="\alpha"
      pointLabel="M"
      durationFrames={64}
    />
  </StageLayout>
);

const GeometryCanvasDemo: React.FC = () => (
  <StageLayout>
    <GeometryCanvas xDomain={[-1.5, 7.5]} yDomain={[-1.5, 5.5]} width={920} height={700}>
      <GeoPolygon points={[[0, 0], [6, 0], [2, 4]]} delayFrames={0} durationFrames={32} />
      <GeoSegment from={[2, 4]} to={[2, 0]} dashed color="#fbbf24" label="h" delayFrames={34} />
      <GeoAngle vertex={[2, 0]} rayA={[6, 0]} rayB={[2, 4]} isRightAngle color="#fbbf24" delayFrames={46} />
      <GeoAngle vertex={[0, 0]} rayA={[6, 0]} rayB={[2, 4]} label="\alpha" delayFrames={52} />
      <GeoPoint at={[0, 0]} label="B" labelAngleDeg={-135} delayFrames={8} />
      <GeoPoint at={[6, 0]} label="C" labelAngleDeg={-45} delayFrames={14} />
      <GeoPoint at={[2, 4]} label="A" labelAngleDeg={90} delayFrames={20} />
      <GeoPoint at={[2, 0]} label="H" labelAngleDeg={-90} color="#fbbf24" delayFrames={42} />
    </GeometryCanvas>
  </StageLayout>
);

const GeoCircleDemo: React.FC = () => (
  <StageLayout>
    <GeometryCanvas xDomain={[-4.5, 4.5]} yDomain={[-3.5, 3.5]} width={880} height={680}>
      <GeoCircle center={[0, 0]} radius={2.6} showCenter label="(O; R)" durationFrames={40} />
      <GeoSegment from={[-2.6, 0]} to={[2.6, 0]} color="#cbd5e1" equalMarks={1} delayFrames={36} />
      <GeoSegment from={[0, 0]} to={[1.56, 2.08]} color="#34d399" label="R" delayFrames={46} />
      <GeoLine through={[[1.56, 2.08], [3.64, 0.52]]} color="#fbbf24" label="d" delayFrames={58} />
      <GeoAngle vertex={[1.56, 2.08]} rayA={[0, 0]} rayB={[3.64, 0.52]} isRightAngle color="#fbbf24" delayFrames={68} />
      <GeoPoint at={[0, 0]} label="O" labelAngleDeg={-135} delayFrames={4} />
      <GeoPoint at={[1.56, 2.08]} label="M" labelAngleDeg={60} color="#34d399" delayFrames={48} />
    </GeometryCanvas>
  </StageLayout>
);

const GeoAngleDemo: React.FC = () => (
  <StageLayout>
    <GeometryCanvas xDomain={[-1, 6]} yDomain={[-1, 5]} width={860} height={680}>
      <GeoPolygon points={[[0, 0], [5, 0], [2.5, 3.8]]} durationFrames={28} />
      <GeoSegment from={[0, 0]} to={[2.5, 3.8]} equalMarks={2} delayFrames={28} />
      <GeoSegment from={[5, 0]} to={[2.5, 3.8]} equalMarks={2} delayFrames={28} />
      <GeoAngle vertex={[0, 0]} rayA={[5, 0]} rayB={[2.5, 3.8]} arcs={1} label="\widehat{B}" delayFrames={36} />
      <GeoAngle vertex={[5, 0]} rayA={[0, 0]} rayB={[2.5, 3.8]} arcs={1} label="\widehat{C}" delayFrames={44} />
      <GeoAngle vertex={[2.5, 3.8]} rayA={[0, 0]} rayB={[5, 0]} arcs={2} color="#38bdf8" label="\widehat{A}" delayFrames={52} />
      <GeoPoint at={[2.5, 3.8]} label="A" labelAngleDeg={90} delayFrames={12} />
      <GeoPoint at={[0, 0]} label="B" labelAngleDeg={-135} delayFrames={12} />
      <GeoPoint at={[5, 0]} label="C" labelAngleDeg={-45} delayFrames={12} />
    </GeometryCanvas>
  </StageLayout>
);

const ProbabilityTreeDemo: React.FC = () => (
  <StageLayout>
    <ProbabilityTree
      rootLabel="\Omega"
      width={1220}
      height={680}
      levelStaggerFrames={24}
      branches={[
        {
          id: 'A',
          label: 'A',
          edgeLabel: '0{,}6',
          highlight: true,
          children: [
            {
              id: 'AB',
              label: 'B',
              edgeLabel: '0{,}8',
              terminalLabel: 'P(A\\cap B) = 0{,}48',
              highlight: true,
            },
            {
              id: 'ABc',
              label: '\\overline{B}',
              edgeLabel: '0{,}2',
              terminalLabel: 'P(A\\cap \\overline{B}) = 0{,}12',
            },
          ],
        },
        {
          id: 'Ac',
          label: '\\overline{A}',
          edgeLabel: '0{,}4',
          children: [
            {
              id: 'AcB',
              label: 'B',
              edgeLabel: '0{,}3',
              terminalLabel: 'P(\\overline{A}\\cap B) = 0{,}12',
              highlight: true,
            },
            {
              id: 'AcBc',
              label: '\\overline{B}',
              edgeLabel: '0{,}7',
              terminalLabel: 'P(\\overline{A}\\cap \\overline{B}) = 0{,}28',
            },
          ],
        },
      ]}
    />
  </StageLayout>
);

const Space3DCanvasDemo: React.FC = () => (
  <StageLayout>
    <Space3DCanvas width={1080} height={740} scale={96}>
      <Polyhedron3D
        preset="pyramid-quad"
        params={{a: 2.8, b: 3.4, h: 3.4, apexAt: 'A'}}
        durationFrames={32}
      />
    </Space3DCanvas>
  </StageLayout>
);

const Polyhedron3DDemo: React.FC = () => (
  <StageLayout>
    <Space3DCanvas width={1080} height={740} scale={96}>
      <Polyhedron3D
        preset="prism-tri"
        params={{a: 2.8, b: 3.4, h: 3.2}}
        durationFrames={34}
      />
    </Space3DCanvas>
  </StageLayout>
);

const SpaceSegmentDemo: React.FC = () => (
  <StageLayout>
    <Space3DCanvas width={1080} height={740} scale={96}>
      <Polyhedron3D
        preset="pyramid-quad"
        params={{a: 2.8, b: 3.4, h: 3.4, apexAt: 'A'}}
        durationFrames={24}
      />
      <SpaceSegment
        from={[1.4, -1.7, 3.4]}
        to={[1.4, -1.7, 0]}
        kind="altitude"
        showRightAngle
        rightAngleRef={[1.4, 1.7, 0]}
        label="SA \perp (ABCD)"
        delayFrames={24}
      />
      <SpaceSegment
        from={[-1.4, -1.7, 0]}
        to={[1.4, 1.7, 0]}
        kind="dashed"
        delayFrames={32}
      />
    </Space3DCanvas>
  </StageLayout>
);

const SpacePlaneSliceDemo: React.FC = () => (
  <StageLayout>
    <Space3DCanvas width={1080} height={740} scale={96}>
      <Polyhedron3D
        preset="pyramid-quad"
        params={{a: 2.8, b: 3.4, h: 3.5, apexAt: 'center'}}
        durationFrames={24}
      />
      <SpacePlaneSlice
        points={[
          [0.7, -0.85, 1.75],
          [0.7, 0.85, 1.75],
          [-0.7, 0.85, 1.75],
          [-0.7, -0.85, 1.75],
        ]}
        label="(P)"
        delayFrames={28}
      />
    </Space3DCanvas>
  </StageLayout>
);

const DihedralAngleMarkerDemo: React.FC = () => (
  <StageLayout>
    <Space3DCanvas width={1080} height={740} scale={96}>
      <Polyhedron3D
        preset="pyramid-quad"
        params={{a: 2.8, b: 3.4, h: 3.4, apexAt: 'A'}}
        durationFrames={22}
      />
      <DihedralAngleMarker
        apex={[1.4, 1.7, 0]}
        ray1={[1.4, -1.7, 0]}
        ray2={[1.4, -1.7, 3.4]}
        radius={1.1}
        label="\varphi = \widehat{SBA}"
        delayFrames={26}
      />
    </Space3DCanvas>
  </StageLayout>
);

const OxyzAxesDemo: React.FC = () => {
  const frame = useSafeFrame();
  return (
    <StageLayout>
      <Space3DCanvas
        projection="orbit"
        yawDeg={26 + frame * 0.45}
        pitchDeg={22}
        focalLength={12}
        width={1080}
        height={740}
        scale={96}
      >
        <OxyzAxes axisLength={3.1} showUnitVectors showNegativeAxes />
        <Polyhedron3D
          preset="box"
          params={{a: 2.2, b: 2.2, h: 2.0}}
          delayFrames={12}
          durationFrames={28}
        />
      </Space3DCanvas>
    </StageLayout>
  );
};

const RiemannSumDemo: React.FC = () => (
  <StageLayout>
    <CoordinatePlane
      xDomain={[-0.4, 2.6]}
      yDomain={[-0.5, 4.8]}
      width={1080}
      height={700}
    >
      <RiemannSum
        fn={(x) => x * x}
        fromX={0}
        toX={2}
        subdivisions={[4, 8, 16, 32]}
        method="midpoint"
        durationFrames={88}
      />
      <AnimatedCurve fn={(x) => x * x} fromX={0} toX={2.3} label="y = x^2" durationFrames={24} />
    </CoordinatePlane>
  </StageLayout>
);

const CobwebPlotDemo: React.FC = () => (
  <StageLayout>
    <CoordinatePlane
      xDomain={[-0.4, 3.2]}
      yDomain={[-0.4, 3.2]}
      aspectRatio="equal"
      width={1080}
      height={720}
    >
      <AnimatedCurve
        fn={(x) => Math.sqrt(Math.max(0, 2 + x))}
        fromX={-1.5}
        toX={3.1}
        label="f(x) = \sqrt{2+x}"
        durationFrames={20}
      />
      <CobwebPlot
        fn={(x) => Math.sqrt(2 + x)}
        u0={0.3}
        steps={5}
        delayFrames={18}
        framesPerStep={16}
      />
    </CoordinatePlane>
  </StageLayout>
);

const VennDiagramDemo: React.FC = () => (
  <StageLayout>
    <VennDiagram
      sets={[
        {id: 'A', label: 'A'},
        {id: 'B', label: 'B'},
        {id: 'C', label: 'C'},
      ]}
      highlightRegion="A_AND_B_AND_C"
      regionLabels={{
        onlyA: '12',
        onlyB: '15',
        onlyC: '10',
        AandB: '6',
        BandC: '5',
        CandA: '4',
        center: '3',
        outside: '5',
      }}
      width={1040}
      height={680}
    />
  </StageLayout>
);

const TermGroupingDemo: React.FC = () => (
  <StageLayout>
    <TermGrouping
      fontSize={44}
      staggerFrames={24}
      groups={[
        {
          id: 'pair',
          latex: '(x - 1) + \\frac{4}{x - 1}',
          annotation: 'Cô-si:',
          annotationMath: '\\ge 2\\sqrt{4} = 4',
          highlight: true,
        },
        {
          id: 'rest',
          operatorBefore: '+',
          latex: '1',
          annotation: 'Hằng số:',
          annotationMath: '= 1',
          position: 'top',
          color: '#10b981',
        },
      ]}
    />
  </StageLayout>
);

const SolidOfRevolutionDemo: React.FC = () => (
  <StageLayout>
    <CoordinatePlane
      xDomain={[-0.3, 2.5]}
      yDomain={[-2.2, 2.2]}
      aspectRatio="equal"
      width={1080}
      height={700}
    >
      <SolidOfRevolution
        fn={(x) => 0.4 + 0.55 * Math.sqrt(Math.max(0, x))}
        fromX={0}
        toX={2.1}
        ringCount={6}
        sliceAtX={(p) => 0.35 + p * 1.4}
        sliceLabel="R = f(x)"
        durationFrames={72}
      />
    </CoordinatePlane>
  </StageLayout>
);

const CombinatorialGridDemo: React.FC = () => (
  <StageLayout>
    <CombinatorialGrid
      rows={4}
      cols={6}
      checkerboard
      highlightedCells={[
        {row: 0, col: 0, label: 'S'},
        {row: 3, col: 5, label: 'T', color: '#10b981'},
        {row: 1, col: 3, color: '#ef4444', label: '\\times'},
      ]}
      paths={[
        {
          id: 'p1',
          points: [
            [0, 0],
            [2, 0],
            [2, 2],
            [4, 2],
            [4, 4],
            [6, 4],
          ],
          label: '\\binom{10}{4}',
        },
      ]}
      width={1040}
      height={700}
    />
  </StageLayout>
);

const ModularCircleDemo: React.FC = () => (
  <StageLayout>
    <ModularCircle
      modulus={7}
      stepMode="power"
      multiplier={3}
      startValue={1}
      centerLabel="\mathrm{ord}_7(3) = 6"
      highlightResidues={[1]}
      width={760}
      height={760}
    />
  </StageLayout>
);

const PhysicsStageDemo: React.FC = () => (
  <StageLayout>
    <PhysicsStage
      width={1080}
      height={680}
      pixelsPerMeter={110}
      origin={[220, 520]}
      showTicks
      groundY={0}
    />
  </StageLayout>
);

const ForceVectorDemo: React.FC = () => (
  <StageLayout>
    <PhysicsStage width={1080} height={680} pixelsPerMeter={110} origin={[220, 520]}>
      <ForceVector
        origin={[0, 0]}
        fx={4.4}
        fy={2.8}
        showComponents
        showAngleArc
        angleLabel="\theta"
        label="\vec{F}"
        fxLabel="F_x = F\cos\theta"
        fyLabel="F_y = F\sin\theta"
        delayFrames={8}
      />
    </PhysicsStage>
  </StageLayout>
);

const VectorSumDiagramDemo: React.FC = () => (
  <StageLayout>
    <PhysicsStage width={1080} height={680} pixelsPerMeter={105} origin={[220, 520]}>
      <VectorSumDiagram
        origin={[0, 0]}
        vectors={[
          {id: 'f1', fx: 4.2, fy: 0.9, label: '\\vec{F}_1'},
          {id: 'f2', fx: 1.5, fy: 2.8, label: '\\vec{F}_2'},
        ]}
        resultantLabel="\vec{F}_{hl}"
        mode="parallelogram"
        delayFrames={6}
      />
    </PhysicsStage>
  </StageLayout>
);

const TrajectoryMotionDemo: React.FC = () => (
  <StageLayout>
    <PhysicsStage
      width={1080}
      height={680}
      pixelsPerMeter={130}
      origin={[140, 560]}
      timeScale={0.5}
      groundY={0}
    >
      <TrajectoryMotion
        positionAt={(t) => [3.4 * t, 6.2 * t - 0.5 * 9.81 * t * t]}
        maxTimeSec={1.26}
        showVelocity
        showAcceleration
        strobeInterval={0.22}
        showProjections
        label="\vec{r}(t)"
        delayFrames={6}
      />
    </PhysicsStage>
  </StageLayout>
);

const InclinedPlaneRigDemo: React.FC = () => (
  <StageLayout>
    <InclinedPlaneRig
      angleDeg={30}
      baseLength={5.4}
      massPosition={0.55}
      blockLabel="m_1"
      frictionCoeff={0.22}
      pulleyAtTop
      hangingMassLabel="m_2"
      showForceDiagram
    />
  </StageLayout>
);

const SpringOscillatorDemo: React.FC = () => (
  <StageLayout>
    <PhysicsStage
      width={1080}
      height={640}
      pixelsPerMeter={110}
      origin={[180, 320]}
      showAxes={false}
    >
      <SpringOscillator
        anchor={[0, 0]}
        restLength={3.8}
        amplitude={1.2}
        omega={4.2}
        showVectors
        massLabel="m"
      />
    </PhysicsStage>
  </StageLayout>
);

const PendulumRigDemo: React.FC = () => (
  <StageLayout>
    <PhysicsStage
      width={1080}
      height={680}
      pixelsPerMeter={125}
      origin={[540, 110]}
      showAxes={false}
    >
      <PendulumRig
        pivot={[0, 0]}
        length={3.3}
        pegDistanceBelowPivot={1.75}
        maxAngleRad={0.44}
        omega={3.4}
        showForces
        angleLabel="\theta(t)"
        lengthLabel="L"
      />
    </PhysicsStage>
  </StageLayout>
);

const PhasorDiagramDemo: React.FC = () => (
  <StageLayout>
    <PhasorDiagram
      width={900}
      height={660}
      radiusPx={210}
      showResultant
      resultantLabel="A"
      highlightSector={[0, Math.PI / 3]}
      phasors={[
        {id: 'x1', amplitude: 3, omega: Math.PI * 0.7, phase0: Math.PI / 6, label: 'x_1'},
        {id: 'x2', amplitude: 2.2, omega: Math.PI * 0.7, phase0: -Math.PI / 3, label: 'x_2'},
      ]}
    />
  </StageLayout>
);

const EnergyBarGaugeDemo: React.FC = () => (
  <StageLayout>
    <PhysicsStage
      width={1080}
      height={640}
      pixelsPerMeter={105}
      origin={[120, 320]}
      showAxes={false}
    >
      <SpringOscillator
        anchor={[0, 0]}
        restLength={3.2}
        amplitude={1.1}
        omega={Math.PI}
        showVectors
        massLabel="m"
      />
      <EnergyBarGauge
        omega={Math.PI}
        amplitude={1.1}
        x={760}
        y={190}
        width={250}
        height={270}
      />
    </PhysicsStage>
  </StageLayout>
);

const WaveVisualizerDemo: React.FC = () => (
  <StageLayout>
    <PhysicsStage
      width={1080}
      height={680}
      pixelsPerMeter={100}
      origin={[120, 340]}
      showAxes={false}
    >
      <WaveVisualizer
        amplitude={1.35}
        wavelength={3.2}
        frequency={0.8}
        xRange={[0, 8.4]}
        label="y(x,t) = A\sin(kx - \omega t)"
      />
    </PhysicsStage>
  </StageLayout>
);

const StandingWaveDemo: React.FC = () => (
  <StageLayout>
    <StandingWave
      boundary="fixed-fixed"
      harmonics={3}
      amplitude={1.25}
      omega={4.2}
      length={8.4}
      label="\ell = 3\frac{\lambda}{2}"
    />
  </StageLayout>
);

const WaveInterference2DDemo: React.FC = () => (
  <StageLayout>
    <WaveInterference2D
      sourceDistance={4.4}
      wavelength={1.0}
      frequency={0.75}
      probePoint={[1.05, 1.9]}
      probeLabel="M"
    />
  </StageLayout>
);

const ElectricCircuitDemo: React.FC = () => (
  <StageLayout>
    <ElectricCircuit
      branches={[
        {id: 'src', from: [0, 0], to: [0, 2], type: 'battery', label: '(E, r)', current: (t) => (t > 0.6 ? 1.2 : 0)},
        {id: 'sw', from: [0, 2], to: [2, 2], type: 'switch', label: 'K', switchClosed: (t) => t > 0.6, current: (t) => (t > 0.6 ? 1.2 : 0)},
        {id: 'amp', from: [2, 2], to: [4, 2], type: 'ammeter', meterReading: '1.2 A', current: (t) => (t > 0.6 ? 1.2 : 0)},
        {id: 'bulb', from: [4, 2], to: [4, 0], type: 'bulb', label: '\\text{Đ}', current: (t) => (t > 0.6 ? 1.2 : 0)},
        {id: 'res', from: [4, 0], to: [0, 0], type: 'resistor', label: 'R', current: (t) => (t > 0.6 ? 1.2 : 0)},
        {id: 'vm', from: [4, 2], to: [6, 2], type: 'wire'},
        {id: 'vm-body', from: [6, 2], to: [6, 0], type: 'voltmeter', label: 'V', meterReading: '6.0 V'},
        {id: 'vm-ret', from: [6, 0], to: [4, 0], type: 'wire'},
      ]}
    />
  </StageLayout>
);

const RlcPhasorDemo: React.FC = () => (
  <StageLayout>
    <RlcPhasor
      ur={110}
      ul={95}
      uc={(t) => Math.max(40, 165 - 35 * t)}
      mode="origin"
      scalePxPerUnit={1.75}
    />
  </StageLayout>
);

const FieldLines2DDemo: React.FC = () => (
  <StageLayout>
    <FieldLines2D
      mode="magnetic-uniform"
      magneticDirection="cross"
      magneticStrengthB={1.4}
      particles={[{id: 'q1', x0: 0, y0: -1.4, vx0: 2.2, vy0: 0, q: 1, m: 1, label: 'q > 0'}]}
    />
  </StageLayout>
);

const GasPistonChamberDemo: React.FC = () => (
  <StageLayout>
    <GasPistonChamber
      volumeAt={(t) => 0.72 - 0.24 * Math.sin(1.4 * t)}
      temperatureAt={(t) => 300 + 180 * Math.max(0, Math.sin(1.4 * t))}
      heatFlux="heating"
    />
  </StageLayout>
);

const ThermoCycleDiagramDemo: React.FC = () => (
  <StageLayout>
    <ThermoCycleDiagram
      diagramType="pV"
      states={[
        {id: '1', label: '1', x: 2.0, y: 4.5},
        {id: '2', label: '2', x: 5.0, y: 1.8},
        {id: '3', label: '3', x: 6.5, y: 1.2},
        {id: '4', label: '4', x: 2.6, y: 3.1},
      ]}
      processes={[
        {from: '1', to: '2', kind: 'isothermal', label: 'T_1 = \\text{const}'},
        {from: '2', to: '3', kind: 'adiabatic', label: 'Q = 0'},
        {from: '3', to: '4', kind: 'isothermal', label: 'T_2 = \\text{const}'},
        {from: '4', to: '1', kind: 'adiabatic'},
      ]}
      workLabel="A = \\oint p\\,dV"
    />
  </StageLayout>
);

const RayOpticsBenchDemo: React.FC = () => (
  <StageLayout>
    <RayOpticsBench
      lensType="converging"
      focalLength={2.0}
      objectDistance={(t) => 3.6 - 0.55 * t}
      objectHeight={1.3}
    />
  </StageLayout>
);

const YoungSlitPatternDemo: React.FC = () => (
  <StageLayout>
    <YoungSlitPattern
      mode="monochromatic"
      wavelengthNm={532}
      slitSeparationMm={1.0}
      screenDistanceM={2.0}
      probeFringeOrder={(t) => 0.8 + 0.55 * t}
    />
  </StageLayout>
);

const ElectromagneticInductionDemo: React.FC = () => (
  <StageLayout>
    <ElectromagneticInduction
      magneticDirection="cross"
      magneticStrengthB={0.85}
      railSeparationL={0.5}
      resistanceR={2.0}
      rodVelocity={1.5}
    />
  </StageLayout>
);

const PulleySystemDemo: React.FC = () => (
  <StageLayout>
    <PulleySystem variant="atwood" m1={2.0} m2={3.2} showForces />
  </StageLayout>
);

const CollisionTrackDemo: React.FC = () => (
  <StageLayout>
    <CollisionTrack
      collisionType="elastic"
      m1={2.0}
      m2={1.2}
      v1={2.4}
      v2={-1.2}
      showMomentumBar
    />
  </StageLayout>
);

const RigidBodyPivotDemo: React.FC = () => (
  <StageLayout>
    <RigidBodyPivot
      beamLength={6.2}
      forces={[
        {id: 'f1', r: -2.3, angleDeg: -90, magnitude: 2.2, label: '\\vec{F}_1'},
        {id: 'f2', r: 2.1, angleDeg: -52, magnitude: 2.8, label: '\\vec{F}_2'},
      ]}
      showLeverArms
      showTorqueReadout
    />
  </StageLayout>
);

const CircularMotionRigDemo: React.FC = () => (
  <StageLayout>
    <CircularMotionRig
      radiusPx={195}
      omega0={1.6}
      angularAccel={0.25}
      showSweptArc
      showVectors
    />
  </StageLayout>
);

const KeplerOrbitDemo: React.FC = () => (
  <StageLayout>
    <KeplerOrbit
      eccentricity={0.52}
      orbitalPeriodSec={6}
      showEqualAreaSectors
      showVelocity
      showSecondFocus
    />
  </StageLayout>
);

const EnergyLevelDiagramDemo: React.FC = () => (
  <StageLayout>
    <EnergyLevelDiagram useVisualSpacing />
  </StageLayout>
);

const NuclearDecayViewDemo: React.FC = () => (
  <StageLayout>
    <NuclearDecayView rows={8} cols={12} halfLifeSec={2.2} showCurve />
  </StageLayout>
);

const MoleculeDiagramDemo: React.FC = () => (
  <StageLayout>
    <MoleculeDiagram
      width={900}
      height={600}
      atomRadius={42}
      atoms={[
        {id: 'c1', symbol: 'H_3C', rawLatex: true, x: 210, y: 300},
        {id: 'c2', symbol: 'CH', rawLatex: true, x: 450, y: 300, color: '#38bdf8', highlight: true},
        {id: 'c3', symbol: 'CH_2', rawLatex: true, x: 690, y: 300, color: '#38bdf8', highlight: true},
      ]}
      bonds={[
        {from: 'c1', to: 'c2', order: 1},
        {from: 'c2', to: 'c3', order: 2},
      ]}
    />
  </StageLayout>
);

const BohrAtomDemo: React.FC = () => (
  <StageLayout>
    <BohrAtom
      symbol="Na"
      protons={11}
      shells={[2, 8, 1]}
      highlightValenceShell
      ionCharge={1}
      size={640}
    />
  </StageLayout>
);

const ReactionEquationDemo: React.FC = () => (
  <StageLayout>
    <ReactionEquation
      reactants={[
        {coeff: '2', latex: '\\text{H}_2', state: 'g'},
        {latex: '\\text{O}_2', state: 'g'},
      ]}
      products={[{coeff: '2', latex: '\\text{H}_2\\text{O}', state: 'l'}]}
      conditionLatex="t^\circ"
      enthalpyLatex="\Delta_r H^\circ_{298} = -571.6\text{ kJ}"
      showBalancing
      fontSize={58}
    />
  </StageLayout>
);

const EnergyProfileDemo: React.FC = () => (
  <StageLayout>
    <EnergyProfile
      reactantEnergy={65}
      activationPeak={145}
      catalystActivationPeak={112}
      productEnergy={28}
      width={960}
      height={640}
    />
  </StageLayout>
);

const BeakerVesselDemo: React.FC = () => (
  <StageLayout>
    <BeakerVessel
      fillLevel={0.68}
      startColor="#38bdf8"
      endColor="#10b981"
      colorTransitionFrames={[20, 70]}
      effervescence
      electrodeStrip={{label: '\\text{Fe}', color: '#94a3b8', coatingColor: '#d97706'}}
      labelLatex="\text{Fe} + \text{CuSO}_4 \rightarrow \text{FeSO}_4 + \text{Cu}"
      width={420}
      height={460}
    />
  </StageLayout>
);

const OrganicStructureBuilderDemo: React.FC = () => (
  <StageLayout>
    <OrganicStructureBuilder
      template="benzene"
      showNumbering
      substituents={[
        {position: 1, groupLatex: 'OH', highlight: true},
        {position: 2, groupLatex: 'NO_2'},
        {position: 4, groupLatex: 'NO_2'},
        {position: 6, groupLatex: 'NO_2'},
      ]}
    />
  </StageLayout>
);

const OrbitalDiagramDemo: React.FC = () => (
  <StageLayout>
    <OrbitalDiagram mode="both" aoShape="pz" showRulesCheck />
  </StageLayout>
);

const PeriodicTableHighlightDemo: React.FC = () => (
  <StageLayout>
    <PeriodicTableHighlight
      mode="compact"
      zoomAtomicNumber={11}
      trendOverlay="electronegativity"
      highlightElements={[
        {z: 11, badge: 'IA'},
        {z: 17, badge: 'VIIA'},
      ]}
    />
  </StageLayout>
);

const TitrationBenchDemo: React.FC = () => (
  <StageLayout>
    <TitrationBench
      mode="weak-acid-strong-base"
      analyteFormula="\text{CH}_3\text{COOH}"
      indicator="phenolphthalein"
      pKa={4.76}
    />
  </StageLayout>
);

const ElectrochemicalCellDemo: React.FC = () => (
  <StageLayout>
    <ElectrochemicalCell
      cellType="galvanic"
      anode={{metal: 'Zn', ion: 'Zn^{2+}', standardPotential: -0.76}}
      cathode={{metal: 'Cu', ion: 'Cu^{2+}', standardPotential: 0.34}}
      showElectronFlow
      showVoltmeter
    />
  </StageLayout>
);

const PhaseDiagramPTDemo: React.FC = () => (
  <StageLayout>
    <PhaseDiagramPT
      substance="H2O"
      showRegions
      showSpecialPoints
      stateTrajectory={[
        {p: 0.004, t: 260, label: 'A'},
        {p: 1.0, t: 273, label: 'B'},
        {p: 1.0, t: 373, label: 'C'},
      ]}
      animateTracer
    />
  </StageLayout>
);

const ReactionKineticsViewDemo: React.FC = () => (
  <StageLayout>
    <ReactionKineticsView
      temperatureK={480}
      compareTemperatureK={300}
      activationEnergyKJ={50}
      catalystActivationKJ={36}
    />
  </StageLayout>
);

const EquilibriumShiftLabDemo: React.FC = () => (
  <StageLayout>
    <EquilibriumShiftLab
      enthalpySign="exothermic"
      disturbance="add-reactant"
      disturbanceTimeSec={2.0}
    />
  </StageLayout>
);

const SpectrumAnalyzerDemo: React.FC = () => (
  <StageLayout>
    <SpectrumAnalyzer
      mode="ir"
      titleLatex="\text{Phổ IR: Ethanol (CH}_3\text{CH}_2\text{OH)}"
      peaks={[
        {position: 3340, intensity: 78, width: 240, labelLatex: '\text{O-H}\,(3340)', highlight: true},
        {position: 2970, intensity: 64, width: 70, labelLatex: '\text{C-H}\,(2970)'},
        {position: 1055, intensity: 82, width: 55, labelLatex: '\text{C-O}\,(1055)'},
      ]}
    />
  </StageLayout>
);

const CrystalLattice3DDemo: React.FC = () => (
  <StageLayout>
    <CrystalLattice3D
      latticeType="nacl"
      highlightUnitSlice
      showPackingInfo
      atomRadiiMode="ball-and-stick"
    />
  </StageLayout>
);

const HessCycleDiagramDemo: React.FC = () => (
  <StageLayout>
    <HessCycleDiagram variant="born-haber" highlightRoute="auto" />
  </StageLayout>
);

const LabApparatusDemo: React.FC = () => (
  <StageLayout>
    <LabApparatus preset="distillation" showFlowArrows />
  </StageLayout>
);

const DataTableDemo: React.FC = () => (
  <StageLayout>
    <DataTable
      highlightRow={1}
      highlightCol="integral"
      columns={[
        {key: 'fn', label: 'Function'},
        {key: 'interval', label: 'Interval', align: 'center'},
        {key: 'integral', label: 'Exact Integral', align: 'right'},
        {key: 'decimal', label: 'Approx.', align: 'right'},
      ]}
      rows={[
        {
          fn: <Latex latex="f(x) = x" fontSize={22} />,
          interval: <Latex latex="[0, 2]" fontSize={22} />,
          integral: <Latex latex="2" fontSize={22} color="#38bdf8" />,
          decimal: '2.000',
        },
        {
          fn: <Latex latex="f(x) = x^2" fontSize={22} />,
          interval: <Latex latex="[0, 2]" fontSize={22} />,
          integral: <Latex latex="\frac{8}{3}" fontSize={22} color="#38bdf8" />,
          decimal: '2.667',
        },
        {
          fn: <Latex latex="f(x) = x^3" fontSize={22} />,
          interval: <Latex latex="[0, 2]" fontSize={22} />,
          integral: <Latex latex="4" fontSize={22} color="#38bdf8" />,
          decimal: '4.000',
        },
      ]}
    />
  </StageLayout>
);

const BarChartDemo: React.FC = () => (
  <StageLayout>
    <BarChart
      width={1060}
      height={620}
      unit="%"
      data={[
        {label: 'Q1', value: 42, color: '#38bdf8'},
        {label: 'Q2', value: 68, color: '#38bdf8'},
        {label: 'Q3', value: 54, color: '#fbbf24'},
        {label: 'Q4', value: 91, color: '#34d399'},
      ]}
    />
  </StageLayout>
);

const LineChartDemo: React.FC = () => (
  <StageLayout>
    <LineChart
      width={1060}
      height={620}
      series={[
        {
          id: 'model-a',
          label: 'Baseline',
          color: '#94a3b8',
          points: [
            {x: 0, y: 18},
            {x: 1, y: 28},
            {x: 2, y: 34},
            {x: 3, y: 45},
            {x: 4, y: 52},
          ],
        },
        {
          id: 'model-b',
          label: 'Optimized',
          color: '#38bdf8',
          points: [
            {x: 0, y: 20},
            {x: 1, y: 41},
            {x: 2, y: 63},
            {x: 3, y: 78},
            {x: 4, y: 94},
          ],
        },
      ]}
    />
  </StageLayout>
);

const PieDonutChartDemo: React.FC = () => (
  <StageLayout>
    <PieDonutChart
      radius={220}
      innerRadius={130}
      centerLabel="100%"
      slices={[
        {label: 'Physics', value: 38, color: '#38bdf8'},
        {label: 'Mathematics', value: 32, color: '#fbbf24'},
        {label: 'Chemistry', value: 18, color: '#34d399'},
        {label: 'Code', value: 12, color: '#a78bfa'},
      ]}
    />
  </StageLayout>
);

const ComparisonMatrixDemo: React.FC = () => (
  <StageLayout>
    <ComparisonMatrix
      headers={['Standard CSS', 'Remotion Inline SVG']}
      highlightColumn={1}
      items={[
        {feature: 'Frame-accurate deterministic render', values: [false, true]},
        {feature: 'Zero external stylesheet conflicts', values: [false, true]},
        {feature: 'Vector scaling at 1080p / 4K', values: ['Partial', true]},
        {feature: 'Native KaTeX LaTeX integration', values: [false, true]},
      ]}
    />
  </StageLayout>
);

const HistogramChartDemo: React.FC = () => (
  <StageLayout>
    <HistogramChart
      width={1100}
      height={650}
      title="Phân bố điểm thi thử Toán THPT (Mẫu ghép nhóm)"
      xLabel="Điểm số [a; b)"
      yLabel="Số học sinh (n)"
      showPolygon
      showOgive
      highlightBins={[3]}
      bins={[
        {from: 4, to: 5, count: 4},
        {from: 5, to: 6, count: 9},
        {from: 6, to: 7, count: 16},
        {from: 7, to: 8, count: 22},
        {from: 8, to: 9, count: 13},
        {from: 9, to: 10, count: 6},
      ]}
    />
  </StageLayout>
);

const BoxPlotChartDemo: React.FC = () => (
  <StageLayout>
    <BoxPlotChart
      width={1080}
      height={640}
      title="So sánh phân bố điểm kiểm tra theo Tứ phân vị"
      valueLabel="Điểm số"
      showIqrBracket
      referenceLine={{value: 5, label: 'Ngưỡng đạt (5.0)'}}
      groups={[
        {
          id: '12a1',
          label: 'Lớp 12A1',
          values: [3.2, 5.4, 6.0, 6.5, 6.8, 7.1, 7.4, 7.8, 8.2, 8.5, 9.6],
          color: '#38bdf8',
        },
        {
          id: '12a2',
          label: 'Lớp 12A2',
          values: [4.5, 5.0, 5.3, 5.8, 6.1, 6.4, 6.9, 7.2, 7.5, 8.8],
          color: '#34d399',
        },
      ]}
    />
  </StageLayout>
);

const ScatterRegressionChartDemo: React.FC = () => (
  <StageLayout>
    <ScatterRegressionChart
      width={1100}
      height={660}
      title="Thí nghiệm con lắc đơn: Khảo sát T² theo chiều dài ℓ"
      xLabelLatex="\\ell\\;(\\text{m})"
      yLabelLatex="T^2\\;(\\text{s}^2)"
      regression="linear"
      showConfidenceBand
      showResiduals
      points={[
        {x: 0.2, y: 0.82, xErr: 0.015, yErr: 0.08},
        {x: 0.4, y: 1.59, xErr: 0.015, yErr: 0.1},
        {x: 0.6, y: 2.45, xErr: 0.015, yErr: 0.11},
        {x: 0.8, y: 3.18, xErr: 0.015, yErr: 0.12},
        {x: 1.0, y: 4.06, xErr: 0.015, yErr: 0.14},
      ]}
    />
  </StageLayout>
);

const TraceTruthTableDemo: React.FC = () => (
  <StageLayout>
    <TraceTruthTable
      mode="trace"
      width={1160}
      title="Truy vết Tìm kiếm nhị phân — Tìm target = 23 trong [2, 8, 14, 19, 23, 31, 45]"
      framesPerStep={25}
      columns={[
        {key: 'low', label: 'low', role: 'pointer'},
        {key: 'high', label: 'high', role: 'pointer'},
        {key: 'mid', label: 'mid', role: 'pointer'},
        {key: 'amid', label: 'A[mid]', role: 'state'},
        {key: 'decision', label: 'Nhánh điều kiện', align: 'left'},
      ]}
      rows={[
        {
          stepLabel: 'Lần 1',
          values: {low: 0, high: 6, mid: 3, amid: 19, decision: '19 < 23 → thu hẹp nửa phải'},
          cellStates: {mid: 'write', amid: 'read', decision: 'compare'},
          note: 'mid = (0 + 6) // 2 = 3; A[3] = 19 < 23 nên cập nhật low = mid + 1 = 4.',
        },
        {
          stepLabel: 'Lần 2',
          values: {low: 4, high: 6, mid: 5, amid: 31, decision: '31 > 23 → thu hẹp nửa trái'},
          cellStates: {low: 'write', mid: 'write', amid: 'read', decision: 'compare'},
          note: 'mid = (4 + 6) // 2 = 5; A[5] = 31 > 23 nên cập nhật high = mid - 1 = 4.',
        },
        {
          stepLabel: 'Lần 3',
          values: {low: 4, high: 4, mid: 4, amid: 23, decision: '23 == 23 → Tìm thấy tại index 4'},
          cellStates: {high: 'write', mid: 'match', amid: 'match', decision: 'match'},
          rowState: 'match',
          note: 'A[4] = 23 khớp target! Thuật toán dừng và trả về chỉ số 4.',
        },
      ]}
    />
  </StageLayout>
);

const HeatmapMatrixDemo: React.FC = () => (
  <StageLayout>
    <HeatmapMatrix
      width={1020}
      height={650}
      title="Ma trận nhầm lẫn (Confusion Matrix — Phân loại 3 lớp AI THPT)"
      xAxisTitle="Nhãn dự đoán (Predicted)"
      yAxisTitle="Nhãn thực tế (Actual)"
      colorScale="confusion"
      rowLabels={['Chữ số 0', 'Chữ số 1', 'Chữ số 2']}
      colLabels={['Chữ số 0', 'Chữ số 1', 'Chữ số 2']}
      values={[
        [46, 2, 1],
        [1, 51, 3],
        [0, 2, 44],
      ]}
      highlightCells={[{row: 1, col: 1}]}
    />
  </StageLayout>
);

const ComboChartDemo: React.FC = () => (
  <StageLayout>
    <ComboChart
      width={1100}
      height={660}
      title="Biểu đồ khí hậu & tăng trưởng: Lượng mưa (mm) và Nhiệt độ (°C)"
      categories={['T1', 'T3', 'T5', 'T7', 'T9', 'T11']}
      leftAxis={{label: 'Lượng mưa (mm)', unit: '', decimalPlaces: 0}}
      rightAxis={{label: 'Nhiệt độ (°C)', unit: '°C', decimalPlaces: 1}}
      barSeries={[
        {id: 'rain', label: 'Lượng mưa (mm)', values: [22, 48, 185, 295, 240, 64]},
      ]}
      lineSeries={[
        {
          id: 'temp',
          label: 'Nhiệt độ TB (°C)',
          values: [16.5, 20.8, 27.6, 29.4, 27.1, 21.3],
          smooth: true,
        },
      ]}
    />
  </StageLayout>
);

const RadarChartDemo: React.FC = () => (
  <StageLayout>
    <RadarChart
      width={980}
      height={660}
      title="Đánh giá năng lực thuật toán & mô hình"
      levels={4}
      maxValue={100}
      showValues
      axes={[
        {key: 'speed', label: 'Tốc độ'},
        {key: 'accuracy', label: 'Độ chính xác'},
        {key: 'memory', label: 'Tiết kiệm RAM'},
        {key: 'stability', label: 'Tính ổn định'},
        {key: 'interpret', label: 'Dễ giải thích'},
      ]}
      series={[
        {
          id: 'alg-a',
          label: 'Thuật toán A',
          values: {speed: 92, accuracy: 86, memory: 78, stability: 72, interpret: 88},
        },
        {
          id: 'alg-b',
          label: 'Thuật toán B',
          values: {speed: 74, accuracy: 96, memory: 64, stability: 90, interpret: 65},
          dashed: true,
        },
      ]}
    />
  </StageLayout>
);

const WaterfallChartDemo: React.FC = () => (
  <StageLayout>
    <WaterfallChart
      width={1100}
      height={650}
      title="Phân tích biến động Lợi nhuận / Cân bằng ngân sách (tỷ đồng)"
      yLabel="Giá trị (tỷ VNĐ)"
      items={[
        {id: 'start', label: 'Doanh thu Q1', value: 120, kind: 'start'},
        {id: 'plus1', label: 'Mở rộng SP', value: 45, kind: 'delta'},
        {id: 'minus1', label: 'Chi phí vận hành', value: -38, kind: 'delta'},
        {id: 'minus2', label: 'Khấu hao & Thuế', value: -22, kind: 'delta'},
        {id: 'plus2', label: 'Tối ưu hạ tầng', value: 18, kind: 'delta'},
        {id: 'end', label: 'Lợi nhuận ròng', kind: 'total'},
      ]}
    />
  </StageLayout>
);

const FunnelChartDemo: React.FC = () => (
  <StageLayout>
    <FunnelChart
      width={1060}
      height={640}
      title="Phễu chuyển đổi khóa học STEM trực tuyến"
      stages={[
        {id: 'visit', label: 'Truy cập trang', sublabel: 'Tổng lượt xem', value: 12000},
        {id: 'trial', label: 'Học thử miễn phí', sublabel: 'Tạo tài khoản', value: 6400},
        {id: 'active', label: 'Hoàn thành bài 1', sublabel: 'Tương tác sâu', value: 3840},
        {id: 'enrolled', label: 'Đăng ký chính thức', sublabel: 'Học viên trả phí', value: 1920},
      ]}
    />
  </StageLayout>
);

const KpiStatCardDemo: React.FC = () => (
  <StageLayout>
    <div style={{display: 'flex', flexWrap: 'wrap', gap: 28, justifyContent: 'center'}}>
      <KpiStatCard
        width={440}
        label="Điểm trung bình toàn khóa"
        badge="Toán 12"
        value={8.45}
        decimalPlaces={2}
        delta={6.8}
        deltaLabel="So với học kỳ trước"
        targetLabel="Mục tiêu: 8.20"
        sparkline={[7.4, 7.6, 7.55, 7.85, 8.1, 8.28, 8.45]}
      />
      <KpiStatCard
        width={440}
        label="Thời gian thực thi trung bình"
        badge="Thuật toán"
        value={42}
        suffix=" ms"
        delta={-28.5}
        deltaInvertColor
        deltaLabel="Sau tối ưu bằng Quy hoạch động"
        targetLabel="Ngưỡng: < 50 ms"
        accentColor="#34d399"
        sparkline={[68, 64, 59, 52, 48, 44, 42]}
      />
    </div>
  </StageLayout>
);

const SAMPLE_CODE_LINES = [
  '# Tích phân gần đúng hình thang (Tin & Toán THPT)',
  'def trapezoidal_integral(f, a, b, n=100):',
  '    h = (b - a) / n',
  '    total = 0.5 * (f(a) + f(b))',
  '    for i in range(1, n):',
  '        x_i = a + i * h',
  '        total += f(x_i)',
  '    return total * h',
];

const CodeWindowDemo: React.FC = () => (
  <StageLayout>
    <CodeWindow
      width={1100}
      showWindowControls
      tabs={[
        {id: 'main', filename: 'integral.py', languageLabel: 'Python 3.12', modified: true},
        {id: 'test', filename: 'queries.sql', languageLabel: 'SQL'},
      ]}
      activeTabId="main"
      footer={
        <>
          <span>Python • Phương pháp hình thang</span>
          <span>UTF-8 • O(n)</span>
        </>
      }
    >
      <CodeReveal
        lines={SAMPLE_CODE_LINES}
        mode="line"
        framesPerStep={1}
        showCursor={false}
        showIndentGuides
        indentSize={4}
      />
    </CodeWindow>
  </StageLayout>
);

const CodeRevealDemo: React.FC = () => (
  <StageLayout>
    <CodeWindow filename="binary_search.cpp" language="cpp" languageLabel="C++17" width={1100} showWindowControls>
      <CodeReveal
        lines={[
          '#include <vector>',
          'int binarySearch(const std::vector<int>& a, int target) {',
          '  int l = 0, r = (int)a.size() - 1;',
          '  while (l <= r) {',
          '    int mid = l + (r - l) / 2;',
          '    if (a[mid] == target) return mid;',
          '    (a[mid] < target) ? (l = mid + 1) : (r = mid - 1);',
          '  }',
          '  return -1;',
          '}',
        ]}
        mode="typewriter"
        charsPerFrame={3.0}
        delayFrames={8}
        showIndentGuides
        indentSize={2}
      />
    </CodeWindow>
  </StageLayout>
);

const LineHighlighterDemo: React.FC = () => (
  <StageLayout>
    <CodeWindow filename="integral.py" languageLabel="Python" width={1100} showWindowControls>
      <LineHighlighter
        lines={SAMPLE_CODE_LINES}
        showIndentGuides
        indentSize={4}
        steps={[
          {range: [2, 4], startFrame: 0},
          {range: [5, 7], startFrame: 28, color: '#fbbf24'},
          {range: [8, 8], startFrame: 56, extraRanges: [[3, 3]], color: '#34d399'},
        ]}
        inlineHighlights={[
          {line: 6, match: 'a + i * h', color: '#fbbf24'},
          {line: 8, match: 'total * h', color: '#34d399'},
        ]}
      />
    </CodeWindow>
  </StageLayout>
);

const CodeAnnotationDemo: React.FC = () => (
  <StageLayout align="start" padding={120}>
    <CodeWindow filename="integral.py" languageLabel="Python" width={880} showWindowControls>
      <LineHighlighter
        lines={SAMPLE_CODE_LINES}
        focusRange={[5, 7]}
        dimOpacity={0.36}
        showIndentGuides
        indentSize={4}
      />
      <CodeAnnotation
        targetRange={[5, 7]}
        side="right"
        maxWidth={430}
        text="Cộng dồn giá trị hàm tại các mốc chia trong đoạn"
        latex="S_n = h\left(\frac{f(a)+f(b)}{2} + \sum_{i=1}^{n-1} f(a + ih)\right)"
        delayFrames={10}
      />
    </CodeWindow>
  </StageLayout>
);

const CodeDiffDemo: React.FC = () => (
  <StageLayout>
    <CodeWindow
      filename="two_sum.py"
      languageLabel="Python • Split Diff"
      width={1420}
      showWindowControls
      footer={
        <>
          <span>Vét cạn O(n²) → Bảng băm O(n)</span>
          <span>Split View + Word Diff</span>
        </>
      }
    >
      <CodeDiff
        layout="split"
        delayFrames={8}
        rows={[
          {type: 'unchanged', text: 'def two_sum(nums, target):'},
          {type: 'removed', text: '    for i in range(len(nums)):'},
          {type: 'removed', text: '        for j in range(i + 1, len(nums)):'},
          {type: 'removed', text: '            if nums[i] + nums[j] == target:'},
          {type: 'removed', text: '                return [i, j]'},
          {type: 'added', text: '    seen = {}'},
          {type: 'added', text: '    for i, x in enumerate(nums):'},
          {type: 'added', text: '        if target - x in seen:'},
          {type: 'added', text: '            return [seen[target - x], i]'},
          {type: 'added', text: '        seen[x] = i'},
        ]}
      />
    </CodeWindow>
  </StageLayout>
);

const TerminalConsoleDemo: React.FC = () => (
  <StageLayout>
    <TerminalConsole
      title="Terminal — python3 prime_check.py"
      shellLabel="Python 3.12 • UTF-8"
      width={1140}
      lines={[
        {kind: 'command', prompt: '$ ', text: 'python3 prime_check.py', startFrame: 0},
        {kind: 'stdin', prompt: 'Nhập số nguyên dương n = ', text: '29', startFrame: 20},
        {kind: 'info', text: 'Kiểm tra ước từ 2 đến floor(sqrt(29)) = 5...', startFrame: 38},
        {kind: 'success', text: '✓ Kết quả: 29 là số nguyên tố!', startFrame: 56},
        {kind: 'command', prompt: '$ ', text: 'python3 prime_check.py < bad_input.txt', startFrame: 76},
        {kind: 'stderr', text: 'ValueError: n phải là số nguyên >= 2', startFrame: 98},
      ]}
      footer={
        <>
          <span>Exit Code: 0 → 1</span>
          <span>stdin / stdout / stderr</span>
        </>
      }
    />
  </StageLayout>
);

const PseudocodeBlockDemo: React.FC = () => (
  <StageLayout>
    <PseudocodeBlock
      algorithmNumber="Thuật toán 1"
      title="Tìm kiếm nhị phân (Binary Search)"
      inputLatex="\\text{Mảng tăng } A[0..n-1],\\; \\text{giá trị cần tìm } x"
      outputLatex="\\text{Chỉ số } k \\text{ sao cho } A[k] = x \\text{ hoặc } -1"
      width={1200}
      lines={[
        {text: 'Set $l \\leftarrow 0,\\; r \\leftarrow n - 1$', indent: 0},
        {text: 'while $l \\le r$ do', indent: 0, commentLatex: 'O(\\log n)'},
        {text: 'Set $mid \\leftarrow \\lfloor (l + r) / 2 \\rfloor$', indent: 1},
        {text: 'if $A[mid] = x$ then', indent: 1},
        {text: 'return $mid$', indent: 2},
        {text: 'else if $A[mid] < x$ then $l \\leftarrow mid + 1$', indent: 1},
        {text: 'else $r \\leftarrow mid - 1$', indent: 1},
        {text: 'return $-1$', indent: 0},
      ]}
      steps={[
        {range: [1, 1], startFrame: 0},
        {range: [2, 3], startFrame: 24, color: '#fbbf24'},
        {range: [4, 5], startFrame: 48, color: '#34d399'},
        {range: [6, 7], startFrame: 72},
      ]}
    />
  </StageLayout>
);

const BINARY_SEARCH_PY = [
  'def binary_search(a, target):',
  '    l, r = 0, len(a) - 1',
  '    while l <= r:',
  '        mid = (l + r) // 2',
  '        if a[mid] == target:',
  '            return mid',
  '        l = mid + 1 if a[mid] < target else l',
  '        r = mid - 1 if a[mid] > target else r',
  '    return -1',
];

const ExecutionWatchPanelDemo: React.FC = () => (
  <StageLayout padding={56}>
    <SplitFrame
      ratio={[1.15, 1]}
      gap={36}
      left={
        <CodeWindow filename="binary_search.py" language="python" width="100%" fontSize={21} lineHeight={36} showWindowControls>
          <LineHighlighter
            lines={BINARY_SEARCH_PY}
            showIndentGuides
            indentSize={4}
            steps={[
              {range: [2, 2], startFrame: 0},
              {range: [4, 7], startFrame: 30, color: '#fbbf24'},
              {range: [4, 6], startFrame: 65, color: '#34d399'},
            ]}
          />
        </CodeWindow>
      }
      right={
        <ExecutionWatchPanel
          title="Trace — target = 13"
          width="100%"
          snapshots={[
            {
              startFrame: 0,
              line: 2,
              label: 'Khởi tạo biên',
              variables: [
                {name: 'l', latexName: 'l', value: 0, type: 'int'},
                {name: 'r', latexName: 'r', value: 5, type: 'int'},
                {name: 'mid', latexName: '\\text{mid}', value: '—', type: 'int'},
              ],
              arrayState: {
                name: 'a',
                values: [2, 5, 9, 13, 18, 24],
                pointers: [
                  {name: 'l', index: 0, color: '#38bdf8'},
                  {name: 'r', index: 5, color: '#f87171'},
                ],
              },
              callStack: [{fn: 'binary_search', args: 'a, 13', state: 'active'}],
            },
            {
              startFrame: 30,
              line: 4,
              label: 'a[2] = 9 < 13',
              variables: [
                {name: 'l', latexName: 'l', value: 3, type: 'int'},
                {name: 'r', latexName: 'r', value: 5, type: 'int'},
                {name: 'mid', latexName: '\\text{mid}', value: 2, type: 'int'},
              ],
              arrayState: {
                name: 'a',
                values: [2, 5, 9, 13, 18, 24],
                highlightedIndices: [2],
                pointers: [
                  {name: 'mid', index: 2, color: '#fbbf24'},
                  {name: 'l', index: 3, color: '#38bdf8'},
                  {name: 'r', index: 5, color: '#f87171'},
                ],
              },
              callStack: [{fn: 'binary_search', args: 'a, 13', state: 'active'}],
            },
            {
              startFrame: 65,
              line: 6,
              label: 'Tìm thấy tại mid = 3',
              variables: [
                {name: 'l', latexName: 'l', value: 3, type: 'int'},
                {name: 'r', latexName: 'r', value: 5, type: 'int'},
                {name: 'mid', latexName: '\\text{mid}', value: 3, type: 'int'},
              ],
              arrayState: {
                name: 'a',
                values: [2, 5, 9, 13, 18, 24],
                sortedIndices: [3],
                pointers: [
                  {name: 'mid', index: 3, color: '#34d399'},
                  {name: 'l', index: 3, color: '#38bdf8'},
                  {name: 'r', index: 5, color: '#f87171'},
                ],
              },
              callStack: [{fn: 'binary_search', args: 'a, 13', state: 'returning', returnValue: 3}],
            },
          ]}
        />
      }
    />
  </StageLayout>
);

const FileTreeExplorerDemo: React.FC = () => (
  <StageLayout padding={56}>
    <SplitFrame
      ratio={[1, 1.35]}
      gap={36}
      left={
        <FileTreeExplorer
          title="WEB-THPT-12"
          width="100%"
          activeSteps={[
            {path: 'index.html', startFrame: 0},
            {path: 'styles/theme.css', startFrame: 32},
            {path: 'scripts/quiz.js', startFrame: 64},
          ]}
          nodes={[
            {name: 'index.html', kind: 'file', status: 'modified', badge: 'HTML'},
            {
              name: 'styles',
              kind: 'folder',
              expanded: true,
              children: [
                {name: 'theme.css', kind: 'file', status: 'added', badge: 'NEW'},
                {name: 'legacy.css', kind: 'file', status: 'deleted'},
              ],
            },
            {
              name: 'scripts',
              kind: 'folder',
              expandAtFrame: 24,
              children: [
                {name: 'quiz.js', kind: 'file', status: 'modified', description: 'Chấm điểm'},
                {name: 'data.json', kind: 'file'},
              ],
            },
          ]}
        />
      }
      right={
        <CodeWindow filename="index.html" language="html" languageLabel="HTML5" width="100%" showWindowControls>
          <CodeReveal
            lines={[
              '<!doctype html>',
              '<html lang="vi">',
              '  <head>',
              '    <link rel="stylesheet" href="styles/theme.css" />',
              '  </head>',
              '  <body>',
              '    <main id="quiz-root"></main>',
              '    <script src="scripts/quiz.js"></script>',
              '  </body>',
              '</html>',
            ]}
            framesPerStep={5}
            showIndentGuides
            indentSize={2}
          />
        </CodeWindow>
      }
    />
  </StageLayout>
);

const NotebookCodeCellDemo: React.FC = () => (
  <StageLayout>
    <NotebookCodeCell
      executionCount={1}
      title="Vật lý tính toán — Con lắc đơn (Euler-Cromer)"
      language="python"
      width={1180}
      codeRevealMode="line"
      framesPerStep={6}
      executionTimeLabel="8.4 ms"
      code={[
        'import math',
        'g, L, theta0 = 9.81, 1.0, 0.20  # rad',
        'T_exact = 2 * math.pi * math.sqrt(L / g)',
        'omega = math.sqrt(g / L)',
        'print(f"T = {T_exact:.4f} s, omega = {omega:.3f} rad/s")',
      ]}
      outputText="T = 2.0061 s, omega = 3.132 rad/s"
      outputLatex="T = 2\\pi\\sqrt{\\frac{L}{g}} \\approx 2.0061\\text{ s},\\quad \\omega = \\sqrt{\\frac{g}{L}} \\approx 3.132\\text{ rad/s}"
      outputTable={{
        columns: ['t (s)', 'theta (rad)', 'v (m/s)', 'E (J)'],
        rows: [
          ['0.00', '0.2000', '0.000', '0.1956'],
          ['0.50', '0.0012', '-0.626', '0.1956'],
          ['1.00', '-0.1999', '-0.004', '0.1956'],
        ],
      }}
    />
  </StageLayout>
);

const CodeStepPlayerDemo: React.FC = () => (
  <StageLayout padding={44}>
    <CodeStepPlayer
      filename="gcd_euclid.py"
      language="python"
      languageLabel="Python 3.12"
      width={1620}
      watchTitle="Call Stack & Biến"
      terminalTitle="Console — python3 gcd_euclid.py"
      lines={[
        'def gcd(a, b):',
        '    if b == 0:',
        '        return a',
        '    return gcd(b, a % b)',
        '',
        'ans = gcd(48, 18)',
        'print("GCD =", ans)',
      ]}
      walkthroughSteps={[
        {
          startFrame: 0,
          title: 'Gọi gcd(48, 18)',
          focusRange: [6, 6],
          annotation: {
            targetLine: 6,
            side: 'bottom',
            text: 'Bắt đầu bài toán ước chung lớn nhất',
            latex: '\\gcd(48, 18)',
          },
          variables: [
            {name: 'a', value: 48, type: 'int'},
            {name: 'b', value: 18, type: 'int'},
          ],
          callStack: [{fn: 'gcd', args: '48, 18', state: 'active'}],
        },
        {
          startFrame: 32,
          title: 'Đệ quy bước 1: 48 mod 18 = 12',
          focusRange: [4, 4],
          color: '#fbbf24',
          inlineHighlights: [{line: 4, match: 'a % b', color: '#fbbf24'}],
          variables: [
            {name: 'a', value: 18, type: 'int'},
            {name: 'b', value: 12, type: 'int'},
          ],
          callStack: [
            {fn: 'gcd', args: '48, 18', state: 'waiting'},
            {fn: 'gcd', args: '18, 12', state: 'active'},
          ],
        },
        {
          startFrame: 66,
          title: 'Đạt điều kiện dừng b = 0 tại gcd(6, 0)',
          focusRange: [2, 3],
          color: '#34d399',
          variables: [
            {name: 'a', value: 6, type: 'int'},
            {name: 'b', value: 0, type: 'int'},
          ],
          callStack: [
            {fn: 'gcd', args: '48, 18', state: 'waiting'},
            {fn: 'gcd', args: '18, 12', state: 'waiting'},
            {fn: 'gcd', args: '6, 0', state: 'returning', returnValue: 6},
          ],
        },
        {
          startFrame: 98,
          title: 'In kết quả ra Console',
          focusRange: [7, 7],
          color: '#38bdf8',
          variables: [{name: 'ans', value: 6, type: 'int'}],
          callStack: [{fn: 'gcd', args: '48, 18', state: 'returning', returnValue: 6}],
        },
      ]}
      terminalLines={[
        {kind: 'command', prompt: '$ ', text: 'python3 gcd_euclid.py', startFrame: 0},
        {kind: 'success', text: 'GCD = 6', startFrame: 100},
      ]}
    />
  </StageLayout>
);

const HttpApiPlaygroundDemo: React.FC = () => (
  <StageLayout>
    <HttpApiPlayground
      title="REST API — Tính điểm chuẩn & Xếp loại"
      method="POST"
      url="https://api.school.edu.vn/v1/scores/evaluate"
      queryBadge="JSON"
      width={1420}
      statusCode={200}
      statusText="OK"
      latencyMs={24}
      delayFrames={4}
      responseDelayFrames={26}
      requestHeaders={[
        {key: 'Content-Type', value: 'application/json'},
        {key: 'Authorization', value: 'Bearer eyJhbGciOi...'},
      ]}
      requestBody={{
        studentId: 'HS-12A1-08',
        scores: {math: 9.2, physics: 8.75, informatics: 9.5},
      }}
      responseHeaders={[
        {key: 'Content-Type', value: 'application/json; charset=utf-8'},
        {key: 'X-Cache', value: 'MISS'},
      ]}
      responseBody={{
        ok: true,
        average: 9.15,
        rank: 'Gioi',
        eligiblePrograms: ['Khoa hoc May tinh', 'Toan - Tin'],
      }}
      highlightResponseLines={[3, 4]}
    />
  </StageLayout>
);

export const LIBRARY_GROUPS: Array<{
  id: ShowcaseItem['libraryId'];
  label: string;
  packageName: string;
}> = [
  {id: 'examples', label: 'Examples', packageName: 'src/examples'},
  {id: 'core', label: 'Core Primitives', packageName: '@lib/core'},
  {id: 'general', label: 'General Presentation', packageName: '@lib/general'},
  {id: 'math', label: 'Math & Coordinates', packageName: '@lib/math'},
  {id: 'physics', label: 'Physics Simulation', packageName: '@lib/physics'},
  {id: 'chemistry', label: 'Chemistry', packageName: '@lib/chemistry'},
  {id: 'charts', label: 'Charts & Tables', packageName: '@lib/charts'},
  {id: 'code', label: 'Code Walkthrough', packageName: '@lib/code'},
];

const RAW_SHOWCASE_ITEMS: RawShowcaseItem[] = [
  {
    id: 'core-latex',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'Latex',
    filePath: 'src/libs/core/typography/Latex.tsx',
    summary: 'Deterministic LaTeX renderer for HTML and inline SVG (<SvgLatex>) with colorMap / colorizeLatex() theme-synced coloring, spokenLabel accessibility, and pluggable MathRenderBackend.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: LatexDemo,
    usageCode: `import {Latex, StageLayout} from '@lib/core';

export const Example = () => (
  <StageLayout>
    <Latex
      latex="\\int_0^2 x^2 \\, dx = \\left[ \\frac{x^3}{3} \\right]_0^2 = \\frac{8}{3}"
      displayMode
      fontSize={64}
      colorMap={{'x^2': 0, dx: 1, '\\\\frac{8}{3}': 'success'}}
      spokenLabel="Tích phân xác định từ 0 đến 2 của x bình phương dx bằng tám phần ba"
    />
  </StageLayout>
);`,
    props: [
      {name: 'latex', type: 'string', defaultValue: 'required', description: 'Standard LaTeX math expression.'},
      {name: 'displayMode', type: 'boolean', defaultValue: 'false', description: 'Render block-level display math.'},
      {name: 'fontSize', type: "number | 'inherit'", defaultValue: 'theme.typography.bodySize', description: 'Base math font size in pixels or inherit from parent text.'},
      {name: 'inlineScale', type: 'number', defaultValue: '0.85', description: 'Inline height multiplier compensating KaTeX 1.21em magnification when displayMode is false.'},
      {name: 'color', type: 'string', defaultValue: 'theme.colors.textPrimary', description: 'Default rendered glyph color.'},
      {name: 'colorMap', type: 'Record<string, string | number>', defaultValue: 'undefined', description: 'Maps LaTeX sub-terms to theme seriesPalette indices (0, 1, "series:2"), semantic keys ("accent", "success", "warning", "danger"), or hex/rgb colors via colorizeLatex().'},
      {name: 'spokenLabel', type: 'string', defaultValue: 'latex', description: 'Natural-language aria-label announced by screen readers (paired with role="math" / role="img").'},
      {name: 'backend', type: 'MathRenderBackend', defaultValue: 'useMathBackend()', description: 'Optional per-instance math renderer backend override (e.g. pure-SVG MathJax/Typst backend).'},
    ],
  },
  {
    id: 'core-math-backend-provider',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'MathBackendProvider & Fonts',
    filePath: 'src/libs/core/runtime/MathBackendContext.tsx',
    summary: 'Pluggable MathRenderBackend context (enabling pure-SVG math without <foreignObject>) paired with waitForCoreFonts() / useWaitForCoreFonts() headless FOUT guard.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: MathBackendProviderDemo,
    usageCode: `import {
  MathBackendProvider,
  type MathRenderBackend,
  StageLayout,
  SvgLatex,
  useWaitForCoreFonts,
} from '@lib/core';

const myVectorBackend: MathRenderBackend = {
  id: 'typst-svg',
  supportsPureSvg: true,
  render: ({latex}) => ({kind: 'svg', viewBox: '0 0 300 60', svgMarkup: \`<text y="40">\${latex}</text>\`}),
};

export const Example = () => {
  useWaitForCoreFonts(); // Holds Remotion delayRender until UI + KaTeX fonts load
  return (
    <MathBackendProvider backend={myVectorBackend}>
      <StageLayout>
        <svg viewBox="0 0 600 120">
          <SvgLatex latex="E = mc^2" x={300} y={60} spokenLabel="E equals m c squared" />
        </svg>
      </StageLayout>
    </MathBackendProvider>
  );
};`,
    props: [
      {name: 'backend', type: 'MathRenderBackend', defaultValue: 'KATEX_DOM_BACKEND', description: 'Renderer implementing {id, supportsPureSvg, render(req)}. Pure-SVG backends bypass <foreignObject> in <SvgLatex>.'},
      {name: 'waitForCoreFonts(opts)', type: 'Promise<CoreFontsReadinessResult>', defaultValue: 'async helper', description: 'Loads UI + Vietnamese diacritics + Mono + KaTeX font faces with timeout safety; resolves immediately in SSR/Node.'},
      {name: 'useWaitForCoreFonts(opts)', type: 'CoreFontsReadinessResult', defaultValue: 'React hook', description: 'Calls Remotion delayRender()/continueRender() automatically inside compositions to eliminate frame-0 FOUT.'},
    ],
  },
  {
    id: 'core-fade',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'Fade',
    filePath: 'src/libs/core/motion/transitions/Fade.tsx',
    summary: 'Asymmetric opacity transition with configurable M3/Keynote easing, fromOpacity/toOpacity partial dimming, optional optical blurPx, and dual-phase exit.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: FadeDemo,
    usageCode: `import {Fade, StageLayout} from '@lib/core';

export const Example = () => (
  <StageLayout>
    <Fade inFrames={22} outFrames={14} totalFrames={90} easing="editorialOut" blurPx={8}>
      <h1 style={{fontSize: 72, margin: 0}}>Editorial Fade + Blur</h1>
    </Fade>
  </StageLayout>
);`,
    props: [
      {name: 'children', type: 'ReactNode', defaultValue: 'required', description: 'Element to fade.'},
      {name: 'inFrames / inSec', type: 'number', defaultValue: '15 frames', description: 'Entrance fade duration in frames or FPS-independent seconds.'},
      {name: 'fromOpacity / toOpacity', type: 'number', defaultValue: '0 / 1', description: 'Initial and settled opacity bounds (useful for partial dimming).'},
      {name: 'easing / exitEasing', type: 'EasingPreset', defaultValue: "'emphasizedDecelerate' / 'emphasizedAccelerate'", description: 'Material 3 / Keynote easing presets for entrance and exit.'},
      {name: 'blurPx', type: 'number', defaultValue: '0', description: 'Optional optical blur fading to 0px (auto-disabled under quality="fast" or reducedMotion).'},
      {name: 'outFrames / totalFrames / exit', type: "number | 'auto'", defaultValue: '0', description: 'Exit timing or automatic 0.7x asymmetric exit via theme.motion.exitSpeedMultiplier.'},
    ],
  },
  {
    id: 'core-spring-slide',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'SpringSlide',
    filePath: 'src/libs/core/motion/transitions/SpringSlide.tsx',
    summary: 'GPU-composited translate3d spring entrance & exit with perceptual springPreset/bounce, integrated fromOpacity, and Disney parabolic arcHeight.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: SpringSlideDemo,
    usageCode: `import {SpringSlide, StageLayout} from '@lib/core';

export const Example = () => (
  <StageLayout>
    <SpringSlide fromX={-140} fromY={24} arcHeight={-48} springPreset="bouncy" fromOpacity={0} totalFrames={90} exit="auto">
      <div style={{fontSize: 64, fontWeight: 700}}>Spring Arc Motion</div>
    </SpringSlide>
  </StageLayout>
);`,
    props: [
      {name: 'fromX / fromY', type: 'number', defaultValue: '0 / 24', description: 'Initial translation offset in pixels.'},
      {name: 'springPreset', type: "'spatial' | 'effects' | 'snappy' | 'gentle' | 'bouncy' | 'editorial'", defaultValue: 'theme.motion.springs.spatial', description: 'Semantic spring personality from the active VideoTheme.'},
      {name: 'bounce', type: 'number', defaultValue: 'undefined', description: 'Perceptual rebound [-0.95, 0.95] (0 = critically damped zero overshoot).'},
      {name: 'fromOpacity', type: 'number', defaultValue: 'undefined', description: 'Optional paired opacity entrance/exit so <Fade> nesting is unnecessary.'},
      {name: 'arcHeight', type: 'number', defaultValue: '0', description: 'Parabolic vertical arc deflection (px) during travel (returns to 0 when settled).'},
      {name: 'outFrames / totalFrames / exit', type: "number | 'auto'", defaultValue: 'none', description: 'Optional exit slide back toward exitX/exitY (defaults to fromX/fromY).'},
    ],
  },
  {
    id: 'core-clip-wipe',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'ClipWipe',
    filePath: 'src/libs/core/motion/transitions/ClipWipe.tsx',
    summary: 'Directional & radial CSS clip-path wipe supporting editorialOut easing, symmetrical center/circle/diagonal wipes, soft featherPx edge, and exit.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: ClipWipeDemo,
    usageCode: `import {ClipWipe, StageLayout} from '@lib/core';

export const Example = () => (
  <StageLayout>
    <ClipWipe direction="center-x" durationFrames={32} easing="editorialOut">
      <div style={{fontSize: 48, fontWeight: 700}}>Symmetrical Center Wipe</div>
    </ClipWipe>
  </StageLayout>
);`,
    props: [
      {name: 'direction', type: "'ltr' | 'rtl' | 'ttb' | 'btt' | 'center-x' | 'center-y' | 'circle' | 'diagonal'", defaultValue: "'ltr'", description: 'Reveal sweep geometry.'},
      {name: 'easing', type: 'EasingPreset', defaultValue: "'editorialOut'", description: 'Easing curve driving the wipe progress.'},
      {name: 'featherPx', type: 'number', defaultValue: '0', description: 'Optional soft leading gradient mask edge (px) on linear directions.'},
      {name: 'durationFrames / durationSec', type: 'number', defaultValue: '30 frames', description: 'Sweep duration in frames or seconds.'},
      {name: 'outFrames / totalFrames / exit', type: "number | 'auto'", defaultValue: 'none', description: 'Optional exit close-wipe lifecycle.'},
    ],
  },
  {
    id: 'core-stage-layout',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'StageLayout',
    filePath: 'src/libs/core/stage/StageLayout.tsx',
    summary: 'Multi-aspect StageContext provider & AbsoluteFill wrapper delivering orientation, 1080p scale, STAGE_Z_LAYERS, broadcast/social safeInsets, and authoring guides.',
    durationInFrames: 60,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    demoComponent: StageLayoutDemo,
    usageCode: `import {SafeAreaBox, StageLayout, useStageContext} from '@lib/core';

export const Example = () => {
  const {orientation} = useStageContext();
  return (
    <StageLayout safeArea="broadcast-title" showSafeGuides>
      <SafeAreaBox>
        <h1 style={{fontSize: 48, margin: 0}}>Stage ({orientation})</h1>
      </SafeAreaBox>
    </StageLayout>
  );
};`,
    props: [
      {name: 'backgroundColor', type: 'string', defaultValue: 'theme.colors.background', description: 'Canvas fill color.'},
      {name: 'padding', type: 'number', defaultValue: '0', description: 'Extra inner padding in pixels.'},
      {name: 'align', type: "'center' | 'start'", defaultValue: "'center'", description: 'Flex alignment inside AbsoluteFill.'},
      {name: 'safeArea', type: "'none' | 'broadcast-action' | 'broadcast-title' | 'social-vertical'", defaultValue: "'none'", description: 'Computes safeInsets in StageContext for broadcast or vertical social HUDs.'},
      {name: 'applySafeInsets', type: 'boolean', defaultValue: 'false', description: 'Pads StageLayout itself by safeInsets (leave false when using full-bleed backdrops + SafeAreaBox).'},
      {name: 'showSafeGuides', type: 'boolean', defaultValue: 'false', description: 'Overlays non-interactive dashed safe-area bounds during slide authoring.'},
    ],
  },
  {
    id: 'core-safe-area-box',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'SafeAreaBox',
    filePath: 'src/libs/core/stage/SafeAreaBox.tsx',
    summary: 'Foreground safe-zone container inheriting StageContext safeInsets (or custom preset) while keeping background layers edge-to-edge.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: SafeAreaBoxDemo,
    usageCode: `import {AuroraMeshBackdrop, SafeAreaBox, StageLayout} from '@lib/core';
import {SplitFrame} from '@lib/general';

export const Example = () => (
  <StageLayout safeArea="social-vertical" showSafeGuides>
    <AuroraMeshBackdrop />
    <SafeAreaBox>
      <SplitFrame left={<div>Visual</div>} right={<div>Auto portrait stack</div>} />
    </SafeAreaBox>
  </StageLayout>
);`,
    props: [
      {name: 'safeArea', type: "'none' | 'broadcast-action' | 'broadcast-title' | 'social-vertical'", defaultValue: 'inherited', description: 'Optional safe-zone preset override.'},
      {name: 'extraPadding', type: 'number', defaultValue: '0', description: 'Additional uniform padding added on top of safeInsets.'},
      {name: 'align / justify', type: 'Flex alignment', defaultValue: "'stretch' / 'center'", description: 'Child alignment inside safe area.'},
    ],
  },
  {
    id: 'core-seed-provider',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'SeedProvider',
    filePath: 'src/libs/core/runtime/SeedContext.tsx',
    summary: 'Hierarchical deterministic PRNG scope paired with useSvgId() so multiple sibling ParticleField or HighlighterSweep instances differ cleanly yet reproduce 100%.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: SeedProviderDemo,
    usageCode: `import {ParticleField, SeedProvider, StageLayout} from '@lib/core';

export const Example = () => (
  <SeedProvider seed="lesson-gravity">
    <StageLayout>
      <ParticleField preset="electrons" />
      <ParticleField preset="dust" />
    </StageLayout>
  </SeedProvider>
);`,
    props: [
      {name: 'seed', type: 'string', defaultValue: 'required', description: 'Hierarchical scope identifier prepended to nested useDeterministicSeed() keys.'},
      {name: 'children', type: 'ReactNode', defaultValue: 'required', description: 'Subtree sharing the seeded PRNG scope.'},
    ],
  },
  {
    id: 'core-theme-provider',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'VideoThemeProvider',
    filePath: 'src/libs/core/runtime/ThemeContext.tsx',
    summary: 'Context provider supplying DARK_THEME, LIGHT_THEME, ACADEMIC_PAPER_THEME, HIGH_CONTRAST_THEME, or partial brand overrides across all 7 libraries.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: VideoThemeProviderDemo,
    usageCode: `import {ACADEMIC_PAPER_THEME, StageLayout, VideoThemeProvider} from '@lib/core';
import {CalloutBox} from '@lib/general';

export const Example = () => (
  <VideoThemeProvider theme={ACADEMIC_PAPER_THEME}>
    <StageLayout padding={80}>
      <CalloutBox label="Editorial Paper">Uses ivory background and crisp layout tokens.</CalloutBox>
    </StageLayout>
  </VideoThemeProvider>
);`,
    props: [
      {name: 'theme', type: 'PartialVideoTheme | VideoTheme', defaultValue: 'DARK_THEME', description: 'Preset (DARK_THEME, LIGHT_THEME, ACADEMIC_PAPER_THEME, HIGH_CONTRAST_THEME) or deep-merged partial override (colors, typography scale, layout radii/strokes, motion, effects).'},
      {name: 'children', type: 'ReactNode', defaultValue: 'required', description: 'Subtree receiving the active VideoTheme.'},
    ],
  },
  {
    id: 'core-static-frame-provider',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'StaticFrameProvider',
    filePath: 'src/libs/core/timeline/TimelineContext.tsx',
    summary: 'Timeline abstraction enabling static web rendering (defaults to frame 120) plus composable sub-timeline transforms (offsetFrames, playbackRate, loopFrames) without Remotion <Sequence>.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: StaticFrameProviderDemo,
    usageCode: `import {LIGHT_THEME, StaticFrameProvider, VideoThemeProvider} from '@lib/core';
import {BarChart} from '@lib/charts';

export const SubTimelineExample = () => (
  <VideoThemeProvider theme={LIGHT_THEME}>
    {/* Pinned static snapshot */}
    <StaticFrameProvider frame={120} fps={30}>
      <BarChart data={[{label: 'A', value: 40}, {label: 'B', value: 85}]} />
    </StaticFrameProvider>

    {/* Live sub-timeline: 0.5x slow-motion, shifted by 12 frames, looping every 45 frames */}
    <StaticFrameProvider offsetFrames={12} playbackRate={0.5} loopFrames={45}>
      <BarChart data={[{label: 'A', value: 40}, {label: 'B', value: 85}]} />
    </StaticFrameProvider>
  </VideoThemeProvider>
);`,
    props: [
      {name: 'frame', type: 'number', defaultValue: 'undefined', description: 'Explicit frame to pin animations to (overrides Remotion timeline and parent sub-timeline transforms when set).'},
      {name: 'offsetFrames', type: 'number', defaultValue: '0', description: 'Sub-timeline frame shift subtracted from the base frame (equivalent to a lightweight <Sequence from={offsetFrames}>).'},
      {name: 'playbackRate', type: 'number', defaultValue: '1', description: 'Sub-timeline speed multiplier (e.g. 0.5 for slow-motion, 2 for 2x fast-forward).'},
      {name: 'loopFrames', type: 'number', defaultValue: 'undefined', description: 'When > 0, wraps transformed local frame cyclically within [0, loopFrames).'},
      {name: 'defaultFrame', type: 'number', defaultValue: '120', description: 'Settled fallback frame when rendered outside Remotion without explicit frame.'},
      {name: 'fps / width / height / durationInFrames', type: 'number', defaultValue: '30 / 1920 / 1080 / 180', description: 'Fallback video config outside Remotion.'},
    ],
  },
  {
    id: 'core-render-capabilities-provider',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'RenderCapabilitiesProvider',
    filePath: 'src/libs/core/runtime/RenderCapabilitiesContext.tsx',
    summary: 'Global execution capabilities provider coordinating quality tier, reducedMotion accessibility, staticBehavior, and runtime environment across nested subtrees.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: RenderCapabilitiesProviderDemo,
    usageCode: `import {
  pickReadableTextColor,
  RenderCapabilitiesProvider,
  StageLayout,
  TiltCard3D,
  useSafeTime,
} from '@lib/core';

export const Example = () => {
  const {seconds} = useSafeTime();
  return (
    <RenderCapabilitiesProvider quality="balanced" reducedMotion={false}>
      <StageLayout padding={80}>
        <TiltCard3D durationSec={0.8} periodSec={4}>
          <div style={{color: pickReadableTextColor('#0f172a')}}>
            Synced time: {seconds.toFixed(2)}s
          </div>
        </TiltCard3D>
      </StageLayout>
    </RenderCapabilitiesProvider>
  );
};`,
    props: [
      {name: 'quality', type: "'fast' | 'balanced' | 'high'", defaultValue: "'balanced'", description: 'Default rasterization tier inherited by effects (ParticleField, FilmGrainOverlay, MotionBlurTrail, SpotlightMask, TiltCard3D) unless overridden per component.'},
      {name: 'reducedMotion', type: 'boolean', defaultValue: 'false', description: 'Eliminates oscillations, motion blur ghosts, kinetic tilts, and slow entrance transitions, settling content cleanly.'},
      {name: 'staticBehavior', type: "'final' | 'rest' | 'disabled'", defaultValue: "'final'", description: 'Default fallback behavior outside Remotion when no explicit StaticFrameProvider frame is provided.'},
      {name: 'environment', type: "'remotion' | 'player' | 'static'", defaultValue: 'auto-detected', description: 'Explicit runtime tag or auto-detected via useSafeVideoConfig().isStatic.'},
    ],
  },
  {
    id: 'core-use-motion-progress',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'useMotionProgress',
    filePath: 'src/libs/core/timeline/useMotionProgress.ts',
    summary: 'Unified M1 motion kernel hook with dual-unit timing (*Frames/*Sec), cubic-bezier presets, perceptual springs (springPreset/bounce), Manim RATE_FUNCTIONS, dual-phase exit, and analytical velocity.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: UseMotionProgressDemo,
    usageCode: `import {StageLayout, useMotionProgress} from '@lib/core';

export const Example = () => {
  const {progress, velocity, phase} = useMotionProgress({
    delaySec: 0.2,
    springPreset: 'bouncy',
    totalSec: 3.0,
    exit: 'auto',
  });
  return (
    <StageLayout>
      <div style={{opacity: Math.min(1, progress), transform: \`scale(\${0.85 + 0.15 * progress})\`}}>
        Phase: {phase} · v={velocity.toFixed(2)}
      </div>
    </StageLayout>
  );
};`,
    props: [
      {name: 'delayFrames / delaySec', type: 'number', defaultValue: '0', description: 'Relative 0-based frame delay or FPS-independent delay in seconds.'},
      {name: 'durationFrames / durationSec', type: 'number', defaultValue: '24 frames', description: 'Transition duration in frames or seconds (or spring settling duration when using springPreset/bounce).'},
      {name: 'easing', type: 'EasingPreset | ((t: number) => number)', defaultValue: "'easeOutCubic'", description: 'Supports editorialOut, emphasizedDecelerate, emphasizedAccelerate, easeOutBack, anticipate, custom fn, or spring.'},
      {name: 'springPreset / bounce', type: "SpringPresetName | number", defaultValue: 'undefined', description: 'Perceptual SwiftUI/M3 spring preset (spatial, effects, snappy, gentle, bouncy, editorial) or bounce [-0.95..0.95].'},
      {name: 'rateFunction', type: 'RateFunctionName | ((t: number) => number)', defaultValue: 'undefined', description: 'Non-monotonic Manim-inspired rate function (thereAndBack, wiggle, runningStart, doubleSmooth, lingering).'},
      {name: 'outFrames / totalFrames / exit', type: "number | 'auto'", defaultValue: 'none', description: 'Enables dual-phase exit envelope and populates inProgress, outProgress, velocity, and phase.'},
    ],
  },
  {
    id: 'core-scale-pop',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'ScalePop',
    filePath: 'src/libs/core/motion/transitions/ScalePop.tsx',
    summary: 'GPU-composited scale & opacity pop with perceptual springPreset/bounce, area-preserving velocity squashStretch, and dual-phase exit.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: ScalePopDemo,
    usageCode: `import {ScalePop, StageLayout} from '@lib/core';

export const Example = () => (
  <StageLayout>
    <ScalePop fromScale={0.72} springPreset="bouncy" squashStretch={0.14} totalFrames={90} exit="auto">
      <div style={{padding: 32, borderRadius: 16}}>Spring Pop + Squash & Stretch</div>
    </ScalePop>
  </StageLayout>
);`,
    props: [
      {name: 'fromScale / toScale', type: 'number', defaultValue: '0.84 / 1', description: 'Initial and settled CSS scale multiplier.'},
      {name: 'springPreset / bounce', type: 'SpringPresetName / number', defaultValue: 'undefined', description: 'Perceptual spring preset or bounce [-0.95, 0.95] (0 = critically damped).'},
      {name: 'squashStretch', type: 'number', defaultValue: '0', description: 'Area-preserving deformation intensity (0..0.25) driven by analytical velocity dp/dt.'},
      {name: 'easing', type: 'EasingPreset', defaultValue: "'spring'", description: 'Spring or cubic/bezier easing preset.'},
      {name: 'outFrames / totalFrames / exit', type: "number | 'auto'", defaultValue: 'none', description: 'Optional exit scale-down envelope.'},
    ],
  },
  {
    id: 'core-stagger-group',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'StaggerGroup',
    filePath: 'src/libs/core/motion/orchestration/StaggerGroup.tsx',
    summary: 'Rhythmic 1D/2D cascade orchestrator supporting bounded totalStagger* + Manim lagRatio, easeOut/easeIn distributions, 2D grid-radial waves, and 5 effects.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: StaggerGroupDemo,
    usageCode: `import {StageLayout, StaggerGroup} from '@lib/core';

export const Example = () => (
  <StageLayout padding={80}>
    <StaggerGroup
      layout="grid"
      columns={3}
      effect="scale-pop"
      order="grid-radial"
      distribution="easeOut"
      totalStaggerFrames={45}
      lagRatio={0.25}
      springPreset="snappy"
    >
      <div>Item A</div>
      <div>Item B</div>
      <div>Item C</div>
    </StaggerGroup>
  </StageLayout>
);`,
    props: [
      {name: 'staggerFrames / totalStaggerFrames', type: 'number', defaultValue: '8 / undefined', description: 'Fixed per-item delay or bounded Manim LaggedStart total duration window.'},
      {name: 'lagRatio / distribution', type: "number / 'linear' | 'easeOut' | 'easeIn'", defaultValue: "0.25 / 'linear'", description: 'Controls overlap inside totalStaggerFrames and non-linear delay spacing.'},
      {name: 'effect', type: "'fade-slide' | 'scale-pop' | 'fade' | 'clip-ltr' | 'blur-fade'", defaultValue: "'fade-slide'", description: 'Entrance primitive applied to each child.'},
      {name: 'order', type: "'forward' | 'reverse' | 'center-out' | 'edges-in' | 'grid-radial' | 'seeded-random'", defaultValue: "'forward'", description: '1D, 2D Euclidean wave, or deterministic seeded-random cascade order.'},
      {name: 'gridOrigin', type: "[number, number] | 'center' | 'top-left'", defaultValue: "'center'", description: 'Wave epicenter cell when order="grid-radial".'},
    ],
  },
  {
    id: 'core-masked-rise',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'MaskedRise',
    filePath: 'src/libs/core/motion/transitions/MaskedRise.tsx',
    summary: 'Editorial mask-window text/block reveal with Vietnamese diacritic-safe overflowPadding, micro tiltDeg, 4 directions, and dual-phase exit.',
    durationInFrames: 105,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: MaskedRiseDemo,
    usageCode: `import {MaskedRise, StageLayout} from '@lib/core';

export const Example = () => (
  <StageLayout padding={88}>
    <MaskedRise direction="up" tiltDeg={2.0} overflowPadding="0.18em" durationFrames={26} totalFrames={105} exit="auto">
      <h1 style={{fontSize: 64}}>Đạo hàm & Tích phân xác định</h1>
    </MaskedRise>
  </StageLayout>
);`,
    props: [
      {name: 'direction', type: "'up' | 'down' | 'left' | 'right'", defaultValue: "'up'", description: 'Direction the element enters from behind the overflow mask.'},
      {name: 'distancePct', type: 'number', defaultValue: '108', description: 'Starting translation percentage outside the mask clip.'},
      {name: 'tiltDeg', type: 'number', defaultValue: '0', description: 'Subtle editorial rotation angle that resolves smoothly to 0°.'},
      {name: 'overflowPadding', type: 'string | number', defaultValue: "'0.16em'", description: 'Compensated padding preventing clipping of Vietnamese diacritics and descenders.'},
      {name: 'easing / exit', type: "EasingPreset / 'auto' | 'none'", defaultValue: "'editorialOut' / 'none'", description: 'Entrance curve and optional automatic 0.7x exit.'},
    ],
  },
  {
    id: 'core-blur-focus-reveal',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'BlurFocusReveal',
    filePath: 'src/libs/core/motion/transitions/BlurFocusReveal.tsx',
    summary: 'Optical depth-of-field reveal interpolating blur, scale, vertical offset, and opacity with automatic degradation under quality="fast" or reducedMotion.',
    durationInFrames: 105,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: BlurFocusRevealDemo,
    usageCode: `import {BlurFocusReveal, Latex, StageLayout} from '@lib/core';

export const Example = () => (
  <StageLayout>
    <BlurFocusReveal fromBlurPx={14} fromScale={0.94} durationFrames={26} totalFrames={105} exit="auto">
      <Latex latex="\\\\int_a^b f'(x)\\\\,dx = f(b) - f(a)" displayMode fontSize={54} />
    </BlurFocusReveal>
  </StageLayout>
);`,
    props: [
      {name: 'fromBlurPx', type: 'number', defaultValue: '12', description: 'Initial Gaussian blur radius in pixels (disabled under quality="fast").'},
      {name: 'fromScale', type: 'number', defaultValue: '0.96', description: 'Initial optical scale (<1 grows into focus; >1 settles down into focus).'},
      {name: 'fromY', type: 'number', defaultValue: '8', description: 'Initial vertical offset in pixels.'},
      {name: 'quality', type: "'fast' | 'balanced' | 'high'", defaultValue: 'from context', description: 'Overrides RenderCapabilities quality tier.'},
    ],
  },
  {
    id: 'core-arc-motion',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'ArcMotion',
    filePath: 'src/libs/core/motion/transitions/ArcMotion.tsx',
    summary: 'Arc-length parameterized quadratic Bezier trajectory following Disney Arcs with tangent autoOrient and optional ghost guide path.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: ArcMotionDemo,
    usageCode: `import {ArcMotion, StageLayout} from '@lib/core';

export const Example = () => (
  <StageLayout>
    <div style={{position: 'relative', width: 1200, height: 600}}>
      <ArcMotion from={{x: 150, y: 460}} to={{x: 1050, y: 180}} curvature={0.32} autoOrient showGhostPath>
        <div>→</div>
      </ArcMotion>
    </div>
  </StageLayout>
);`,
    props: [
      {name: 'from / to', type: 'Point2D ({x, y})', defaultValue: 'required', description: 'Start and target pixel coordinates inside the positioned parent.'},
      {name: 'curvature / controlPoint', type: 'number / Point2D', defaultValue: '0.28 / undefined', description: 'Perpendicular sagitta curvature (-1..1) or explicit Bezier control point.'},
      {name: 'autoOrient / orientOffsetDeg', type: 'boolean / number', defaultValue: 'false / 0', description: 'Automatically rotates the child along the instantaneous arc tangent.'},
      {name: 'showGhostPath', type: 'boolean', defaultValue: 'false', description: 'Renders a dashed SVG trajectory path behind the moving element.'},
    ],
  },
  {
    id: 'core-flip-card-3d',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'FlipCard3D',
    filePath: 'src/libs/core/motion/transitions/FlipCard3D.tsx',
    summary: '3D perspective card supporting single-face unfold reveals and two-face 180-degree front/back flips with edge shading and reducedMotion cross-fade.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: FlipCard3DDemo,
    usageCode: `import {FlipCard3D, StageLayout} from '@lib/core';

export const Example = () => (
  <StageLayout>
    <FlipCard3D
      delayFrames={28}
      durationFrames={32}
      style={{width: 520, height: 320}}
      front={<div>Question: d/dx(x^3)</div>}
      back={<div>Answer: 3x^2</div>}
    />
  </StageLayout>
);`,
    props: [
      {name: 'front / back', type: 'ReactNode / ReactNode?', defaultValue: 'required / undefined', description: 'Front face and optional back face (enables 180° flip when back is passed).'},
      {name: 'axis / direction', type: "'y' | 'x' / 1 | -1", defaultValue: "'y' / 1", description: '3D rotation axis and sign.'},
      {name: 'fromAngleDeg / perspectivePx', type: 'number / number', defaultValue: '-78 / 1200', description: 'Starting fold angle in single-face unfold mode and CSS perspective depth.'},
      {name: 'dynamicShading', type: 'boolean', defaultValue: 'true', description: 'Subtle brightness dip near 90° edge-on rotation for depth.'},
    ],
  },
  {
    id: 'core-emphasis-impulse',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'EmphasisImpulse',
    filePath: 'src/libs/core/motion/EmphasisImpulse.tsx',
    summary: '7 seek-safe Manim-inspired in-place micro-impulses (pop, shake-x, nod-y, wiggle, jello-squash, heartbeat, float-ambient) with repeat support.',
    durationInFrames: 110,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: EmphasisImpulseDemo,
    usageCode: `import {EmphasisImpulse, StageLayout} from '@lib/core';

export const Example = () => (
  <StageLayout>
    <EmphasisImpulse type="wiggle" atFrame={15} durationFrames={24} repeatEveryFrames={75} intensity={1.1}>
      <div style={{padding: 24}}>Check Boundary Condition!</div>
    </EmphasisImpulse>
  </StageLayout>
);`,
    props: [
      {name: 'type', type: "'pop' | 'shake-x' | 'nod-y' | 'wiggle' | 'jello-squash' | 'heartbeat' | 'float-ambient'", defaultValue: "'pop'", description: 'Closed-form emphasis profile.'},
      {name: 'atFrame / atSec', type: 'number', defaultValue: '0', description: 'Trigger timestamp for the impulse.'},
      {name: 'durationFrames / repeatEveryFrames', type: 'number', defaultValue: '24 / 0', description: 'Impulse duration and optional periodic cycle interval.'},
      {name: 'intensity', type: 'number', defaultValue: '1', description: 'Normalized amplitude factor in [0, 2].'},
    ],
  },
  {
    id: 'core-svg-motion-group',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'SvgMotionGroup',
    filePath: 'src/libs/core/motion/svg/SvgMotionGroup.tsx',
    summary: 'Pure SVG <g> motion primitive computing matrix-ordered user-space origin transforms without CSS transform-origin browser discrepancies.',
    durationInFrames: 100,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: SvgMotionGroupDemo,
    usageCode: `import {StageLayout, SvgMotionGroup} from '@lib/core';

export const Example = () => (
  <StageLayout>
    <svg viewBox="0 0 800 450" style={{width: '100%', height: 'auto'}}>
      <SvgMotionGroup origin={[400, 225]} fromScale={0.5} fromRotateDeg={-35} springPreset="bouncy">
        <circle cx={400} cy={225} r={80} fill="none" stroke="#38bdf8" strokeWidth={4} />
      </SvgMotionGroup>
    </svg>
  </StageLayout>
);`,
    props: [
      {name: 'origin', type: '[number, number]', defaultValue: '[0, 0]', description: 'User-space SVG anchor [ox, oy] for scale & rotation.'},
      {name: 'fromX / fromY / fromScale / fromRotateDeg', type: 'number', defaultValue: '0 / 0 / 1 / 0', description: 'Initial SVG coordinate offsets, scale, and angle.'},
      {name: 'squashStretch', type: 'number', defaultValue: '0', description: 'Area-preserving velocity deformation in [0, 0.25].'},
      {name: 'springPreset / outFrames / exit', type: "SpringPresetName / number / 'auto' | 'none'", defaultValue: "'none'", description: 'Perceptual springs and dual-phase SVG exit.'},
    ],
  },
  {
    id: 'core-stroke-draw',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'StrokeDraw',
    filePath: 'src/libs/core/motion/svg/StrokeDraw.tsx',
    summary: 'SSR-safe SVG2 pathLength=1 stroke reveal supporting forward, reverse, center-out drawing, DrawBorderThenFill fillFadeRatio, and round-cap dot suppression.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: StrokeDrawDemo,
    usageCode: `import {StageLayout, StrokeDraw} from '@lib/core';

export const Example = () => (
  <StageLayout>
    <svg viewBox="0 0 800 450" style={{width: '100%', height: 'auto'}}>
      <StrokeDraw direction="center-out" durationFrames={36} fillFadeRatio={0.3} targetFillOpacity={0.25}>
        <polygon points="400,90 540,330 260,330" fill="#38bdf8" stroke="#38bdf8" strokeWidth={5} />
      </StrokeDraw>
    </svg>
  </StageLayout>
);`,
    props: [
      {name: 'direction', type: "'forward' | 'reverse' | 'center-out'", defaultValue: "'forward'", description: 'Path stroke progression direction.'},
      {name: 'fillFadeRatio', type: 'number', defaultValue: '0', description: 'Tail fraction [0, 0.85] reserved for fading in fill after stroke finishes (Manim DrawBorderThenFill).'},
      {name: 'targetFillOpacity / targetStrokeOpacity', type: 'number', defaultValue: '1 / 1', description: 'Settled fill and stroke opacities.'},
      {name: 'children', type: 'ReactElement | ((props: StrokeDrawRenderProps) => ReactNode)', defaultValue: 'required', description: 'Direct SVG shape element or render-prop callback.'},
    ],
  },
  {
    id: 'core-kinetic-text',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'KineticText',
    filePath: 'src/libs/core/typography/KineticText.tsx',
    summary: 'Vietnamese grapheme-safe (NFC + Intl.Segmenter) kinetic typography with 5 presets (mask-up, blur-fade, spring-pop, wave-rise, typewriter), bounded totalReveal*, and WCAG aria-label.',
    durationInFrames: 110,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: KineticTextDemo,
    usageCode: `import {KineticText, StageLayout} from '@lib/core';

export const Example = () => (
  <StageLayout padding={80}>
    <KineticText
      text="Đạo hàm & Tích phân xác định"
      splitBy="grapheme"
      preset="mask-up"
      totalRevealFrames={28}
      style={{fontSize: 56, fontWeight: 700}}
    />
  </StageLayout>
);`,
    props: [
      {name: 'text', type: 'string', defaultValue: 'required', description: 'Input string automatically NFC-normalized to preserve Vietnamese diacritics.'},
      {name: 'splitBy', type: "'word' | 'grapheme' | 'line'", defaultValue: "'word'", description: 'Tokenization granularity using Intl.Segmenter.'},
      {name: 'preset', type: "'mask-up' | 'blur-fade' | 'spring-pop' | 'wave-rise' | 'typewriter'", defaultValue: "'mask-up'", description: 'Per-token reveal choreography preset.'},
      {name: 'totalRevealFrames / totalRevealSec', type: 'number', defaultValue: 'undefined', description: 'Bounded reveal window using Manim lagRatio to prevent timeline overflow.'},
      {name: 'order / overflowPadding', type: "'forward' | 'reverse' | 'center-out' / string", defaultValue: "'forward' / '0.16em'", description: 'Cascade order and diacritic-safe clip window padding.'},
    ],
  },
  {
    id: 'core-animated-number',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'AnimatedNumber',
    filePath: 'src/libs/core/typography/AnimatedNumber.tsx',
    summary: 'Tabular-nums numeric counter with NaN guards, mechanical vertical digit odometer drums, locale formatting, and direct KaTeX <Latex /> output via formatLatex.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: AnimatedNumberDemo,
    usageCode: `import {AnimatedNumber, StageLayout} from '@lib/core';

export const Example = () => (
  <StageLayout>
    <AnimatedNumber from={0} to={2847} mode="odometer" durationFrames={42} style={{fontSize: 72, fontWeight: 700}} />
    <AnimatedNumber from={0} to={2.667} formatLatex={(v) => \`S \\\\approx \${v.toFixed(3)}\`} />
  </StageLayout>
);`,
    props: [
      {name: 'from / to', type: 'number / number', defaultValue: '0 / required', description: 'Starting and target finite numbers.'},
      {name: 'mode', type: "'interpolate' | 'odometer'", defaultValue: "'interpolate'", description: 'Smooth numeric interpolation or rolling vertical digit drums (auto-degrades under reducedMotion).'},
      {name: 'decimals / locale', type: 'number / string', defaultValue: '0 / undefined', description: 'Decimal precision and Intl.NumberFormat locale.'},
      {name: 'formatValue / formatLatex', type: '(val: number) => string', defaultValue: 'undefined', description: 'Custom plain formatter or KaTeX math expression formatter.'},
    ],
  },
  {
    id: 'core-morph-container',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'MorphContainer',
    filePath: 'src/libs/core/motion/orchestration/MorphContainer.tsx',
    summary: 'Deterministic Keynote Magic Move / FLIP geometric container interpolating position, size, radius, rotation, opacity, and RGB colors across keyframed states.',
    durationInFrames: 135,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: MorphContainerDemo,
    usageCode: `import {MorphContainer, StageLayout} from '@lib/core';

export const Example = () => (
  <StageLayout>
    <div style={{position: 'relative', width: 1200, height: 600}}>
      <MorphContainer
        transitionFrames={26}
        states={[
          {atFrame: 0, x: 60, y: 60, width: 280, height: 96, borderRadius: 16},
          {atFrame: 40, x: 260, y: 140, width: 680, height: 320, borderRadius: 28},
        ]}
      >
        {(curr) => <div style={{padding: 24}}>Width: {Math.round(curr.width)}px</div>}
      </MorphContainer>
    </div>
  </StageLayout>
);`,
    props: [
      {name: 'states', type: 'MorphGeometryState[]', defaultValue: 'required', description: 'Array of keyframed geometry/color states {atFrame, x, y, width, height, borderRadius, backgroundColor, borderColor}.'},
      {name: 'transitionFrames / transitionSec', type: 'number', defaultValue: 'undefined', description: 'Optional transition duration inside each state segment, holding smoothly afterwards.'},
      {name: 'springPreset / bounce / easing', type: 'SpringPresetName / number / EasingPreset', defaultValue: "'editorialOut'", description: 'Perceptual spring or cubic-bezier curve between states.'},
      {name: 'children', type: 'ReactNode | ((curr: MorphContainerCurrentState) => ReactNode)', defaultValue: 'required', description: 'Static children or adaptive render-prop.'},
    ],
  },
  {
    id: 'core-motion-choreography',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'MotionChoreography',
    filePath: 'src/libs/core/motion/orchestration/MotionChoreography.tsx',
    summary: 'Declarative overlapping beat orchestrator powered by StaticFrameProvider sub-timelines—zero manual delay math, identical frame timing in Remotion & Static React, responsive 16:9 / 9:16.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    demoComponent: MotionChoreographyDemo,
    usageCode: `import {BlurFocusReveal, KineticText, MotionBeat, MotionChoreography, StageLayout} from '@lib/core';

export const Example = () => (
  <StageLayout padding={72}>
    <MotionChoreography defaultOverlapRatio={0.3} gap={24}>
      <MotionBeat durationSec={0.8}>
        <KineticText text="Định lý Cơ bản của Giải tích" preset="mask-up" />
      </MotionBeat>
      <MotionBeat durationSec={0.9}>
        <BlurFocusReveal>
          <div>f(b) - f(a)</div>
        </BlurFocusReveal>
      </MotionBeat>
    </MotionChoreography>
  </StageLayout>
);`,
    props: [
      {name: 'defaultOverlapRatio', type: 'number', defaultValue: '0', description: 'Default fraction [0, 0.95] of each MotionBeat overlapped by the following beat.'},
      {name: 'delayFrames / defaultGapFrames', type: 'number', defaultValue: '0 / 0', description: 'Initial offset and default gap between beats (also accepts *Sec variants).'},
      {name: 'layout / gap', type: "'column' | 'row' | 'stack' | 'contents' / number", defaultValue: "'column' / 20", description: 'Beat container layout arrangement.'},
      {name: 'beforeStart', type: "'hidden' | 'unmount' | 'visible'", defaultValue: "'hidden'", description: 'Visibility strategy before a beat reaches its computed startFrame.'},
    ],
  },
  {
    id: 'core-spotlight-mask',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'SpotlightMask',
    filePath: 'src/libs/core/effects/attention/SpotlightMask.tsx',
    summary: 'Keyframed SVG spotlight overlay supporting simultaneous multi-target groups, zero-blur radial gradients, editorial easing, and optional target labels.',
    durationInFrames: 135,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: SpotlightMaskDemo,
    usageCode: `import {SpotlightMask, StageLayout} from '@lib/core';

export const Example = () => (
  <StageLayout>
    <div>Slide Content</div>
    <SpotlightMask
      featherPx={14}
      blurMode="auto"
      transitionFrames={20}
      targets={[
        {atSec: 0, group: 'a', x: 480, y: 540, width: 420, height: 320, label: {text: 'Step A'}},
        {atSec: 1.5, group: 'compare', x: 480, y: 540, width: 420, height: 320},
        {atSec: 1.5, group: 'compare', x: 1440, y: 540, width: 420, height: 320},
      ]}
    />
  </StageLayout>
);`,
    props: [
      {name: 'targets', type: 'SpotlightTarget[]', defaultValue: 'required', description: 'Targets {atFrame/atSec, group, x, y, width, height, shape, label}; targets sharing a group illuminate simultaneously.'},
      {name: 'blurMode', type: "'auto' | 'gradient' | 'filter'", defaultValue: "'auto'", description: "Selects zero-blur radial gradients for circles or quality-capped Gaussian blur."},
      {name: 'transitionEasing / rateFunction', type: 'EasingPreset / RateFunctionName', defaultValue: "'editorialOut'", description: 'Motion curve used when gliding and morphing between spotlight steps.'},
      {name: 'featherPx / showRing', type: 'number / boolean', defaultValue: '12 / true', description: 'Soft cutout edge radius and themed spotlight border ring.'},
    ],
  },
  {
    id: 'core-highlighter-sweep',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'HighlighterSweep',
    filePath: 'src/libs/core/effects/attention/HighlighterSweep.tsx',
    summary: 'Deterministic highlighter marker, hand-drawn underlines, algebraic cross cancellation, strikethrough, box, and wave strokes with dual-phase exit.',
    durationInFrames: 110,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: HighlighterSweepDemo,
    usageCode: `import {HighlighterSweep, Latex, StageLayout} from '@lib/core';

export const Example = () => (
  <StageLayout>
    <HighlighterSweep variant="cross" delayFrames={12} durationFrames={22} exit="auto" totalFrames={90}>
      <Latex latex="2x" fontSize={48} />
    </HighlighterSweep>
  </StageLayout>
);`,
    props: [
      {name: 'variant', type: "'marker' | 'underline' | 'double-underline' | 'circle' | 'bracket' | 'strikethrough' | 'cross' | 'box' | 'underline-wave'", defaultValue: "'underline'", description: 'Callout stroke, box, marker, or algebraic cancellation style.'},
      {name: 'organicRoughness', type: 'number', defaultValue: '0.35', description: 'Deterministic Bézier jitter simulating hand-drawn strokes.'},
      {name: 'easing / exit / totalFrames', type: 'EasingPreset / auto|none / number', defaultValue: "'editorialOut'", description: 'Custom draw curve and symmetric or accelerated exit retraction.'},
      {name: 'delayFrames / durationFrames', type: 'number', defaultValue: '0 / 20', description: 'Sweep start delay and draw duration (also accepts *Sec variants).'},
    ],
  },
  {
    id: 'core-pulse-wave',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'PulseWave',
    filePath: 'src/libs/core/effects/attention/PulseWave.tsx',
    summary: 'Concentric attention pulse rings supporting circle, rect/pill border ripple, and crosshair radar lock for DOM and SVG (<SvgPulseWave>).',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: PulseWaveDemo,
    usageCode: `import {PulseWave, StageLayout} from '@lib/core';

export const Example = () => (
  <StageLayout>
    <PulseWave shape="rect" boxWidth={220} boxHeight={80} maxRadius={56} mode="loop">
      <div>Target Card</div>
    </PulseWave>
  </StageLayout>
);`,
    props: [
      {name: 'shape', type: "'circle' | 'rect' | 'pill' | 'crosshair'", defaultValue: "'circle'", description: 'Wave ring shape (rounded rectangle ripples or crosshair target lock).'},
      {name: 'rings / minRadius / maxRadius', type: 'number', defaultValue: '3 / 8 / 64', description: 'Ring count (1–5) and expansion radii in pixels.'},
      {name: 'mode / easing', type: "'loop' | 'impulse' / EasingPreset", defaultValue: "'loop' / 'easeOutCubic'", description: 'Continuous rhythmic beacon or single impulse wave.'},
      {name: 'boxWidth / boxHeight / borderRadius', type: 'number', defaultValue: 'minRadius*2 / 14', description: 'Base card dimensions when shape is rect or pill.'},
    ],
  },
  {
    id: 'core-leader-callout',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'LeaderCallout',
    filePath: 'src/libs/core/effects/attention/LeaderCallout.tsx',
    summary: 'Editorial scientific leader-line callouts (<LeaderCallout>, <SvgLeaderCallout>, <LeaderCalloutGroup>) with 45°/orthogonal elbow routing, optical halo, LaTeX support, and deterministic vertical de-overlap.',
    durationInFrames: 110,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: LeaderCalloutDemo,
    usageCode: `import {LeaderCalloutGroup, StageLayout} from '@lib/core';

export const Example = () => (
  <StageLayout>
    <LeaderCalloutGroup
      minGapPx={72}
      items={[
        {id: 'a', anchorX: 640, anchorY: 320, title: 'Cực đại', latex: "f'(x_0) = 0", routing: 'elbow-45'},
        {id: 'b', anchorX: 820, anchorY: 350, title: 'Điểm uốn', latex: "f''(x_1) = 0", routing: 'orthogonal'},
      ]}
    />
  </StageLayout>
);`,
    props: [
      {name: 'anchorX / anchorY / placement', type: 'number / CalloutPlacement', defaultValue: "required / 'auto'", description: 'Target anchor coordinate and automatic quadrant placement.'},
      {name: 'routing / marker / halo', type: "'elbow-45' | 'orthogonal' | 'straight' / CalloutAnchorMarker / boolean", defaultValue: "'elbow-45' / 'dot' / true", description: 'Leader line routing geometry, anchor endpoint style, and background stroke halo.'},
      {name: 'latex / title / subtitle / badgeVariant', type: "string / 'glass' | 'solid' | 'minimal'", defaultValue: "'glass'", description: 'LaTeX formula or text badge rendered synchronously after line draw.'},
      {name: 'LeaderCalloutGroup (minGapPx)', type: 'number', defaultValue: '64', description: 'Deterministic 1D vertical label spacing relaxation preventing overlapping badges.'},
    ],
  },
  {
    id: 'core-equation-sweep',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'EquationSweep',
    filePath: 'src/libs/core/typography/EquationSweep.tsx',
    summary: 'Directional laser-beam reveal and focus-sweeping highlighter for KaTeX equations preserving trust: false.',
    durationInFrames: 105,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: EquationSweepDemo,
    usageCode: `import {EquationSweep, StageLayout} from '@lib/core';

export const Example = () => (
  <StageLayout>
    <EquationSweep
      latex="\\int_0^2 x^2 \\, dx = \\frac{8}{3}"
      displayMode
      fontSize={52}
      mode="reveal"
      durationSec={1.2}
    />
  </StageLayout>
);`,
    props: [
      {name: 'latex / displayMode / fontSize', type: 'string / boolean / number', defaultValue: 'optional / false', description: 'LaTeX expression rendered cleanly via <Latex> (or custom children).'},
      {name: 'mode / direction', type: "'reveal' | 'sweep-highlight' | 'dual-wave' / 'ltr' | 'rtl'", defaultValue: "'reveal' / 'ltr'", description: 'Clipped beam reveal or dim-to-lit term spotlighting sweep.'},
      {name: 'beamWidthPx / beamColor / dimBaseOpacity', type: 'number / string / number', defaultValue: '44 / accent / 0.28', description: 'Scan beam width, tint, and unread opacity for sweep-highlight.'},
      {name: 'delayFrames / durationFrames / exit', type: 'MotionTimingProps', defaultValue: '0 / 28 / auto|none', description: 'Timing in frames or *Sec variants with dual-phase exit.'},
    ],
  },
  {
    id: 'core-aurora-mesh-backdrop',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'AuroraMeshBackdrop',
    filePath: 'src/libs/core/effects/backdrops/AuroraMeshBackdrop.tsx',
    summary: 'GPU translate3d-only Lissajous radial-gradient aurora backdrop with orbs, tilted ribbons, studio spotlight-wash variants, and central quietCenter protection.',
    durationInFrames: 180,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: AuroraMeshBackdropDemo,
    usageCode: `import {AuroraMeshBackdrop, Latex, StageLayout} from '@lib/core';

export const Example = () => (
  <StageLayout>
    <AuroraMeshBackdrop
      variant="ribbons"
      angleDeg={-22}
      quietCenter={0.6}
      periodFrames={240}
      intensity={0.9}
    />
    <div style={{position: 'relative', zIndex: 1}}>
      <Latex latex="e^{i\\pi} + 1 = 0" fontSize={56} />
    </div>
  </StageLayout>
);`,
    props: [
      {name: 'variant', type: "'orbs' | 'ribbons' | 'spotlight-wash'", defaultValue: "'orbs'", description: 'Visual topology (isotropic orbs, tilted ribbon bands, or overhead spotlight wash).'},
      {name: 'quietCenter', type: 'number', defaultValue: '0', description: 'Attenuates central focal area (0..0.9) so foreground titles remain crisp.'},
      {name: 'angleDeg', type: 'number', defaultValue: '-24', description: 'Tilt angle in degrees for ribbons variant.'},
      {name: 'palette', type: 'string[]', defaultValue: 'theme.effects.auroraPalette', description: 'Array of orb/ribbon colors (hex or rgb).'},
      {name: 'periodFrames / periodSec', type: 'number', defaultValue: '240', description: 'Full ambient Lissajous cycle length.'},
      {name: 'baseOpacity', type: 'number', defaultValue: 'luminance-calibrated', description: 'Peak gradient opacity scaled by intensity.'},
    ],
  },
  {
    id: 'core-dot-grid-backdrop',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'DotGridBackdrop',
    filePath: 'src/libs/core/effects/backdrops/DotGridBackdrop.tsx',
    summary: 'Technical SVG marker grid supporting GPU <mask> wave engine (ripple/radar/wave-mask in <=12 nodes), 5 marker shapes, edgeFadePct, and quietCenter.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: DotGridBackdropDemo,
    usageCode: `import {DotGridBackdrop, StageLayout} from '@lib/core';

export const Example = () => (
  <StageLayout>
    <DotGridBackdrop
      variant="ripple"
      shape="hex"
      spacing={48}
      edgeFadePct={18}
      quietCenter={0.55}
      periodFrames={90}
    />
  </StageLayout>
);`,
    props: [
      {name: 'variant', type: "'pattern' | 'ripple' | 'radar' | 'wave-mask'", defaultValue: "'pattern'", description: 'Static SVG pattern or animated wave modulation.'},
      {name: 'shape', type: "'dot' | 'cross' | 'plus' | 'diamond' | 'hex'", defaultValue: "'dot'", description: 'Grid marker geometry.'},
      {name: 'renderMode', type: "'auto' | 'mask' | 'nodes'", defaultValue: "'auto'", description: "'mask' uses GPU <pattern>+<mask> (<=12 SVG nodes); 'nodes' scales per-dot radii."},
      {name: 'edgeFadePct', type: 'number', defaultValue: '0', description: 'Soft border fade percentage (0..50) avoiding hard stage edges.'},
      {name: 'quietCenter', type: 'number', defaultValue: '0', description: 'Attenuates grid density inside central title basin (0..0.85).'},
      {name: 'spacing', type: 'number', defaultValue: '64', description: 'Grid cell spacing in composition pixels.'},
    ],
  },
  {
    id: 'core-particle-field',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'ParticleField',
    filePath: 'src/libs/core/effects/backdrops/ParticleField.tsx',
    summary: 'Seek-safe closed-form particle generator with 5 presets (including flow curl streams), 5 shapes, depthStrata, edgeFadePx, avoidCenterPct, and exact seamlessLoop.',
    durationInFrames: 150,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: ParticleFieldDemo,
    usageCode: `import {ParticleField, StageLayout} from '@lib/core';

export const Example = () => (
  <StageLayout>
    <ParticleField
      preset="flow"
      shape="streak"
      count={48}
      depthStrata={3}
      edgeFadePx={72}
      avoidCenterPct={0.6}
      seamlessLoop
    />
  </StageLayout>
);`,
    props: [
      {name: 'preset', type: "'dust' | 'sparks' | 'confetti' | 'electrons' | 'flow'", defaultValue: "'dust'", description: 'Closed-form trajectory model.'},
      {name: 'shape', type: "'circle' | 'rect' | 'streak' | 'star' | 'hexagon'", defaultValue: "'circle' (or 'rect' for confetti)", description: 'Particle vector geometry.'},
      {name: 'depthStrata', type: '1 | 2 | 3', defaultValue: '2', description: 'Depth parallax planes scaling particle speed, size, and opacity.'},
      {name: 'edgeFadePx', type: 'number', defaultValue: '64', description: 'Border fade margin in px eliminating wrap-around pop-in seams.'},
      {name: 'avoidCenterPct', type: 'number', defaultValue: '0', description: 'Attenuates opacity in central focal zone (0..0.9).'},
      {name: 'seamlessLoop', type: 'boolean', defaultValue: 'false', description: 'Locks velocities to integer cycle harmonics across durationInFrames.'},
    ],
  },
  {
    id: 'core-film-grain-overlay',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'FilmGrainOverlay',
    filePath: 'src/libs/core/effects/atmosphere/FilmGrainOverlay.tsx',
    summary: 'Micro-texture SVG feTurbulence overlay with tiled 256x256 <pattern> cache for fast Chromium rasterization and silver-halide / paper-fibers variants.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: FilmGrainOverlayDemo,
    usageCode: `import {AuroraMeshBackdrop, FilmGrainOverlay, StageLayout} from '@lib/core';

export const Example = () => (
  <StageLayout>
    <AuroraMeshBackdrop variant="spotlight-wash" quietCenter={0.45} />
    <FilmGrainOverlay variant="paper-fibers" tiled tileSizePx={256} opacity={0.08} />
  </StageLayout>
);`,
    props: [
      {name: 'variant', type: "'silver-halide' | 'paper-fibers'", defaultValue: "'silver-halide'", description: 'Cinema film grain or woven paper fiber aesthetic (multiply blend on light themes).'},
      {name: 'tiled', type: 'boolean', defaultValue: "true outside 'high'", description: 'Caches turbulence inside a small tiled SVG <pattern> for ~30x faster raster.'},
      {name: 'tileSizePx', type: 'number', defaultValue: '256', description: 'Square pattern tile size in px when tiled=true (64..512).'},
      {name: 'blendMode', type: "CSSProperties['mixBlendMode']", defaultValue: 'auto by variant/theme', description: 'Optional CSS mix-blend-mode override.'},
      {name: 'opacity', type: 'number', defaultValue: 'theme.effects.grainOpacity', description: 'Grain layer opacity.'},
      {name: 'animated', type: 'boolean', defaultValue: 'false', description: 'Steps turbulence seed every holdFrames when enabled.'},
    ],
  },
  {
    id: 'core-blueprint-grid-backdrop',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'BlueprintGridBackdrop',
    filePath: 'src/libs/core/effects/backdrops/BlueprintGridBackdrop.tsx',
    summary: 'StageContext-responsive technical drafting blueprint backdrop supporting graph-paper (nested patterns < 15 SVG nodes), polar radar sweep, and horizon-3d perspective floor.',
    durationInFrames: 180,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: BlueprintGridBackdropDemo,
    usageCode: `import {BlueprintGridBackdrop, StageLayout} from '@lib/core';

export const Example = () => (
  <StageLayout>
    <BlueprintGridBackdrop
      variant="graph-paper"
      majorStepPx={120}
      subdivisions={5}
      showCrosshairs
      radialFade={0.65}
    />
  </StageLayout>
);`,
    props: [
      {name: 'variant', type: "'graph-paper' | 'polar' | 'horizon-3d'", defaultValue: "'graph-paper'", description: 'Technical grid, circular polar radar, or vanishing-point 3D floor grid.'},
      {name: 'majorStepPx', type: 'number', defaultValue: '120', description: 'Major grid spacing scaled automatically across 16:9, 9:16, and 4K stages.'},
      {name: 'subdivisions', type: 'number', defaultValue: '5', description: 'Minor subdivisions per major cell in graph-paper mode.'},
      {name: 'radialDivisions', type: 'number', defaultValue: '12', description: 'Angular spokes in polar mode or converging lines in horizon-3d.'},
      {name: 'radialFade', type: 'number', defaultValue: '0.65', description: 'Radial mask edge attenuation (0..1).'},
      {name: 'animated', type: 'boolean', defaultValue: 'true', description: 'Slow pan / radar sweep / floor travel (frozen under reducedMotion).'},
    ],
  },
  {
    id: 'core-contour-wave-backdrop',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'ContourWaveBackdrop',
    filePath: 'src/libs/core/effects/backdrops/ContourWaveBackdrop.tsx',
    summary: 'Periodic 2*pi-seamless vector contour waves supporting Marching Squares topographic isolines with stitched paths and layered harmonic silk ribbons with quietCenter protection.',
    durationInFrames: 180,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: ContourWaveBackdropDemo,
    usageCode: `import {ContourWaveBackdrop, StageLayout} from '@lib/core';

export const Example = () => (
  <StageLayout>
    <ContourWaveBackdrop
      variant="topographic"
      levels={7}
      quietCenter={0.5}
      periodFrames={180}
    />
  </StageLayout>
);`,
    props: [
      {name: 'variant', type: "'topographic' | 'silks'", defaultValue: "'topographic'", description: 'Marching Squares topographic isolines or layered harmonic silk ribbons.'},
      {name: 'levels', type: 'number', defaultValue: '7', description: 'Contour level or silk ribbon count (capped by quality tier).'},
      {name: 'frequency', type: 'number', defaultValue: '1', description: 'Spatial frequency multiplier.'},
      {name: 'amplitude', type: 'number', defaultValue: '52 (silks) / 1 (topo)', description: 'Wave amplitude or harmonic field steepness.'},
      {name: 'filledBands', type: 'boolean', defaultValue: 'true', description: 'Adds soft gradient skirts beneath silk curves.'},
      {name: 'quietCenter', type: 'number', defaultValue: '0.45', description: 'Attenuates central focal area (0..0.9) to preserve text contrast.'},
    ],
  },
  {
    id: 'core-constellation-backdrop',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'ConstellationBackdrop',
    filePath: 'src/libs/core/effects/backdrops/ConstellationBackdrop.tsx',
    summary: 'Periodic 2*pi knowledge-network graph and divergence-free RK2 curl flow-streams with area-scaled density, quality caps, quietCenter, and traveling pulse highlights.',
    durationInFrames: 210,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: ConstellationBackdropDemo,
    usageCode: `import {ConstellationBackdrop, StageLayout} from '@lib/core';

export const Example = () => (
  <StageLayout>
    <ConstellationBackdrop
      variant="network"
      count={26}
      connectRadiusPx={210}
      quietCenter={0.45}
      showPulse
    />
  </StageLayout>
);`,
    props: [
      {name: 'variant', type: "'network' | 'flow-streams'", defaultValue: "'network'", description: 'Proximity node-link constellation or divergence-free RK2 curl streamlines.'},
      {name: 'count', type: 'number', defaultValue: '24 / 20', description: 'Node or streamline count (capped by quality tier).'},
      {name: 'connectRadiusPx', type: 'number', defaultValue: '210', description: 'Connection distance threshold in px at 1080p reference.'},
      {name: 'quietCenter', type: 'number', defaultValue: '0.45', description: 'Central attenuation strength (0..0.85) protecting title readability.'},
      {name: 'showPulse', type: 'boolean', defaultValue: 'true', description: 'Deterministic hub pulse rings and traveling dash highlights along streamlines.'},
    ],
  },
  {
    id: 'core-backdrop-stage',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'BackdropStage',
    filePath: 'src/libs/core/effects/backdrops/BackdropStage.tsx',
    summary: 'Single-tag STEM backdrop orchestrator providing 7 curated multi-layer presets with automatic quietCenter scrim, vignette, film grain, and 4-theme contrast balance.',
    durationInFrames: 210,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: BackdropStageDemo,
    usageCode: `import {BackdropStage, Latex, StageLayout} from '@lib/core';

export const Example = () => (
  <StageLayout>
    <BackdropStage preset="topographic-zen" quietCenter="strong">
      <div style={{display: 'grid', placeItems: 'center', height: '100%'}}>
        <Latex latex="\\nabla^2 \\phi = 0" fontSize={64} />
      </div>
    </BackdropStage>
  </StageLayout>
);`,
    props: [
      {name: 'preset', type: "'studio-aurora' | 'engineering-blueprint' | 'academic-notebook' | 'quantum-mesh' | 'topographic-zen' | 'cyber-constellation' | 'horizon-stage'", defaultValue: "'studio-aurora'", description: 'Curated multi-layer STEM backdrop recipe.'},
      {name: 'quietCenter', type: "'none' | 'subtle' | 'strong'", defaultValue: "'subtle'", description: 'Central figure-ground protection scrim & attenuation level.'},
      {name: 'withVignette', type: 'boolean', defaultValue: 'true', description: 'Overlays AtmosphericVignette edge framing.'},
      {name: 'withGrain', type: 'boolean', defaultValue: 'true', description: 'Adds theme-appropriate silver-halide or paper-fibers micro-texture.'},
      {name: 'focusCenter', type: '[number, number]', defaultValue: '[50, 50]', description: 'Focal clear coordinates [x%, y%] for SplitFrame layouts.'},
      {name: 'accentColor', type: 'string', defaultValue: 'theme.colors.accent', description: 'Optional accent tint override across composed layers.'},
    ],
  },
  {
    id: 'core-glass-surface',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'GlassSurface',
    filePath: 'src/libs/core/surfaces/GlassSurface.tsx',
    summary: 'Composable Apple Liquid Glass material container with 5 elevation shadow levels, 45deg specular rim bevel, contrast-safe fast fallback, and optional frost noise + shimmer.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: GlassSurfaceDemo,
    usageCode: `import {GlassSurface, StageLayout} from '@lib/core';

export const Example = () => (
  <StageLayout>
    <GlassSurface elevation="lg" rimLight sheen padding={32} borderRadius={20}>
      <div>Liquid Glass Card</div>
    </GlassSurface>
  </StageLayout>
);`,
    props: [
      {name: 'elevation', type: "'flat' | 'sm' | 'md' | 'lg' | 'floating'", defaultValue: "'md'", description: 'Maps directly to theme.effects.elevationShadows.'},
      {name: 'rimLight', type: 'boolean', defaultValue: 'true', description: 'Renders 45deg top-left highlight and bottom-right shadow bevel.'},
      {name: 'sheen', type: 'boolean', defaultValue: 'false', description: 'Overlays a synchronized ShimmerSheen specular pass.'},
      {name: 'frostNoiseOpacity', type: 'number', defaultValue: '0', description: 'Micro frost texture rendered strictly at quality="high".'},
    ],
  },
  {
    id: 'core-shimmer-sheen',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'ShimmerSheen',
    filePath: 'src/libs/core/surfaces/ShimmerSheen.tsx',
    summary: 'Tier-1 GPU diagonal specular highlight sweep with periodic loop/pauseRatio or single-shot impulse mode and automatic reducedMotion suppression.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: ShimmerSheenDemo,
    usageCode: `import {GlassSurface, ShimmerSheen, StageLayout} from '@lib/core';

export const Example = () => (
  <StageLayout>
    <ShimmerSheen mode="loop" periodSec={2.5} pauseRatio={0.4} borderRadius={20}>
      <GlassSurface elevation="lg" padding={36}>Keynote Highlight</GlassSurface>
    </ShimmerSheen>
  </StageLayout>
);`,
    props: [
      {name: 'mode', type: "'loop' | 'impulse'", defaultValue: "'loop'", description: 'Repeats periodically or plays a single sweep impulse.'},
      {name: 'angleDeg', type: 'number', defaultValue: '115', description: 'Diagonal gradient angle in degrees.'},
      {name: 'periodSec', type: 'number', defaultValue: '3', description: 'Cycle duration in seconds when mode="loop".'},
      {name: 'pauseRatio', type: 'number', defaultValue: '0.45', description: 'Fraction of cycle kept resting between sweeps.'},
    ],
  },
  {
    id: 'core-tilt-card-3d',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'TiltCard3D',
    filePath: 'src/libs/core/surfaces/TiltCard3D.tsx',
    summary: '2.5D perspective container v2 built on GlassSurface with Fresnel-modulated specular sheen, theme elevationShadows, and optional ShimmerSheen.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: TiltCard3DDemo,
    usageCode: `import {StageLayout, TiltCard3D} from '@lib/core';

export const Example = () => (
  <StageLayout>
    <TiltCard3D mode="float" elevation="floating" rimLight shimmer padding={36}>
      <div>2.5D Fresnel Liquid Glass Card</div>
    </TiltCard3D>
  </StageLayout>
);`,
    props: [
      {name: 'mode', type: "'float' | 'entrance'", defaultValue: "'float'", description: 'Continuous gentle breathing tilt or spring entrance settle.'},
      {name: 'elevation', type: "'flat' | 'sm' | 'md' | 'lg' | 'floating'", defaultValue: "'lg'", description: 'Theme elevation shadow level.'},
      {name: 'rimLight', type: 'boolean', defaultValue: 'true', description: 'Applies Fresnel-modulated 45deg Liquid Glass rim bevel.'},
      {name: 'shimmer', type: 'boolean', defaultValue: 'false', description: 'Adds an animated ShimmerSheen sweep across the face.'},
    ],
  },
  {
    id: 'core-depth-parallax-stack',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'DepthParallaxStack',
    filePath: 'src/libs/core/effects/camera/DepthParallaxStack.tsx',
    summary: 'Multi-plane 2.5D Z-depth parallax stack preserving rest scale (preserveSize), optical DoF blur capped by quality tier, and seamless CameraContext coupling.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: DepthParallaxStackDemo,
    usageCode: `import {DepthParallaxStack, ParallaxLayer, StageLayout} from '@lib/core';

export const Example = () => (
  <StageLayout>
    <DepthParallaxStack driftPx={{x: 40, y: 20}} focusZ={0} dofBlurMaxPx={3}>
      <ParallaxLayer z={-400} atmosphericFade={0.25}><div>Background</div></ParallaxLayer>
      <ParallaxLayer z={0}><div>Focal Subject</div></ParallaxLayer>
      <ParallaxLayer z={180}><div>Foreground Badge</div></ParallaxLayer>
    </DepthParallaxStack>
  </StageLayout>
);`,
    props: [
      {name: 'perspectivePx', type: 'number', defaultValue: '1200', description: 'Focal distance used to scale f/(f-z) parallax gain.'},
      {name: 'driftPx', type: '{x: number; y: number}', defaultValue: 'undefined', description: 'Deterministic ambient camera drift amplitude.'},
      {name: 'focusZ', type: 'number', defaultValue: '0', description: 'Sharp focal Z-plane for optional DoF blur.'},
      {name: 'dofBlurMaxPx', type: 'number', defaultValue: '0', description: 'Max DoF blur (capped at 3px in balanced, 0 in fast).'},
    ],
  },
  {
    id: 'core-atmospheric-vignette',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'AtmosphericVignette',
    filePath: 'src/libs/core/effects/atmosphere/AtmosphericVignette.tsx',
    summary: 'Tier-1 GPU radial-gradient framing overlay with asymmetrical focusCenter, optional studio corner glow, and theme-tuned edge tint for Dark, Light, and Academic Paper.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: AtmosphericVignetteDemo,
    usageCode: `import {AtmosphericVignette, StageLayout} from '@lib/core';

export const Example = () => (
  <StageLayout>
    <div>Main Slide Content</div>
    <AtmosphericVignette focusCenter={[35, 50]} innerRadiusPct={40} outerRadiusPct={95} />
  </StageLayout>
);`,
    props: [
      {name: 'focusCenter', type: '[number, number]', defaultValue: '[50, 50]', description: 'Clear visual focus [x%, y%] allowing asymmetrical framing.'},
      {name: 'innerRadiusPct', type: 'number', defaultValue: '42', description: 'Clear interior radius percentage before falloff begins.'},
      {name: 'outerRadiusPct', type: 'number', defaultValue: '98', description: 'Outer radius percentage reaching full vignetteColor.'},
      {name: 'cornerGlowColor', type: 'string', defaultValue: 'undefined', description: 'Optional subtle ambient corner studio glow tint.'},
    ],
  },
  {
    id: 'core-camera-rig',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'CameraRig',
    filePath: 'src/libs/core/effects/camera/CameraRig.tsx',
    summary: 'Deterministic 2D/2.5D virtual camera orchestrating smooth keyframe pan/zoom/rotation, damped directional shakes, automatic DepthParallaxStack coupling, and vestibular-safe reducedMotion cuts.',
    durationInFrames: 165,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: CameraRigDemo,
    usageCode: `import {CameraRig, StageLayout} from '@lib/core';

export const Example = () => (
  <StageLayout padding={0}>
    <CameraRig
      unit="percent"
      keyframes={[
        {atSec: 0, x: 50, y: 50, zoom: 1},
        {atSec: 1.5, x: 75, y: 30, zoom: 2},
      ]}
      shakes={[{atSec: 1.5, durationSec: 0.35, amplitudePx: 8, direction: [1, 0]}]}
    >
      <div>STEM Diagram Content</div>
    </CameraRig>
  </StageLayout>
);`,
    props: [
      {name: 'keyframes', type: 'CameraKeyframe[]', defaultValue: 'required', description: 'Sorted timeline keyframes with atSec/atFrame, x/y, zoom, rotationDeg, tilt.'},
      {name: 'unit', type: "'px' | 'percent'", defaultValue: "'percent'", description: 'Coordinate unit for focus points x and y.'},
      {name: 'shakes', type: 'CameraShakeEvent[]', defaultValue: 'undefined', description: 'Deterministic damped impact vibrations (disabled under reducedMotion).'},
      {name: 'defaultEasing', type: 'NonSpringEasingPreset', defaultValue: "'editorialOut'", description: 'Default interpolation curve between camera keyframes.'},
    ],
  },
  {
    id: 'core-prism-split-reveal',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'PrismSplitReveal',
    filePath: 'src/libs/core/motion/transitions/PrismSplitReveal.tsx',
    summary: 'Tier-1 GPU chromatic dispersion entrance converging two theme-calibrated prism color channels into crisp zero-overhead content upon settle.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: PrismSplitRevealDemo,
    usageCode: `import {PrismSplitReveal, StageLayout} from '@lib/core';

export const Example = () => (
  <StageLayout>
    <PrismSplitReveal spreadPx={24} durationFrames={26}>
      <h1>Chromatic Optical Reveal</h1>
    </PrismSplitReveal>
  </StageLayout>
);`,
    props: [
      {name: 'spreadPx', type: 'number', defaultValue: '22', description: 'Maximum horizontal chromatic split distance at t=0.'},
      {name: 'prismColors', type: '[string, string]', defaultValue: 'theme.effects.prismColors', description: 'Two dispersion channel tints.'},
      {name: 'springPreset / easing', type: "SpringPresetName / EasingPreset", defaultValue: "'snappy' / 'spring'", description: 'Perceptual spring preset or custom easing driving convergence.'},
      {name: 'ghostOpacity', type: 'number', defaultValue: '0.72', description: 'Peak ghost channel opacity mid-transition.'},
    ],
  },
  {
    id: 'core-motion-blur-trail',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'MotionBlurTrail',
    filePath: 'src/libs/core/effects/temporal/MotionBlurTrail.tsx',
    summary: 'Temporal strobe echo trail v2 with stepSec timing, activeStart/activeEnd ghost gating, and neutral/chromatic/accent tint modes.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: MotionBlurTrailDemo,
    usageCode: `import {MotionBlurTrail, SpringSlide, StageLayout} from '@lib/core';

export const Example = () => (
  <StageLayout>
    <MotionBlurTrail ghostCount={4} stepFrames={2} tintMode="chromatic" activeEndFrame={30}>
      <SpringSlide fromX={-240} fromY={0}>
        <div>Strobe Motion Trail</div>
      </SpringSlide>
    </MotionBlurTrail>
  </StageLayout>
);`,
    props: [
      {name: 'ghostCount', type: 'number', defaultValue: '4', description: 'Number of trailing historical frames (capped by quality tier).'},
      {name: 'stepFrames / stepSec', type: 'number', defaultValue: '2', description: 'Interval between trailing historical ghosts in frames or seconds.'},
      {name: 'activeStartFrame / activeEndFrame', type: 'number', defaultValue: 'undefined', description: 'Emits 0 ghost clones outside the active motion window.'},
      {name: 'tintMode', type: "'neutral' | 'chromatic' | 'accent'", defaultValue: "'neutral'", description: 'Echo tinting mode across theme prismColors or accent.'},
    ],
  },
  {
    id: 'general-title-card',
    libraryId: 'general',
    libraryLabel: 'General Presentation',
    packageName: '@lib/general',
    name: 'TitleCard',
    filePath: 'src/libs/general/TitleCard.tsx',
    summary: 'Studio title & chapter card v2 with 5 variants, ReactNode/LaTeX support, aspect-aware computeLayoutScale (sharp >= 60px on 9:16), optical centering, accent rule, and optional BackdropStage.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    demoComponent: TitleCardDemo,
    usageCode: `import {Sequence} from 'remotion';
import {Latex, StageLayout} from '@lib/core';
import {TitleCard} from '@lib/general';

export const Example = () => (
  <StageLayout safeArea="broadcast-title">
    <Sequence from={0} durationInFrames={90}>
      <TitleCard
        variant="glass-card"
        motionPreset="masked-rise"
        backdropPreset="studio-aurora"
        eyebrow="CHƯƠNG 01 · GIẢI TÍCH"
        title={<span>Tích phân <Latex latex="\\int_a^b f(x)\\,dx" fontSize={72} /></span>}
        subtitle="Trực quan hóa diện tích hình thang cong"
        showAccentRule
        fadeInFrames={18}
        outFrames={12}
        totalFrames={90}
      />
    </Sequence>
  </StageLayout>
);`,
    props: [
      {name: 'title', type: 'ReactNode', defaultValue: 'required', description: 'Main display title (plain string, JSX, or <Latex />).'},
      {name: 'subtitle', type: 'ReactNode', defaultValue: 'undefined', description: 'Optional secondary subtitle line.'},
      {name: 'eyebrow', type: 'ReactNode', defaultValue: 'undefined', description: 'Uppercase tracked kicker displayed above title.'},
      {name: 'chapterNumber', type: 'string | number', defaultValue: 'undefined', description: 'Section/chapter index shown in chapter & split-hero variants.'},
      {name: 'meta', type: 'ReactNode', defaultValue: 'undefined', description: 'Metadata footer line (author, unit, duration).'},
      {name: 'variant', type: "'centered' | 'editorial' | 'chapter' | 'split-hero' | 'glass-card'", defaultValue: "'centered'", description: 'Visual framing archetype.'},
      {name: 'motionPreset', type: "'spring-slide' | 'masked-rise' | 'kinetic'", defaultValue: "'spring-slide'", description: 'Entrance choreography preset for title/subtitle.'},
      {name: 'showAccentRule', type: 'boolean', defaultValue: 'auto', description: 'Draws animated horizontal accent rule below title.'},
      {name: 'backdropPreset', type: 'BackdropStagePreset', defaultValue: 'undefined', description: 'Optional BackdropStage rendered behind the title card.'},
      {name: 'align', type: "'center' | 'left'", defaultValue: 'auto by variant', description: 'Horizontal text alignment override.'},
      {name: 'fadeInFrames', type: 'number', defaultValue: '20', description: 'Fade-in duration in frames.'},
      {name: 'outFrames', type: 'number', defaultValue: 'fadeOutEndFrames (0)', description: 'Exit fade duration before totalFrames.'},
      {name: 'totalFrames', type: 'number', defaultValue: 'useSafeVideoConfig()', description: 'Sequence frame count for fade-out.'},
    ],
  },
  {
    id: 'general-split-frame',
    libraryId: 'general',
    libraryLabel: 'General Presentation',
    packageName: '@lib/general',
    name: 'SplitFrame',
    filePath: 'src/libs/general/SplitFrame.tsx',
    summary: 'Adaptive two-pane frame v2 with header/footer slots, hairline/gradient dividers, pane surfaces (none/subtle/card/glass), portraitRatio, swapOnPortrait, and intrinsic vertical stacking.',
    durationInFrames: 60,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    demoComponent: SplitFrameDemo,
    usageCode: `import {StageLayout} from '@lib/core';
import {SplitFrame, StepBadge} from '@lib/general';

export const Example = () => (
  <StageLayout safeArea="social-vertical">
    <SplitFrame
      ratio={[1.2, 1]}
      divider="gradient"
      paneSurface="glass"
      verticalAlign="stretch"
      animatePanes
      respectSafeArea
      header={<StepBadge step={1} label="Trực quan & Công thức" />}
      left={<VisualContent />}
      right={<FormulaContent />}
    />
  </StageLayout>
);`,
    props: [
      {name: 'left', type: 'ReactNode', defaultValue: 'required', description: 'Primary visual or graph pane.'},
      {name: 'right', type: 'ReactNode', defaultValue: 'required', description: 'Explanation or formula pane.'},
      {name: 'header / footer', type: 'ReactNode', defaultValue: 'undefined', description: 'Shared header and footer strips spanning both panes.'},
      {name: 'ratio', type: '[number, number]', defaultValue: '[1.3, 1]', description: 'Horizontal flex ratio between left and right panes.'},
      {name: 'portraitRatio', type: '[number, number]', defaultValue: 'undefined (intrinsic)', description: 'Optional height ratio when stacked on 9:16 portrait.'},
      {name: 'swapOnPortrait', type: 'boolean', defaultValue: 'false', description: 'Swaps pane order vertically on portrait stages.'},
      {name: 'divider', type: "'none' | 'hairline' | 'gradient'", defaultValue: "'none'", description: 'Divider rendered between the two panes.'},
      {name: 'paneSurface', type: "'none' | 'subtle' | 'card' | 'glass'", defaultValue: "'none'", description: 'Container surface wrapping each pane.'},
      {name: 'verticalAlign', type: "'center' | 'start' | 'stretch'", defaultValue: "'center'", description: 'Cross-axis alignment across row panes.'},
      {name: 'animatePanes', type: 'boolean', defaultValue: 'false', description: 'Staggers MaskedRise + Fade across panes.'},
      {name: 'direction', type: "'row' | 'column'", defaultValue: 'auto (stage.orientation)', description: 'Optional explicit stack direction override.'},
      {name: 'respectSafeArea', type: 'boolean', defaultValue: 'false', description: 'Adds StageContext safeInsets around outer padding.'},
      {name: 'gap / padding', type: 'number', defaultValue: '64 / 80 (36 / 42 portrait)', description: 'Pane spacing and outer padding in pixels.'},
    ],
  },
  {
    id: 'general-slide-frame',
    libraryId: 'general',
    libraryLabel: 'General Presentation',
    packageName: '@lib/general',
    name: 'SlideFrame',
    filePath: 'src/libs/general/SlideFrame.tsx',
    summary: 'Master presentation slide container integrating BackdropStage, SafeAreaBox, structured header (step badge, kicker, title, slide counter), flexible body, and bottom progress bar.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    demoComponent: SlideFrameDemo,
    usageCode: `import {Latex, StageLayout} from '@lib/core';
import {SlideFrame} from '@lib/general';

export const Example = () => (
  <StageLayout safeArea="broadcast-action">
    <SlideFrame
      kicker="PHẦN 2 · GIẢI TÍCH"
      title="Định lý Cơ bản của Giải tích"
      step={2}
      slideNumber={2}
      totalSlides={6}
      showProgressBar
      backdropPreset="topographic-zen"
      footerLeft="Toán 12 · Tích phân"
    >
      <Latex latex="\\int_a^b f(x)\\,dx = F(b) - F(a)" fontSize={48} />
    </SlideFrame>
  </StageLayout>
);`,
    props: [
      {name: 'kicker / title / subtitle', type: 'ReactNode', defaultValue: 'undefined', description: 'Header eyebrow, main heading, and secondary description.'},
      {name: 'step', type: 'string | number', defaultValue: 'undefined', description: 'Optional step number badge anchored left of the header.'},
      {name: 'slideNumber / totalSlides', type: 'number', defaultValue: 'undefined', description: 'Displays formatted counter pill and computes bottom progress bar.'},
      {name: 'showProgressBar', type: 'boolean', defaultValue: 'auto (when slideNumber & totalSlides set)', description: 'Shows bottom completion progress bar.'},
      {name: 'backdropPreset', type: 'BackdropStagePreset', defaultValue: 'undefined', description: 'Optional BackdropStage preset rendered beneath the slide.'},
      {name: 'contentAlign', type: "'center' | 'start' | 'stretch'", defaultValue: "'stretch'", description: 'Alignment of the flex body zone.'},
      {name: 'footerLeft / footerRight', type: 'ReactNode', defaultValue: 'undefined', description: 'Footer metadata slots above the progress bar.'},
      {name: 'respectSafeArea', type: 'boolean', defaultValue: 'true', description: 'Wraps layout inside SafeAreaBox honoring StageContext safeInsets.'},
    ],
  },
  {
    id: 'general-bento-grid-frame',
    libraryId: 'general',
    libraryLabel: 'General Presentation',
    packageName: '@lib/general',
    name: 'BentoGridFrame',
    filePath: 'src/libs/general/BentoGridFrame.tsx',
    summary: 'Asymmetric modular Bento grid supporting colSpan/rowSpan, card/glass/muted/outline surfaces, automatic 3→2→1 portrait reflow, and bounded staggered ScalePop reveal.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    demoComponent: BentoGridFrameDemo,
    usageCode: `import {Latex, StageLayout} from '@lib/core';
import {BentoGridFrame} from '@lib/general';

export const Example = () => (
  <StageLayout safeArea="broadcast-action" padding={48}>
    <BentoGridFrame
      columns={3}
      defaultSurface="glass"
      items={[
        {
          id: 'main',
          colSpan: 2,
          eyebrow: 'ĐỊNH LÝ',
          title: 'Tổng Riemann',
          content: <Latex latex="\\int_a^b f(x)\\,dx" fontSize={40} />,
        },
        {
          id: 'rule',
          eyebrow: 'LŨY THỪA',
          title: 'Hàm đa thức',
          surface: 'card',
          content: <Latex latex="\\int x^n\\,dx = \\frac{x^{n+1}}{n+1}+C" fontSize={28} />,
        },
      ]}
    />
  </StageLayout>
);`,
    props: [
      {name: 'items', type: 'BentoItem[]', defaultValue: 'required', description: 'Array of Bento cells with id, colSpan, rowSpan, surface, eyebrow, badge, title, content, and footer.'},
      {name: 'columns', type: 'number', defaultValue: '3', description: 'Landscape grid columns (1..4); clamps to <= 2 on square stages.'},
      {name: 'portraitColumns', type: '1 | 2', defaultValue: '1', description: 'Grid columns when automatically reflowed onto 9:16 portrait stages.'},
      {name: 'defaultSurface', type: "'card' | 'glass' | 'muted' | 'outline'", defaultValue: "'card'", description: 'Default surface style for items without explicit surface.'},
      {name: 'animateItems', type: 'boolean', defaultValue: 'true', description: 'Staggers ScalePop entrance cleanly within maxStaggerWindowFrames.'},
      {name: 'staggerFrames / maxStaggerWindowFrames', type: 'number', defaultValue: '5 / 24', description: 'Per-card stagger and bounded total stagger window in frames.'},
      {name: 'respectSafeArea', type: 'boolean', defaultValue: 'false', description: 'Adds StageContext safeInsets when rendered standalone outside SlideFrame.'},
    ],
  },
  {
    id: 'general-comparison-frame',
    libraryId: 'general',
    libraryLabel: 'General Presentation',
    packageName: '@lib/general',
    name: 'ComparisonFrame',
    filePath: 'src/libs/general/ComparisonFrame.tsx',
    summary: '2–3 column semantic contrast frame with themed badges (neutral/accent/positive/negative/warning), center connector (VS / arrow / neq) that flips vertically on 9:16, and staggered reveal.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    demoComponent: ComparisonFrameDemo,
    usageCode: `import {Latex, StageLayout} from '@lib/core';
import {ComparisonFrame} from '@lib/general';

export const Example = () => (
  <StageLayout safeArea="broadcast-action" padding={48}>
    <ComparisonFrame
      connector="vs"
      surface="glass"
      columns={[
        {
          id: 'a',
          badge: 'CÁCH 1',
          title: 'Xấp xỉ Riemann',
          tone: 'warning',
          content: <Latex latex="\\sum f(x_i^*)\\Delta x" fontSize={32} />,
        },
        {
          id: 'b',
          badge: 'CÁCH 2',
          title: 'Newton – Leibniz',
          tone: 'positive',
          content: <Latex latex="F(b) - F(a)" fontSize={32} />,
        },
      ]}
    />
  </StageLayout>
);`,
    props: [
      {name: 'columns', type: 'ComparisonColumn[]', defaultValue: 'required', description: '2–3 comparison columns with id, badge, title, tone, content, and summary.'},
      {name: 'connector', type: "'vs' | 'arrow' | 'neq' | 'line' | 'none'", defaultValue: "'vs'", description: 'Center motif bridging columns (rotates vertically on 9:16).'},
      {name: 'surface', type: "'card' | 'glass' | 'subtle'", defaultValue: "'card'", description: 'Container surface across columns.'},
      {name: 'header / footer', type: 'ReactNode', defaultValue: 'undefined', description: 'Shared header and footer strips above/below columns.'},
      {name: 'animateColumns', type: 'boolean', defaultValue: 'true', description: 'Staggers MaskedRise + Fade and connector ScalePop.'},
      {name: 'respectSafeArea', type: 'boolean', defaultValue: 'false', description: 'Adds StageContext safeInsets when rendered standalone.'},
    ],
  },
  {
    id: 'general-focus-inset-frame',
    libraryId: 'general',
    libraryLabel: 'General Presentation',
    packageName: '@lib/general',
    name: 'FocusInsetFrame',
    filePath: 'src/libs/general/FocusInsetFrame.tsx',
    summary: 'Dual-mode focus layout: Tufte 70/30 marginalia rail (stacks cleanly on 9:16) OR full-bleed 100% primary stage with safe-inset-aware corner PiP GlassSurface overlay.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    demoComponent: FocusInsetFrameDemo,
    usageCode: `import {Latex, StageLayout} from '@lib/core';
import {FocusInsetFrame} from '@lib/general';

export const Example = () => (
  <StageLayout safeArea="social-vertical">
    <FocusInsetFrame
      mode="pip"
      pipCorner="bottom-right"
      insetSurface="glass"
      insetTitle="Công thức"
      primary={<MainDiagram />}
      inset={<Latex latex="\\int_0^2 x^2\\,dx = \\frac{8}{3}" fontSize={28} />}
    />
  </StageLayout>
);`,
    props: [
      {name: 'primary / inset', type: 'ReactNode', defaultValue: 'required', description: 'Primary full-stage visual and secondary rail / PiP inset content.'},
      {name: 'mode', type: "'marginalia' | 'pip'", defaultValue: "'marginalia'", description: '70/30 Tufte rail or 100% primary + floating corner PiP overlay.'},
      {name: 'marginaliaSide / marginaliaRatio', type: "'left' | 'right' / number", defaultValue: "'right' / 0.30", description: 'Side and width fraction (0.22..0.42) in marginalia mode.'},
      {name: 'pipCorner / pipWidthPct / pipMarginPx', type: 'corner / number / number', defaultValue: "'bottom-right' / auto / 28", description: 'Corner anchor, width %, and margin added to StageContext safeInsets in pip mode.'},
      {name: 'insetSurface', type: "'glass' | 'card' | 'subtle'", defaultValue: "'glass' (pip) / 'card' (marginalia)", description: 'Visual container surface for the inset slot.'},
      {name: 'respectSafeArea', type: 'boolean', defaultValue: 'true', description: 'Keeps PiP and marginalia clear of StageContext safeInsets (e.g. social-vertical bottom 28%).'},
    ],
  },
  {
    id: 'general-callout-box',
    libraryId: 'general',
    libraryLabel: 'General Presentation',
    packageName: '@lib/general',
    name: 'CalloutBox',
    filePath: 'src/libs/general/CalloutBox.tsx',
    summary: 'Highlighted definition or takeaway box styled by theme.layout tokens and animated with Fade + ClipWipe.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: CalloutBoxDemo,
    usageCode: `import {Latex, StageLayout} from '@lib/core';
import {CalloutBox} from '@lib/general';

export const Example = () => (
  <StageLayout padding={140}>
    <CalloutBox label="Key Definition" delayFrames={8} width={960}>
      The definite integral <Latex latex="\\int_a^b f(x)\\,dx" fontSize={32} /> measures signed area.
    </CalloutBox>
  </StageLayout>
);`,
    props: [
      {name: 'label', type: 'string', defaultValue: 'undefined', description: 'Header label above body.'},
      {name: 'children', type: 'ReactNode', defaultValue: 'required', description: 'Body content or inline Latex.'},
      {name: 'accentColor', type: 'string', defaultValue: 'theme.colors.accent', description: 'Left accent bar and label color.'},
      {name: 'delayFrames / delaySec', type: 'number', defaultValue: '0', description: 'Delay before wipe starts (frames or FPS-independent seconds).'},
      {name: 'wipeDurationFrames', type: 'number', defaultValue: '26', description: 'ClipWipe duration in frames.'},
    ],
  },
  {
    id: 'general-lower-third',
    libraryId: 'general',
    libraryLabel: 'General Presentation',
    packageName: '@lib/general',
    name: 'LowerThird',
    filePath: 'src/libs/general/LowerThird.tsx',
    summary: 'Corner overlay label anchored to StageContext safeInsets on STAGE_Z_LAYERS.hud with horizontal SpringSlide.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    demoComponent: LowerThirdDemo,
    usageCode: `import {Sequence} from 'remotion';
import {StageLayout} from '@lib/core';
import {LowerThird} from '@lib/general';

export const Example = () => (
  <StageLayout safeArea="broadcast-title">
    <Sequence from={0} durationInFrames={90}>
      <LowerThird
        heading="Definite Integrals"
        subheading="Section 02 · Fundamental Theorem"
        position="bottom-left"
        outFrames={12}
        totalFrames={90}
      />
    </Sequence>
  </StageLayout>
);`,
    props: [
      {name: 'heading', type: 'string', defaultValue: 'required', description: 'Primary overlay title.'},
      {name: 'subheading', type: 'string', defaultValue: 'undefined', description: 'Optional subtitle below heading.'},
      {name: 'position', type: "'bottom-left' | 'bottom-right'", defaultValue: "'bottom-left'", description: 'Corner placement inside safe area.'},
      {name: 'outFrames', type: 'number', defaultValue: '0', description: 'Fade-out duration at end of sequence.'},
      {name: 'totalFrames', type: 'number', defaultValue: 'useSafeVideoConfig()', description: 'Sequence frame count for fade-out.'},
    ],
  },
  {
    id: 'general-step-badge',
    libraryId: 'general',
    libraryLabel: 'General Presentation',
    packageName: '@lib/general',
    name: 'StepBadge',
    filePath: 'src/libs/general/StepBadge.tsx',
    summary: 'Numbered step indicator with spring-scaled badge and staggered horizontal text reveal.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: StepBadgeDemo,
    usageCode: `import {StageLayout} from '@lib/core';
import {StepBadge} from '@lib/general';

export const Example = () => (
  <StageLayout align="start" padding={160}>
    <StepBadge
      step={1}
      label="Define the interval"
      description="Set integration bounds from x = 0 to x = 2."
      delayFrames={4}
    />
  </StageLayout>
);`,
    props: [
      {name: 'step', type: 'number | string', defaultValue: 'required', description: 'Step number or short marker.'},
      {name: 'label', type: 'string', defaultValue: 'required', description: 'Step title text.'},
      {name: 'description', type: 'string', defaultValue: 'undefined', description: 'Optional explanation below label.'},
      {name: 'accentColor', type: 'string', defaultValue: 'theme.colors.accent', description: 'Circular badge fill color.'},
      {name: 'delayFrames / delaySec', type: 'number', defaultValue: '0', description: 'Local delay before step appears.'},
    ],
  },
  {
    id: 'math-coordinate-plane',
    libraryId: 'math',
    libraryLabel: 'Math & Coordinates',
    packageName: '@lib/math',
    name: 'CoordinatePlane',
    filePath: 'src/libs/math/CoordinatePlane.tsx',
    summary: 'Inline SVG coordinate plane with LaTeX-rendered ticks and axes via SvgLatex.',
    durationInFrames: 60,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: CoordinatePlaneDemo,
    usageCode: `import {StageLayout} from '@lib/core';
import {CoordinatePlane} from '@lib/math';

export const Example = () => (
  <StageLayout>
    <CoordinatePlane xDomain={[-1, 4]} yDomain={[-1, 4]} xLabel="x" yLabel="y" />
  </StageLayout>
);`,
    props: [
      {name: 'xDomain', type: '[number, number]', defaultValue: 'required', description: 'Mathematical [min, max] range for X axis.'},
      {name: 'yDomain', type: '[number, number]', defaultValue: 'required', description: 'Mathematical [min, max] range for Y axis.'},
      {name: 'xLabel', type: 'string', defaultValue: "'x'", description: 'LaTeX label for X axis.'},
      {name: 'yLabel', type: 'string', defaultValue: "'y'", description: 'LaTeX label for Y axis.'},
      {name: 'showGrid', type: 'boolean', defaultValue: 'true', description: 'Render background grid lines at tick intervals.'},
    ],
  },
  {
    id: 'math-animated-curve',
    libraryId: 'math',
    libraryLabel: 'Math & Coordinates',
    packageName: '@lib/math',
    name: 'AnimatedCurve',
    filePath: 'src/libs/math/AnimatedCurve.tsx',
    summary: 'Draws any deterministic y = f(x) curve with LaTeX curve labels rendered via SvgLatex.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: AnimatedCurveDemo,
    usageCode: `import {AnimatedCurve, CoordinatePlane} from '@lib/math';

export const Example = () => (
  <CoordinatePlane xDomain={[-0.4, 2.5]} yDomain={[-0.4, 4.5]}>
    <AnimatedCurve
      fn={(x) => x * x}
      fromX={-0.2}
      toX={2.1}
      durationFrames={45}
      label="f(x) = x^2"
    />
  </CoordinatePlane>
);`,
    props: [
      {name: 'fn', type: '(x: number) => number', defaultValue: 'required', description: 'Pure mathematical function to plot.'},
      {name: 'fromX', type: 'number', defaultValue: 'xDomain[0]', description: 'Start x value of plotted curve.'},
      {name: 'toX', type: 'number', defaultValue: 'xDomain[1]', description: 'End x value of plotted curve.'},
      {name: 'label', type: 'string', defaultValue: 'undefined', description: 'LaTeX expression label near curve end.'},
      {name: 'durationFrames', type: 'number', defaultValue: '32', description: 'Stroke reveal duration in frames.'},
    ],
  },
  {
    id: 'math-shaded-area',
    libraryId: 'math',
    libraryLabel: 'Math & Coordinates',
    packageName: '@lib/math',
    name: 'ShadedArea',
    filePath: 'src/libs/math/ShadedArea.tsx',
    summary: 'Shades the region under f(x) or between two curves using a left-to-right SVG clip-path wipe.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: ShadedAreaDemo,
    usageCode: `import {AnimatedCurve, CoordinatePlane, ShadedArea} from '@lib/math';

export const Example = () => (
  <CoordinatePlane xDomain={[-0.3, 2.4]} yDomain={[-0.3, 4.5]}>
    <ShadedArea fn={(x) => x * x} fromX={0} toX={2} delayFrames={18} durationFrames={42} />
    <AnimatedCurve fn={(x) => x * x} fromX={-0.2} toX={2.2} durationFrames={24} label="y = x^2" />
  </CoordinatePlane>
);`,
    props: [
      {name: 'fn', type: '(x: number) => number', defaultValue: 'required', description: 'Upper boundary curve.'},
      {name: 'lowerFn', type: '(x: number) => number', defaultValue: '() => 0', description: 'Optional lower boundary curve.'},
      {name: 'fromX', type: 'number', defaultValue: 'required', description: 'Lower integration bound.'},
      {name: 'toX', type: 'number', defaultValue: 'required', description: 'Upper integration bound.'},
      {name: 'durationFrames', type: 'number', defaultValue: '36', description: 'Left-to-right wipe duration.'},
    ],
  },
  {
    id: 'math-vector-arrow',
    libraryId: 'math',
    libraryLabel: 'Math & Coordinates',
    packageName: '@lib/math',
    name: 'VectorArrow',
    filePath: 'src/libs/math/VectorArrow.tsx',
    summary: 'Spring-animated vector arrow with LaTeX label inside CoordinatePlane.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: VectorArrowDemo,
    usageCode: `import {CoordinatePlane, VectorArrow} from '@lib/math';

export const Example = () => (
  <CoordinatePlane xDomain={[-1, 4]} yDomain={[-1, 4]}>
    <VectorArrow from={[0, 0]} to={[3, 1]} color="#38bdf8" label="\\vec{u} = (3, 1)" />
    <VectorArrow from={[0, 0]} to={[1, 3]} color="#fbbf24" label="\\vec{v} = (1, 3)" delayFrames={20} />
  </CoordinatePlane>
);`,
    props: [
      {name: 'from', type: '[number, number]', defaultValue: 'required', description: 'Tail coordinates in domain units.'},
      {name: 'to', type: '[number, number]', defaultValue: 'required', description: 'Head coordinates in domain units.'},
      {name: 'color', type: 'string', defaultValue: "'#fbbf24'", description: 'Stroke and arrowhead fill color.'},
      {name: 'label', type: 'string', defaultValue: 'undefined', description: 'LaTeX vector label placed perpendicular to arrow.'},
      {name: 'delayFrames', type: 'number', defaultValue: '0', description: 'Local frame delay before spring growth.'},
    ],
  },
  {
    id: 'math-formula-reveal',
    libraryId: 'math',
    libraryLabel: 'Math & Coordinates',
    packageName: '@lib/math',
    name: 'FormulaReveal',
    filePath: 'src/libs/math/FormulaReveal.tsx',
    summary: 'Composes Fade, SpringSlide, and KaTeX Latex rendering to reveal mathematical equations.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: FormulaRevealDemo,
    usageCode: `import {StageLayout} from '@lib/core';
import {FormulaReveal} from '@lib/math';

export const Example = () => (
  <StageLayout>
    <FormulaReveal
      caption="Fundamental Theorem of Calculus"
      latex="\\int_a^b f(x)\\,dx = F(b) - F(a)"
      delayFrames={14}
    />
  </StageLayout>
);`,
    props: [
      {name: 'latex', type: 'string', defaultValue: 'required', description: 'Standard LaTeX formula expression.'},
      {name: 'displayMode', type: 'boolean', defaultValue: 'true', description: 'Render block-level display math.'},
      {name: 'caption', type: 'ReactNode', defaultValue: 'undefined', description: 'Text or inline Latex caption above the formula.'},
      {name: 'boxed', type: 'boolean', defaultValue: 'false', description: 'Wrap formula in an accented highlight frame.'},
      {name: 'delayFrames', type: 'number', defaultValue: '0', description: 'Delay before formula animates in.'},
      {name: 'fontSize', type: 'number', defaultValue: '60', description: 'Formula font size in pixels.'},
    ],
  },
  {
    id: 'math-point-marker',
    libraryId: 'math',
    libraryLabel: 'Math & Coordinates',
    packageName: '@lib/math',
    name: 'PointMarker',
    filePath: 'src/libs/math/PointMarker.tsx',
    summary: 'Marks coordinates (x, y) inside CoordinatePlane with optional dashed axis projections and 8-way LaTeX labels.',
    durationInFrames: 100,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: PointMarkerDemo,
    usageCode: `import {AnimatedCurve, CoordinatePlane, PointMarker} from '@lib/math';

export const Example = () => (
  <CoordinatePlane xDomain={[-1.5, 3.5]} yDomain={[-1.5, 5.5]} originLabel="O">
    <AnimatedCurve fn={(x) => x ** 3 - 3 * x ** 2 + 4} fromX={-0.8} toX={3.1} />
    <PointMarker x={3} y={4} label="M(3; 4)" projectToAxes xTickLabel="3" yTickLabel="4" delayFrames={30} />
  </CoordinatePlane>
);`,
    props: [
      {name: 'x', type: 'number', defaultValue: 'required', description: 'X coordinate in domain units.'},
      {name: 'y', type: 'number', defaultValue: 'required', description: 'Y coordinate in domain units.'},
      {name: 'label', type: 'string', defaultValue: 'undefined', description: 'LaTeX point label (e.g. A(0; 4)).'},
      {name: 'labelPosition', type: 'PointLabelPosition', defaultValue: "'top-right'", description: '8-direction compass offset around the point.'},
      {name: 'projectToAxes', type: 'boolean', defaultValue: 'false', description: 'Draw dashed perpendicular projection lines onto Ox and Oy.'},
      {name: 'filled', type: 'boolean', defaultValue: 'true', description: 'Use false for hollow open-circle discontinuities.'},
    ],
  },
  {
    id: 'math-variation-table',
    libraryId: 'math',
    libraryLabel: 'Math & Coordinates',
    packageName: '@lib/math',
    name: 'VariationTable',
    filePath: 'src/libs/math/VariationTable.tsx',
    summary: 'Vietnamese THPT variation table (Bảng biến thiên) with sequential reveal, double-bar discontinuities, limits, and trend arrows.',
    durationInFrames: 135,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: VariationTableDemo,
    usageCode: `import {VariationTable} from '@lib/math';

export const Example = () => (
  <VariationTable
    nodes={[
      {x: '-\\\\infty', yPosition: 'bottom', yValue: '-\\\\infty'},
      {x: '0', derivativeMark: '0', yPosition: 'top', yValue: '-2'},
      {x: '1', derivativeMark: 'double-bar', yDoubleBar: true, yLeft: '-\\\\infty', yRight: '+\\\\infty'},
      {x: '2', derivativeMark: '0', yPosition: 'bottom', yValue: '2'},
      {x: '+\\\\infty', yPosition: 'top', yValue: '+\\\\infty'},
    ]}
    intervals={[
      {sign: '+', trend: 'up'},
      {sign: '-', trend: 'down'},
      {sign: '-', trend: 'down'},
      {sign: '+', trend: 'up'},
    ]}
  />
);`,
    props: [
      {name: 'nodes', type: 'VariationColumnNode[]', defaultValue: 'required', description: 'Ordered x-nodes, derivative marks (0 / double-bar), and y limits/values.'},
      {name: 'intervals', type: 'VariationInterval[]', defaultValue: 'required', description: 'Signs (+ / -) and trend directions (up / down / flat) between nodes.'},
      {name: 'revealMode', type: "'all' | 'sequential'", defaultValue: "'sequential'", description: 'Animate phase-by-phase (frame -> x -> marks -> signs -> arrows).'},
      {name: 'highlightColumn', type: 'number', defaultValue: 'undefined', description: 'Highlight column index (e.g., extremum point).'},
      {name: 'stepFrames', type: 'number', defaultValue: '16', description: 'Duration in frames for each reveal phase.'},
    ],
  },
  {
    id: 'math-sign-table',
    libraryId: 'math',
    libraryLabel: 'Math & Coordinates',
    packageName: '@lib/math',
    name: 'SignTable',
    filePath: 'src/libs/math/SignTable.tsx',
    summary: 'Multi-row sign table (Bảng xét dấu) supporting factor rows, double-bar discontinuities, and highlighted solution intervals.',
    durationInFrames: 100,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: SignTableDemo,
    usageCode: `import {SignTable} from '@lib/math';

export const Example = () => (
  <SignTable
    xValues={['-\\\\infty', '-2', '1', '2', '+\\\\infty']}
    highlightSigns="+"
    rows={[
      {label: 'x^2 - 4', marks: ['0', '|', '0'], signs: ['+', '-', '-', '+']},
      {label: 'x - 1', marks: ['|', '0', '|'], signs: ['-', '-', '+', '+']},
      {label: 'f(x)', marks: ['0', 'double-bar', '0'], signs: ['-', '+', '-', '+']},
    ]}
  />
);`,
    props: [
      {name: 'xValues', type: 'string[]', defaultValue: 'required', description: 'LaTeX values along the x header row.'},
      {name: 'rows', type: 'SignTableRow[]', defaultValue: 'required', description: 'Factor and result rows with marks and interval signs.'},
      {name: 'highlightSigns', type: "'+' | '-'", defaultValue: 'undefined', description: 'Tint intervals matching the target solution sign on the result row.'},
      {name: 'rowStaggerFrames', type: 'number', defaultValue: '14', description: 'Frame stagger between successive rows.'},
    ],
  },
  {
    id: 'math-number-line',
    libraryId: 'math',
    libraryLabel: 'Math & Coordinates',
    packageName: '@lib/math',
    name: 'NumberLine',
    filePath: 'src/libs/math/NumberLine.tsx',
    summary: '1D number line (Trục số) with Vietnamese bracket notation ( ), [ ], open/closed dots, and excluded-region hatching.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: NumberLineDemo,
    usageCode: `import {NumberLine} from '@lib/math';

export const Example = () => (
  <NumberLine
    domain={[-4, 5]}
    bracketStyle="vn"
    ticks={[{value: -2, latex: '-2'}, {value: 1, latex: '1'}, {value: 3, latex: '3'}]}
    intervals={[
      {from: '-inf', to: -2, rightBracket: ')', mode: 'exclude'},
      {from: -2, to: 1, leftBracket: '[', rightBracket: ')', mode: 'keep'},
      {from: 3, to: '+inf', leftBracket: '[', mode: 'keep'},
    ]}
  />
);`,
    props: [
      {name: 'domain', type: '[number, number]', defaultValue: 'required', description: 'Visible numeric range [min, max].'},
      {name: 'ticks', type: 'NumberLineTick[]', defaultValue: 'required', description: 'Tick values with LaTeX labels.'},
      {name: 'intervals', type: 'NumberInterval[]', defaultValue: '[]', description: 'Keep or exclude intervals along the number line.'},
      {name: 'bracketStyle', type: "'vn' | 'dot'", defaultValue: "'vn'", description: 'Use Vietnamese brackets ( ) [ ] or open/closed dots.'},
    ],
  },
  {
    id: 'math-step-derivation',
    libraryId: 'math',
    libraryLabel: 'Math & Coordinates',
    packageName: '@lib/math',
    name: 'StepDerivation',
    filePath: 'src/libs/math/StepDerivation.tsx',
    summary: 'Aligned multi-step algebraic derivation with active-step spotlighting and Vietnamese side annotations.',
    durationInFrames: 135,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: StepDerivationDemo,
    usageCode: `import {StepDerivation} from '@lib/math';

export const Example = () => (
  <StepDerivation
    focusMode="active-bright"
    steps={[
      {id: 's1', left: 'P', relation: '=', right: 'x + \\\\frac{4}{x - 1}', note: 'Điều kiện', noteMath: 'x > 1'},
      {id: 's2', relation: '\\\\ge', right: '5', accent: 'result', note: 'Áp dụng BĐT Cô-si'},
    ]}
  />
);`,
    props: [
      {name: 'steps', type: 'DerivationStep[]', defaultValue: 'required', description: 'Ordered derivation lines with optional left, relation, right, and Vietnamese note.'},
      {name: 'alignRelations', type: 'boolean', defaultValue: 'true', description: 'Vertically align relation symbols (=, <=>, =>) across lines.'},
      {name: 'focusMode', type: "'all' | 'active-bright'", defaultValue: "'active-bright'", description: 'Dim earlier lines to keep viewer focus on the active step.'},
      {name: 'stepStaggerFrames', type: 'number', defaultValue: '24', description: 'Default frame delay increment per step.'},
    ],
  },
  {
    id: 'math-asymptote-line',
    libraryId: 'math',
    libraryLabel: 'Math & Coordinates',
    packageName: '@lib/math',
    name: 'AsymptoteLine',
    filePath: 'src/libs/math/AsymptoteLine.tsx',
    summary: 'Draws vertical, horizontal, or oblique asymptotes with dashed lines and LaTeX labels inside CoordinatePlane.',
    durationInFrames: 100,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: AsymptoteLineDemo,
    usageCode: `import {AnimatedCurve, AsymptoteLine, CoordinatePlane} from '@lib/math';

export const Example = () => (
  <CoordinatePlane xDomain={[-3, 5]} yDomain={[-5, 7]}>
    <AsymptoteLine type="vertical" value={1} label="x = 1" />
    <AsymptoteLine type="oblique" slope={1} intercept={-1} label="y = x - 1" />
    <AnimatedCurve fn={(x) => (x * x - 2 * x + 2) / (x - 1)} asymptotes={[1]} />
  </CoordinatePlane>
);`,
    props: [
      {name: 'type', type: "'vertical' | 'horizontal' | 'oblique'", defaultValue: 'required', description: 'Asymptote orientation.'},
      {name: 'value', type: 'number', defaultValue: '0', description: 'Constant x or y for vertical/horizontal asymptote.'},
      {name: 'slope', type: 'number', defaultValue: '1', description: 'Slope a for oblique asymptote y = ax + b.'},
      {name: 'intercept', type: 'number', defaultValue: '0', description: 'Intercept b for oblique asymptote y = ax + b.'},
      {name: 'label', type: 'string', defaultValue: 'undefined', description: 'LaTeX equation label.'},
    ],
  },
  {
    id: 'math-tangent-line',
    libraryId: 'math',
    libraryLabel: 'Math & Coordinates',
    packageName: '@lib/math',
    name: 'TangentLine',
    filePath: 'src/libs/math/TangentLine.tsx',
    summary: 'Draws a static or smoothly sliding tangent line at x0 with optional slope triangle inside CoordinatePlane.',
    durationInFrames: 110,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: TangentLineDemo,
    usageCode: `import {AnimatedCurve, CoordinatePlane, TangentLine} from '@lib/math';

export const Example = () => (
  <CoordinatePlane xDomain={[-2.4, 2.8]} yDomain={[-1.5, 4.5]}>
    <AnimatedCurve fn={(x) => 0.35 * x ** 3 - 0.9 * x + 2} />
    <TangentLine fn={(x) => 0.35 * x ** 3 - 0.9 * x + 2} x0={(p) => -1.4 + 2.8 * p} showSlopeTriangle />
  </CoordinatePlane>
);`,
    props: [
      {name: 'fn', type: '(x: number) => number', defaultValue: 'required', description: 'Target curve function.'},
      {name: 'x0', type: 'number | ((progress: number) => number)', defaultValue: 'required', description: 'Fixed tangency point or animated x0(progress).'},
      {name: 'derivativeFn', type: '(x: number) => number', defaultValue: 'numerical', description: 'Optional exact derivative.'},
      {name: 'showSlopeTriangle', type: 'boolean', defaultValue: 'false', description: 'Display dashed slope triangle.'},
      {name: 'span', type: 'number', defaultValue: '1.8', description: 'Half-length of tangent segment in domain units.'},
    ],
  },
  {
    id: 'math-half-plane-region',
    libraryId: 'math',
    libraryLabel: 'Math & Coordinates',
    packageName: '@lib/math',
    name: 'HalfPlaneRegion',
    filePath: 'src/libs/math/HalfPlaneRegion.tsx',
    summary: 'Visualizes linear inequalities ax + by <= c by hatching excluded regions or shading solution half-planes.',
    durationInFrames: 105,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: HalfPlaneRegionDemo,
    usageCode: `import {CoordinatePlane, HalfPlaneRegion} from '@lib/math';

export const Example = () => (
  <CoordinatePlane xDomain={[-1, 6]} yDomain={[-1, 7]}>
    <HalfPlaneRegion a={1} b={1} c={4} operator="<=" shadeTarget="excluded" label="x + y = 4" />
    <HalfPlaneRegion a={2} b={1} c={6} operator="<=" shadeTarget="excluded" label="2x + y = 6" delayFrames={20} />
  </CoordinatePlane>
);`,
    props: [
      {name: 'a, b, c', type: 'number', defaultValue: 'required', description: 'Coefficients of ax + by [op] c.'},
      {name: 'operator', type: "'<=' | '>=' | '<' | '>'", defaultValue: 'required', description: 'Inequality operator (strict renders dashed boundary).'},
      {name: 'shadeTarget', type: "'solution' | 'excluded'", defaultValue: "'excluded'", description: 'Hatch non-solution region (Vietnamese SGK style) or shade solution.'},
      {name: 'label', type: 'string', defaultValue: 'undefined', description: 'LaTeX boundary equation label.'},
    ],
  },
  {
    id: 'math-unit-circle',
    libraryId: 'math',
    libraryLabel: 'Math & Coordinates',
    packageName: '@lib/math',
    name: 'UnitCircle',
    filePath: 'src/libs/math/UnitCircle.tsx',
    summary: 'Trigonometric unit circle (Đường tròn lượng giác) with multi-turn angle sweep, sin/cos projections, and tan/cot axes.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: UnitCircleDemo,
    usageCode: `import {UnitCircle} from '@lib/math';

export const Example = () => (
  <UnitCircle toAngle={(2 * Math.PI) / 3} showSpecialAngles showProjections showTanAxis />
);`,
    props: [
      {name: 'fromAngle', type: 'number', defaultValue: '0', description: 'Start angle in radians.'},
      {name: 'toAngle', type: 'number', defaultValue: 'required', description: 'Target angle in radians (supports > 2*pi).'},
      {name: 'showProjections', type: 'boolean', defaultValue: 'true', description: 'Draw dashed projections onto cos and sin axes.'},
      {name: 'showTanAxis', type: 'boolean', defaultValue: 'false', description: 'Show vertical tan tangent axis at (1, 0).'},
      {name: 'showCotAxis', type: 'boolean', defaultValue: 'false', description: 'Show horizontal cot tangent axis at (0, 1).'},
    ],
  },
  {
    id: 'math-geometry-canvas',
    libraryId: 'math',
    libraryLabel: 'Math & Coordinates',
    packageName: '@lib/math',
    name: 'GeometryCanvas',
    filePath: 'src/libs/math/GeometryCanvas.tsx',
    summary: '1:1 equal-scale 2D Euclidean geometry stage for GeoPoint, GeoSegment, GeoLine, GeoPolygon, GeoCircle, and GeoAngle.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: GeometryCanvasDemo,
    usageCode: `import {GeoAngle, GeoPoint, GeoPolygon, GeoSegment, GeometryCanvas} from '@lib/math';

export const Example = () => (
  <GeometryCanvas xDomain={[-1.5, 7.5]} yDomain={[-1.5, 5.5]}>
    <GeoPolygon points={[[0, 0], [6, 0], [2, 4]]} />
    <GeoSegment from={[2, 4]} to={[2, 0]} dashed />
    <GeoAngle vertex={[2, 0]} rayA={[6, 0]} rayB={[2, 4]} isRightAngle />
    <GeoPoint at={[2, 4]} label="A" labelAngleDeg={90} />
  </GeometryCanvas>
);`,
    props: [
      {name: 'xDomain', type: '[number, number]', defaultValue: 'required', description: 'Horizontal math domain (locked 1:1 with yDomain).'},
      {name: 'yDomain', type: '[number, number]', defaultValue: 'required', description: 'Vertical math domain.'},
      {name: 'showGrid', type: 'boolean', defaultValue: 'false', description: 'Optional background coordinate grid.'},
      {name: 'showAxes', type: 'boolean', defaultValue: 'false', description: 'Optional Ox/Oy axes for Oxy analytic geometry.'},
    ],
  },
  {
    id: 'math-geo-point',
    libraryId: 'math',
    libraryLabel: 'Math & Coordinates',
    packageName: '@lib/math',
    name: 'GeoPoint',
    filePath: 'src/libs/math/GeoPoint.tsx',
    summary: 'Euclidean point vertex with polar-angle LaTeX label offset inside GeometryCanvas.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: GeometryCanvasDemo,
    usageCode: `<GeoPoint at={[2, 4]} label="A" labelAngleDeg={90} labelDistance={26} />`,
    props: [
      {name: 'at', type: '[number, number]', defaultValue: 'required', description: 'Point coordinates inside GeometryCanvas.'},
      {name: 'label', type: 'string', defaultValue: 'undefined', description: 'LaTeX point label.'},
      {name: 'labelAngleDeg', type: 'number', defaultValue: '45', description: 'Polar angle in degrees to offset label away from edges.'},
      {name: 'filled', type: 'boolean', defaultValue: 'true', description: 'Solid or hollow point marker.'},
    ],
  },
  {
    id: 'math-geo-segment',
    libraryId: 'math',
    libraryLabel: 'Math & Coordinates',
    packageName: '@lib/math',
    name: 'GeoSegment',
    filePath: 'src/libs/math/GeoSegment.tsx',
    summary: 'Animated line segment supporting dashed construction lines and equal-length tick marks (|, ||, |||).',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: GeoAngleDemo,
    usageCode: `<GeoSegment from={[0, 0]} to={[2.5, 3.8]} equalMarks={2} dashed={false} />`,
    props: [
      {name: 'from', type: '[number, number]', defaultValue: 'required', description: 'Start coordinates.'},
      {name: 'to', type: '[number, number]', defaultValue: 'required', description: 'End coordinates.'},
      {name: 'equalMarks', type: '1 | 2 | 3', defaultValue: 'undefined', description: 'Congruence tick marks at midpoint.'},
      {name: 'dashed', type: 'boolean', defaultValue: 'false', description: 'Render dashed auxiliary construction segment.'},
    ],
  },
  {
    id: 'math-geo-line',
    libraryId: 'math',
    libraryLabel: 'Math & Coordinates',
    packageName: '@lib/math',
    name: 'GeoLine',
    filePath: 'src/libs/math/GeoLine.tsx',
    summary: 'Infinite line or ray clipped cleanly to GeometryCanvas bounds (altitudes, medians, tangents).',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: GeoCircleDemo,
    usageCode: `<GeoLine through={[[1.56, 2.08], [3.64, 0.52]]} mode="line" label="d" />`,
    props: [
      {name: 'through', type: '[[number, number], [number, number]]', defaultValue: 'required', description: 'Two distinct points defining the line or ray.'},
      {name: 'mode', type: "'line' | 'ray'", defaultValue: "'line'", description: 'Infinite line in both directions or ray starting at through[0].'},
      {name: 'dashed', type: 'boolean', defaultValue: 'false', description: 'Dashed auxiliary line style.'},
    ],
  },
  {
    id: 'math-geo-polygon',
    libraryId: 'math',
    libraryLabel: 'Math & Coordinates',
    packageName: '@lib/math',
    name: 'GeoPolygon',
    filePath: 'src/libs/math/GeoPolygon.tsx',
    summary: 'Draws triangles, cyclic quadrilaterals, and arbitrary polygons with stroke reveal and interior shading.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: GeometryCanvasDemo,
    usageCode: `<GeoPolygon points={[[0, 0], [6, 0], [2, 4]]} showFill />`,
    props: [
      {name: 'points', type: 'Array<[number, number]>', defaultValue: 'required', description: 'Ordered vertices of the polygon.'},
      {name: 'showFill', type: 'boolean', defaultValue: 'true', description: 'Fade in translucent interior fill.'},
      {name: 'durationFrames', type: 'number', defaultValue: '32', description: 'Perimeter stroke reveal duration.'},
    ],
  },
  {
    id: 'math-geo-circle',
    libraryId: 'math',
    libraryLabel: 'Math & Coordinates',
    packageName: '@lib/math',
    name: 'GeoCircle',
    filePath: 'src/libs/math/GeoCircle.tsx',
    summary: 'Compass-animated circle or circular arc inside GeometryCanvas with optional center dot and label.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: GeoCircleDemo,
    usageCode: `<GeoCircle center={[0, 0]} radius={2.6} showCenter label="(O; R)" />`,
    props: [
      {name: 'center', type: '[number, number]', defaultValue: 'required', description: 'Center coordinates (a, b).'},
      {name: 'radius', type: 'number', defaultValue: 'required', description: 'Radius in math units.'},
      {name: 'startAngleDeg', type: 'number', defaultValue: '0', description: 'Start angle in degrees.'},
      {name: 'endAngleDeg', type: 'number', defaultValue: '360', description: 'End angle in degrees (use < 360 for arcs).'},
    ],
  },
  {
    id: 'math-geo-angle',
    libraryId: 'math',
    libraryLabel: 'Math & Coordinates',
    packageName: '@lib/math',
    name: 'GeoAngle',
    filePath: 'src/libs/math/GeoAngle.tsx',
    summary: 'Draws right-angle squares or single/multi-arc angle markers with bisector LaTeX labels.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: GeoAngleDemo,
    usageCode: `<GeoAngle vertex={[0, 0]} rayA={[5, 0]} rayB={[2.5, 3.8]} arcs={1} label="\\widehat{B}" />`,
    props: [
      {name: 'vertex', type: '[number, number]', defaultValue: 'required', description: 'Angle vertex coordinates.'},
      {name: 'rayA', type: '[number, number]', defaultValue: 'required', description: 'Point on first ray.'},
      {name: 'rayB', type: '[number, number]', defaultValue: 'required', description: 'Point on second ray.'},
      {name: 'isRightAngle', type: 'boolean', defaultValue: 'false', description: 'Render perpendicular square symbol.'},
      {name: 'arcs', type: '1 | 2 | 3', defaultValue: '1', description: 'Number of concentric congruence arcs.'},
    ],
  },
  {
    id: 'math-probability-tree',
    libraryId: 'math',
    libraryLabel: 'Math & Coordinates',
    packageName: '@lib/math',
    name: 'ProbabilityTree',
    filePath: 'src/libs/math/ProbabilityTree.tsx',
    summary: 'Level-animated probability tree (Cây xác suất) for conditional probability and Bayes theorem lessons.',
    durationInFrames: 100,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: ProbabilityTreeDemo,
    usageCode: `import {ProbabilityTree} from '@lib/math';

export const Example = () => (
  <ProbabilityTree
    branches={[
      {
        id: 'A',
        label: 'A',
        edgeLabel: '0{,}6',
        highlight: true,
        children: [
          {id: 'AB', label: 'B', edgeLabel: '0{,}8', terminalLabel: 'P(A\\\\cap B) = 0{,}48', highlight: true},
          {id: 'ABc', label: '\\\\overline{B}', edgeLabel: '0{,}2'},
        ],
      },
    ]}
  />
);`,
    props: [
      {name: 'branches', type: 'ProbabilityNode[]', defaultValue: 'required', description: 'Recursive tree nodes with edgeLabel, terminalLabel, and highlight.'},
      {name: 'rootLabel', type: 'string', defaultValue: "'\\\\Omega'", description: 'LaTeX label inside the root node.'},
      {name: 'orientation', type: "'horizontal' | 'vertical'", defaultValue: "'horizontal'", description: 'Tree growth direction.'},
      {name: 'levelStaggerFrames', type: 'number', defaultValue: '20', description: 'Frame stagger between tree depth levels.'},
    ],
  },
  {
    id: 'math-space-3d-canvas',
    libraryId: 'math',
    libraryLabel: 'Math & Coordinates',
    packageName: '@lib/math',
    name: 'Space3DCanvas',
    filePath: 'src/libs/math/Space3DCanvas.tsx',
    summary: 'Pure inline-SVG 3D projection stage supporting Vietnamese textbook Cavalier oblique and animated Orbit perspective.',
    durationInFrames: 72,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: Space3DCanvasDemo,
    usageCode: `import {Polyhedron3D, Space3DCanvas} from '@lib/math';

export const Example = () => (
  <Space3DCanvas projection="cavalier" scale={96}>
    <Polyhedron3D preset="pyramid-quad" params={{a: 2.8, b: 3.4, h: 3.4, apexAt: 'A'}} />
  </Space3DCanvas>
);`,
    props: [
      {name: 'projection', type: "'cavalier' | 'orbit'", defaultValue: "'cavalier'", description: 'Textbook oblique or yaw/pitch orbit camera.'},
      {name: 'cavalierAngleDeg', type: 'number', defaultValue: '135', description: 'Receding x-axis angle in Cavalier mode.'},
      {name: 'yawDeg / pitchDeg', type: 'number', defaultValue: '32 / 22', description: 'Camera rotation angles in Orbit mode.'},
      {name: 'scale', type: 'number', defaultValue: '92', description: 'Pixels per 3D unit.'},
    ],
  },
  {
    id: 'math-polyhedron-3d',
    libraryId: 'math',
    libraryLabel: 'Math & Coordinates',
    packageName: '@lib/math',
    name: 'Polyhedron3D',
    filePath: 'src/libs/math/Polyhedron3D.tsx',
    summary: '3D polyhedron with textbook presets (pyramid-quad, pyramid-tri, prism-tri, box) and automatic dashed hidden-edge detection.',
    durationInFrames: 72,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: Polyhedron3DDemo,
    usageCode: `import {Polyhedron3D, Space3DCanvas} from '@lib/math';

export const Example = () => (
  <Space3DCanvas>
    <Polyhedron3D preset="prism-tri" params={{a: 2.8, b: 3.4, h: 3.2}} />
  </Space3DCanvas>
);`,
    props: [
      {name: 'preset', type: "'pyramid-quad' | 'pyramid-tri' | 'prism-tri' | 'box'", defaultValue: "'pyramid-quad'", description: 'Built-in standard Vietnamese 3D solid.'},
      {name: 'params', type: '{ a?; b?; h?; apexAt? }', defaultValue: 'undefined', description: 'Dimensions and apex placement (center or vertex A).'},
      {name: 'hiddenEdges', type: 'Array<[string, string]>', defaultValue: 'auto', description: 'Optional manual override for dashed hidden edges.'},
      {name: 'showLabels', type: 'boolean', defaultValue: 'true', description: 'Display LaTeX vertex labels.'},
    ],
  },
  {
    id: 'math-space-segment',
    libraryId: 'math',
    libraryLabel: 'Math & Coordinates',
    packageName: '@lib/math',
    name: 'SpaceSegment',
    filePath: 'src/libs/math/SpaceSegment.tsx',
    summary: '3D solid, dashed, or altitude line segment with optional projected parallelogram right-angle symbol.',
    durationInFrames: 80,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: SpaceSegmentDemo,
    usageCode: `import {Polyhedron3D, Space3DCanvas, SpaceSegment} from '@lib/math';

export const Example = () => (
  <Space3DCanvas>
    <Polyhedron3D preset="pyramid-quad" params={{apexAt: 'A'}} />
    <SpaceSegment
      from={[1.4, -1.7, 3.4]}
      to={[1.4, -1.7, 0]}
      kind="altitude"
      showRightAngle
      rightAngleRef={[1.4, 1.7, 0]}
      label="SA \\perp (ABCD)"
    />
  </Space3DCanvas>
);`,
    props: [
      {name: 'from / to', type: 'Point3D | [number, number, number]', defaultValue: 'required', description: '3D endpoint coordinates.'},
      {name: 'kind', type: "'solid' | 'dashed' | 'altitude'", defaultValue: "'solid'", description: 'Line styling semantic preset.'},
      {name: 'showRightAngle', type: 'boolean', defaultValue: 'false', description: 'Draw projected 3D right-angle parallelogram at `to`.'},
      {name: 'rightAngleRef', type: 'Point3D | [number, number, number]', defaultValue: 'undefined', description: 'Second direction point defining the perpendicular plane direction.'},
    ],
  },
  {
    id: 'math-space-plane-slice',
    libraryId: 'math',
    libraryLabel: 'Math & Coordinates',
    packageName: '@lib/math',
    name: 'SpacePlaneSlice',
    filePath: 'src/libs/math/SpacePlaneSlice.tsx',
    summary: 'Translucent cross-section polygon (Thiết diện) inside Space3DCanvas with boundary outline and LaTeX label.',
    durationInFrames: 78,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: SpacePlaneSliceDemo,
    usageCode: `import {Polyhedron3D, Space3DCanvas, SpacePlaneSlice} from '@lib/math';

export const Example = () => (
  <Space3DCanvas>
    <Polyhedron3D preset="pyramid-quad" />
    <SpacePlaneSlice
      points={[[0.7, -0.85, 1.75], [0.7, 0.85, 1.75], [-0.7, 0.85, 1.75], [-0.7, -0.85, 1.75]]}
      label="(P)"
    />
  </Space3DCanvas>
);`,
    props: [
      {name: 'points', type: 'Array<Point3D | [number, number, number]>', defaultValue: 'required', description: 'Ordered 3D vertices of the cross-section polygon.'},
      {name: 'dashedBorder', type: 'boolean', defaultValue: 'false', description: 'Render cross-section boundary dashed.'},
      {name: 'label', type: 'string', defaultValue: 'undefined', description: 'LaTeX plane label placed at centroid.'},
    ],
  },
  {
    id: 'math-dihedral-angle-marker',
    libraryId: 'math',
    libraryLabel: 'Math & Coordinates',
    packageName: '@lib/math',
    name: 'DihedralAngleMarker',
    filePath: 'src/libs/math/DihedralAngleMarker.tsx',
    summary: '3D spherical-arc angle marker for dihedral plane angles (Góc phẳng nhị diện) and line-plane angles.',
    durationInFrames: 84,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: DihedralAngleMarkerDemo,
    usageCode: `import {DihedralAngleMarker, Polyhedron3D, Space3DCanvas} from '@lib/math';

export const Example = () => (
  <Space3DCanvas>
    <Polyhedron3D preset="pyramid-quad" params={{apexAt: 'A'}} />
    <DihedralAngleMarker
      apex={[1.4, 1.7, 0]}
      ray1={[1.4, -1.7, 0]}
      ray2={[1.4, -1.7, 3.4]}
      label="\\varphi"
    />
  </Space3DCanvas>
);`,
    props: [
      {name: 'apex', type: 'Point3D | [number, number, number]', defaultValue: 'required', description: 'Vertex on the dihedral edge.'},
      {name: 'ray1 / ray2', type: 'Point3D | [number, number, number]', defaultValue: 'required', description: 'Points along the two perpendicular rays.'},
      {name: 'radius', type: 'number', defaultValue: '0.72', description: 'Arc radius in 3D units.'},
      {name: 'label', type: 'string', defaultValue: "'\\\\varphi'", description: 'LaTeX angle label.'},
    ],
  },
  {
    id: 'math-oxyz-axes',
    libraryId: 'math',
    libraryLabel: 'Math & Coordinates',
    packageName: '@lib/math',
    name: 'OxyzAxes',
    filePath: 'src/libs/math/OxyzAxes.tsx',
    summary: 'Cartesian 3D coordinate axes Ox, Oy, Oz with optional unit vectors i, j, k and orbit camera rotation.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: OxyzAxesDemo,
    usageCode: `import {OxyzAxes, Space3DCanvas} from '@lib/math';

export const Example = () => (
  <Space3DCanvas projection="orbit" yawDeg={36} pitchDeg={22}>
    <OxyzAxes axisLength={3.1} showUnitVectors showNegativeAxes />
  </Space3DCanvas>
);`,
    props: [
      {name: 'axisLength', type: 'number', defaultValue: '3.2', description: 'Length of positive Ox, Oy, Oz axes in 3D units.'},
      {name: 'showUnitVectors', type: 'boolean', defaultValue: 'false', description: 'Render unit basis vectors i, j, k.'},
      {name: 'showNegativeAxes', type: 'boolean', defaultValue: 'false', description: 'Draw dashed negative ray extensions.'},
    ],
  },
  {
    id: 'math-riemann-sum',
    libraryId: 'math',
    libraryLabel: 'Math & Coordinates',
    packageName: '@lib/math',
    name: 'RiemannSum',
    filePath: 'src/libs/math/RiemannSum.tsx',
    summary: 'Left, right, midpoint, and trapezoid Riemann sums with optional multi-stage subdivision convergence.',
    durationInFrames: 110,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: RiemannSumDemo,
    usageCode: `import {AnimatedCurve, CoordinatePlane, RiemannSum} from '@lib/math';

export const Example = () => (
  <CoordinatePlane xDomain={[-0.4, 2.6]} yDomain={[-0.5, 4.8]}>
    <RiemannSum fn={(x) => x * x} fromX={0} toX={2} subdivisions={[4, 8, 16, 32]} method="midpoint" />
    <AnimatedCurve fn={(x) => x * x} fromX={0} toX={2.3} />
  </CoordinatePlane>
);`,
    props: [
      {name: 'fn', type: '(x: number) => number', defaultValue: 'required', description: 'Integrand function y = f(x).'},
      {name: 'fromX / toX', type: 'number', defaultValue: 'required', description: 'Integration interval endpoints.'},
      {name: 'subdivisions', type: 'number | number[]', defaultValue: '8', description: 'Fixed n or animated progression array e.g. [4, 8, 16, 32].'},
      {name: 'method', type: "'left' | 'right' | 'midpoint' | 'trapezoid'", defaultValue: "'left'", description: 'Quadrature rule.'},
    ],
  },
  {
    id: 'math-cobweb-plot',
    libraryId: 'math',
    libraryLabel: 'Math & Coordinates',
    packageName: '@lib/math',
    name: 'CobwebPlot',
    filePath: 'src/libs/math/CobwebPlot.tsx',
    summary: 'Animated cobweb staircase diagram (Đồ thị mạng nhện) for recursive sequences u_{n+1} = f(u_n) on CoordinatePlane.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: CobwebPlotDemo,
    usageCode: `import {AnimatedCurve, CobwebPlot, CoordinatePlane} from '@lib/math';

export const Example = () => (
  <CoordinatePlane xDomain={[-0.4, 3.2]} yDomain={[-0.4, 3.2]} aspectRatio="equal">
    <AnimatedCurve fn={(x) => Math.sqrt(2 + x)} fromX={-1.5} toX={3.1} />
    <CobwebPlot fn={(x) => Math.sqrt(2 + x)} u0={0.3} steps={5} />
  </CoordinatePlane>
);`,
    props: [
      {name: 'fn', type: '(x: number) => number', defaultValue: 'required', description: 'Recurrence function f in u_{n+1} = f(u_n).'},
      {name: 'u0', type: 'number', defaultValue: 'required', description: 'Initial sequence term u_0.'},
      {name: 'steps', type: 'number', defaultValue: '6', description: 'Number of cobweb iterations.'},
      {name: 'showDiagonal', type: 'boolean', defaultValue: 'true', description: 'Draw dashed reference line y = x.'},
    ],
  },
  {
    id: 'math-venn-diagram',
    libraryId: 'math',
    libraryLabel: 'Math & Coordinates',
    packageName: '@lib/math',
    name: 'VennDiagram',
    filePath: 'src/libs/math/VennDiagram.tsx',
    summary: '2-set or 3-set Venn diagram with exact SVG clip/mask operation highlighting and inclusion-exclusion cardinality labels.',
    durationInFrames: 72,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: VennDiagramDemo,
    usageCode: `import {VennDiagram} from '@lib/math';

export const Example = () => (
  <VennDiagram
    sets={[{id: 'A', label: 'A'}, {id: 'B', label: 'B'}, {id: 'C', label: 'C'}]}
    highlightRegion="A_AND_B_AND_C"
    regionLabels={{onlyA: '12', onlyB: '15', center: '3'}}
  />
);`,
    props: [
      {name: 'sets', type: 'VennSetInput[]', defaultValue: 'required', description: 'Array of 2 or 3 set definitions ({ id, label, color? }).'},
      {name: 'highlightRegion', type: "'A' | 'B' | 'C' | 'A_AND_B' | 'A_OR_B' | 'A_MINUS_B' | 'B_MINUS_A' | 'A_AND_B_AND_C' | 'ALL'", defaultValue: 'undefined', description: 'Set expression region to highlight.'},
      {name: 'regionLabels', type: 'Record<string, string>', defaultValue: '{}', description: 'LaTeX labels for onlyA, onlyB, onlyC, AandB, BandC, CandA, center, outside.'},
    ],
  },
  {
    id: 'math-term-grouping',
    libraryId: 'math',
    libraryLabel: 'Math & Coordinates',
    packageName: '@lib/math',
    name: 'TermGrouping',
    filePath: 'src/libs/math/TermGrouping.tsx',
    summary: 'Curly-brace algebraic term grouping (Nhóm hạng tử / ghép cặp Cô-si) with Vietnamese explanatory notes and LaTeX bounds.',
    durationInFrames: 80,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: TermGroupingDemo,
    usageCode: `import {TermGrouping} from '@lib/math';

export const Example = () => (
  <TermGrouping
    groups={[
      {id: 'g1', latex: '(x - 1) + \\\\frac{4}{x - 1}', annotation: 'Cô-si:', annotationMath: '\\\\ge 4', highlight: true},
      {id: 'g2', operatorBefore: '+', latex: '1', annotation: 'Hằng số:', annotationMath: '= 1', position: 'top'},
    ]}
  />
);`,
    props: [
      {name: 'groups', type: 'TermGroupItem[]', defaultValue: 'required', description: 'Expression chunks with optional curly-brace annotation and annotationMath.'},
      {name: 'fontSize', type: 'number', defaultValue: '38', description: 'Base LaTeX font size.'},
      {name: 'staggerFrames', type: 'number', defaultValue: '20', description: 'Delay stagger per term group.'},
    ],
  },
  {
    id: 'math-solid-of-revolution',
    libraryId: 'math',
    libraryLabel: 'Math & Coordinates',
    packageName: '@lib/math',
    name: 'SolidOfRevolution',
    filePath: 'src/libs/math/SolidOfRevolution.tsx',
    summary: '2.5D solid of revolution around the x-axis (Khối tròn xoay) inside CoordinatePlane with cross-section ellipses and sweeping disk slice.',
    durationInFrames: 96,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: SolidOfRevolutionDemo,
    usageCode: `import {CoordinatePlane, SolidOfRevolution} from '@lib/math';

export const Example = () => (
  <CoordinatePlane xDomain={[-0.3, 2.5]} yDomain={[-2.2, 2.2]} aspectRatio="equal">
    <SolidOfRevolution
      fn={(x) => 0.4 + 0.55 * Math.sqrt(Math.max(0, x))}
      fromX={0}
      toX={2.1}
      sliceAtX={(p) => 0.35 + p * 1.4}
    />
  </CoordinatePlane>
);`,
    props: [
      {name: 'fn / lowerFn', type: '(x: number) => number', defaultValue: 'required / undefined', description: 'Outer and optional inner radius profile curves revolved around Ox.'},
      {name: 'fromX / toX', type: 'number', defaultValue: 'required', description: 'Interval bounds along Ox.'},
      {name: 'ringCount', type: 'number', defaultValue: '5', description: 'Number of 2.5D elliptical cross-section rings.'},
      {name: 'sliceAtX', type: 'number | ((p: number) => number)', defaultValue: 'undefined', description: 'Static or animated disk/washer slice coordinate.'},
    ],
  },
  {
    id: 'math-combinatorial-grid',
    libraryId: 'math',
    libraryLabel: 'Math & Coordinates',
    packageName: '@lib/math',
    name: 'CombinatorialGrid',
    filePath: 'src/libs/math/CombinatorialGrid.tsx',
    summary: 'Olympiad m×n combinatorial grid (Lưới tổ hợp / Bàn cờ) with checkerboard shading, cell highlights, and animated lattice paths.',
    durationInFrames: 100,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: CombinatorialGridDemo,
    usageCode: `import {CombinatorialGrid} from '@lib/math';

export const Example = () => (
  <CombinatorialGrid
    rows={4}
    cols={6}
    checkerboard
    highlightedCells={[{row: 0, col: 0, label: 'S'}, {row: 3, col: 5, label: 'T'}]}
    paths={[{points: [[0, 0], [2, 0], [2, 2], [6, 4]], label: '\\\\binom{10}{4}'}]}
  />
);`,
    props: [
      {name: 'rows / cols', type: 'number', defaultValue: 'required', description: 'Grid dimensions.'},
      {name: 'checkerboard', type: 'boolean', defaultValue: 'false', description: 'Alternate chessboard cell shading.'},
      {name: 'highlightedCells', type: 'GridCellHighlight[]', defaultValue: '[]', description: 'Cells to highlight with color and LaTeX labels.'},
      {name: 'paths', type: 'GridLatticePath[]', defaultValue: '[]', description: 'Animated lattice paths along [col, row] grid vertices.'},
    ],
  },
  {
    id: 'math-modular-circle',
    libraryId: 'math',
    libraryLabel: 'Math & Coordinates',
    packageName: '@lib/math',
    name: 'ModularCircle',
    filePath: 'src/libs/math/ModularCircle.tsx',
    summary: 'Modular arithmetic residue circle (Vòng tròn đồng dư) animating additive steps, multiplication tables, or multiplicative power cycles.',
    durationInFrames: 100,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: ModularCircleDemo,
    usageCode: `import {ModularCircle} from '@lib/math';

export const Example = () => (
  <ModularCircle
    modulus={7}
    stepMode="power"
    multiplier={3}
    startValue={1}
    centerLabel="\\\\mathrm{ord}_7(3) = 6"
    highlightResidues={[1]}
  />
);`,
    props: [
      {name: 'modulus', type: 'number', defaultValue: 'required', description: 'Number of residue classes 0..m-1.'},
      {name: 'stepMode', type: "'add' | 'multiply' | 'power' | 'custom'", defaultValue: "'power'", description: 'Rule generating transitions around the circle.'},
      {name: 'multiplier', type: 'number', defaultValue: '3', description: 'Step addend or base multiplier.'},
      {name: 'highlightResidues', type: 'number[]', defaultValue: '[]', description: 'Residue nodes highlighted on the ring.'},
    ],
  },
  {
    id: 'physics-stage',
    libraryId: 'physics',
    libraryLabel: 'Physics Simulation',
    packageName: '@lib/physics',
    name: 'PhysicsStage',
    filePath: 'src/libs/physics/PhysicsStage.tsx',
    summary: 'Meter-to-pixel simulation stage providing origin, nice-scaled grid, arrows, ground/wall hatching, and stage clipping.',
    durationInFrames: 60,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: PhysicsStageDemo,
    usageCode: `import {StageLayout} from '@lib/core';
import {PhysicsStage} from '@lib/physics';

export const Example = () => (
  <StageLayout>
    <PhysicsStage width={1080} height={680} pixelsPerMeter={110} origin={[220, 520]} showTicks groundY={0} />
  </StageLayout>
);`,
    props: [
      {name: 'pixelsPerMeter', type: 'number', defaultValue: '100', description: 'Conversion scale from meters to SVG pixels.'},
      {name: 'origin', type: '[number, number]', defaultValue: '[0.2w, 0.78h]', description: 'Origin pixel coordinates inside SVG.'},
      {name: 'showTicks / showArrows', type: 'boolean', defaultValue: 'false / true', description: 'Display niceTickValues axis tick numbers and axis arrowheads.'},
      {name: 'groundY / wallX', type: 'number', defaultValue: 'undefined', description: 'Render hatched textbook ground or vertical wall surface at coordinate.'},
      {name: 'clipStage', type: 'boolean', defaultValue: 'true', description: 'Clip child physics simulations to stage viewport bounds.'},
    ],
  },
  {
    id: 'physics-force-vector',
    libraryId: 'physics',
    libraryLabel: 'Physics Simulation',
    packageName: '@lib/physics',
    name: 'ForceVector',
    filePath: 'src/libs/physics/ForceVector.tsx',
    summary: 'Spring-animated force vector supporting moving origins, component decomposition, angle arcs, and LaTeX halos.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: ForceVectorDemo,
    usageCode: `import {ForceVector, PhysicsStage} from '@lib/physics';

export const Example = () => (
  <PhysicsStage width={1080} height={680} pixelsPerMeter={110}>
    <ForceVector
      origin={[0, 0]}
      fx={4.4}
      fy={2.8}
      showComponents
      showAngleArc
      angleLabel="\\theta"
      label="\\vec{F}"
    />
  </PhysicsStage>
);`,
    props: [
      {name: 'origin / originAt', type: '[number, number] / (t) => [number, number]', defaultValue: 'required', description: 'Static or time-varying force application point.'},
      {name: 'fx, fy / vectorAt', type: 'number / (t) => [number, number]', defaultValue: 'required', description: 'Static or dynamic force components in meters.'},
      {name: 'showComponents', type: 'boolean', defaultValue: 'false', description: 'Draw dashed Fx and Fy projections.'},
      {name: 'showAngleArc', type: 'boolean', defaultValue: 'false', description: 'Draw reference angle arc and angleLabel.'},
      {name: 'anchorMode', type: "'tail' | 'tip'", defaultValue: "'tail'", description: 'Pin arrow tail or tip at origin.'},
    ],
  },
  {
    id: 'physics-vector-sum-diagram',
    libraryId: 'physics',
    libraryLabel: 'Physics Simulation',
    packageName: '@lib/physics',
    name: 'VectorSumDiagram',
    filePath: 'src/libs/physics/VectorSumDiagram.tsx',
    summary: 'Animated parallelogram or tip-to-tail polygon force addition diagram (Tổng hợp lực) with dashed guides and resultant.',
    durationInFrames: 100,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: VectorSumDiagramDemo,
    usageCode: `import {PhysicsStage, VectorSumDiagram} from '@lib/physics';

export const Example = () => (
  <PhysicsStage width={1080} height={680} pixelsPerMeter={105} origin={[220, 520]}>
    <VectorSumDiagram
      origin={[0, 0]}
      vectors={[
        {id: 'f1', fx: 4.2, fy: 0.9, label: '\\\\vec{F}_1'},
        {id: 'f2', fx: 1.5, fy: 2.8, label: '\\\\vec{F}_2'},
      ]}
      resultantLabel="\\\\vec{F}_{hl}"
      mode="parallelogram"
    />
  </PhysicsStage>
);`,
    props: [
      {name: 'vectors', type: 'VectorSumItem[]', defaultValue: 'required', description: 'Array of force vectors { fx, fy, label?, color? }.'},
      {name: 'mode', type: "'parallelogram' | 'polygon'", defaultValue: "'parallelogram'", description: 'Parallelogram rule or sequential tip-to-tail polygon rule.'},
      {name: 'resultantLabel', type: 'string', defaultValue: "'\\vec{F}_{hl}'", description: 'LaTeX label for the net resultant force.'},
      {name: 'origin', type: '[number, number]', defaultValue: '[0, 0]', description: 'Application point in meters.'},
    ],
  },
  {
    id: 'physics-trajectory-motion',
    libraryId: 'physics',
    libraryLabel: 'Physics Simulation',
    packageName: '@lib/physics',
    name: 'TrajectoryMotion',
    filePath: 'src/libs/physics/TrajectoryMotion.tsx',
    summary: 'Deterministic kinematics motion r(t) with tangent velocity v(t), acceleration a(t), strobe snapshots, and Ox/Oy projections.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: TrajectoryMotionDemo,
    usageCode: `import {PhysicsStage, TrajectoryMotion} from '@lib/physics';

export const Example = () => (
  <PhysicsStage width={1080} height={680} pixelsPerMeter={130} timeScale={0.5} groundY={0}>
    <TrajectoryMotion
      positionAt={(t) => [3.4 * t, 6.2 * t - 0.5 * 9.81 * t * t]}
      maxTimeSec={1.26}
      showVelocity
      showAcceleration
      strobeInterval={0.22}
      showProjections
    />
  </PhysicsStage>
);`,
    props: [
      {name: 'positionAt', type: '(t: number) => [number, number]', defaultValue: 'required', description: 'Pure position function in meters at time t.'},
      {name: 'maxTimeSec', type: 'number', defaultValue: '3', description: 'Duration of motion in physical seconds (replaces deprecated maxTime).'},
      {name: 'showVelocity / showAcceleration', type: 'boolean', defaultValue: 'false', description: 'Draw live tangent v(t) and a(t) vectors attached to projectile.'},
      {name: 'strobeInterval', type: 'number', defaultValue: 'undefined', description: 'Seconds between stroboscopic snapshots along trajectory.'},
      {name: 'showProjections', type: 'boolean', defaultValue: 'false', description: 'Project live point onto Ox and Oy axes.'},
    ],
  },
  {
    id: 'physics-inclined-plane-rig',
    libraryId: 'physics',
    libraryLabel: 'Physics Simulation',
    packageName: '@lib/physics',
    name: 'InclinedPlaneRig',
    filePath: 'src/libs/physics/InclinedPlaneRig.tsx',
    summary: 'Inclined plane (Mặt phẳng nghiêng) with automatic force decomposition P, Px, Py, N, friction Fms, and optional top pulley.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: InclinedPlaneRigDemo,
    usageCode: `import {InclinedPlaneRig} from '@lib/physics';

export const Example = () => (
  <InclinedPlaneRig
    angleDeg={30}
    massPosition={0.55}
    blockLabel="m_1"
    frictionCoeff={0.22}
    pulleyAtTop
    hangingMassLabel="m_2"
    showForceDiagram
  />
);`,
    props: [
      {name: 'angleDeg', type: 'number', defaultValue: 'required', description: 'Incline slope angle in degrees (8..72).'},
      {name: 'massPosition', type: 'number | ((t: number) => number)', defaultValue: '0.56', description: 'Normalized position (0..1) up the slope.'},
      {name: 'showForceDiagram', type: 'boolean', defaultValue: 'true', description: 'Draw P, Px, Py, N (and Fms / T if enabled).'},
      {name: 'frictionCoeff', type: 'number', defaultValue: 'undefined', description: 'Friction coefficient mu displaying F_ms.'},
      {name: 'pulleyAtTop', type: 'boolean', defaultValue: 'false', description: 'Attach pulley at top vertex with hanging mass and tension T.'},
    ],
  },
  {
    id: 'physics-spring-oscillator',
    libraryId: 'physics',
    libraryLabel: 'Physics Simulation',
    packageName: '@lib/physics',
    name: 'SpringOscillator',
    filePath: 'src/libs/physics/SpringOscillator.tsx',
    summary: 'Harmonic spring-mass oscillator supporting horizontal, vertical, and arbitrary incline angles with restoring force/velocity vectors.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: SpringOscillatorDemo,
    usageCode: `import {PhysicsStage, SpringOscillator} from '@lib/physics';

export const Example = () => (
  <PhysicsStage width={1080} height={640} origin={[180, 320]} showAxes={false}>
    <SpringOscillator anchor={[0, 0]} restLength={3.8} amplitude={1.2} omega={4.2} showVectors massLabel="m" />
  </PhysicsStage>
);`,
    props: [
      {name: 'anchor', type: '[number, number]', defaultValue: 'required', description: 'Wall attachment coordinates in meters.'},
      {name: 'restLength / amplitude / omega', type: 'number', defaultValue: 'required', description: 'Equilibrium length, amplitude, and angular frequency.'},
      {name: 'angleDeg', type: 'number', defaultValue: 'undefined', description: 'Optional arbitrary axis angle in degrees (e.g. 30 for incline).'},
      {name: 'equilibriumOffset', type: 'number', defaultValue: '0', description: 'Static elongation delta l_0 marking unstretched position l_0.'},
      {name: 'showVectors', type: 'boolean', defaultValue: 'false', description: 'Display restoring force F_kv and velocity v vectors.'},
    ],
  },
  {
    id: 'physics-pendulum-rig',
    libraryId: 'physics',
    libraryLabel: 'Physics Simulation',
    packageName: '@lib/physics',
    name: 'PendulumRig',
    filePath: 'src/libs/physics/PendulumRig.tsx',
    summary: 'Simple pendulum supporting pegged obstruction (Con lắc vướng đinh) and live tension T & weight P vectors.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: PendulumRigDemo,
    usageCode: `import {PendulumRig, PhysicsStage} from '@lib/physics';

export const Example = () => (
  <PhysicsStage width={1080} height={680} origin={[540, 110]} showAxes={false}>
    <PendulumRig pivot={[0, 0]} length={3.3} pegDistanceBelowPivot={1.75} maxAngleRad={0.44} omega={3.4} showForces />
  </PhysicsStage>
);`,
    props: [
      {name: 'pivot', type: '[number, number]', defaultValue: 'required', description: 'Pivot coordinates in meters.'},
      {name: 'length', type: 'number', defaultValue: 'required', description: 'String length in meters.'},
      {name: 'pegDistanceBelowPivot', type: 'number', defaultValue: 'undefined', description: 'Optional peg distance below pivot catching string on negative swing.'},
      {name: 'showForces', type: 'boolean', defaultValue: 'false', description: 'Render dynamic gravity P and tension T vectors on bob.'},
      {name: 'angleLabel', type: 'string', defaultValue: "'\\theta(t)'", description: 'LaTeX angle label.'},
    ],
  },
  {
    id: 'physics-phasor-diagram',
    libraryId: 'physics',
    libraryLabel: 'Physics Simulation',
    packageName: '@lib/physics',
    name: 'PhasorDiagram',
    filePath: 'src/libs/physics/PhasorDiagram.tsx',
    summary: 'Fresnel trigonometric phasor circle (Vòng tròn pha) with rotating vectors, resultant sum, shaded angular sector, and Ox projection.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: PhasorDiagramDemo,
    usageCode: `import {PhasorDiagram} from '@lib/physics';

export const Example = () => (
  <PhasorDiagram
    showResultant
    highlightSector={[0, Math.PI / 3]}
    phasors={[
      {id: 'x1', amplitude: 3, omega: Math.PI * 0.7, phase0: Math.PI / 6, label: 'x_1'},
      {id: 'x2', amplitude: 2.2, omega: Math.PI * 0.7, phase0: -Math.PI / 3, label: 'x_2'},
    ]}
  />
);`,
    props: [
      {name: 'phasors', type: 'PhasorVector[]', defaultValue: 'required', description: 'List of rotating phasors { id, amplitude, omega, phase0, label?, color? }.'},
      {name: 'showResultant', type: 'boolean', defaultValue: 'false', description: 'Compute and display parallelogram resultant phasor.'},
      {name: 'showProjectionAxis', type: 'boolean', defaultValue: 'true', description: 'Drop dashed perpendiculars onto horizontal Ox axis.'},
      {name: 'highlightSector', type: '[number, number]', defaultValue: 'undefined', description: 'Shade angular interval [phi1, phi2] in radians.'},
    ],
  },
  {
    id: 'physics-energy-bar-gauge',
    libraryId: 'physics',
    libraryLabel: 'Physics Simulation',
    packageName: '@lib/physics',
    name: 'EnergyBarGauge',
    filePath: 'src/libs/physics/EnergyBarGauge.tsx',
    summary: 'Real-time mechanical energy bar gauge displaying kinetic (W_đ), potential (W_t), and total mechanical energy (W).',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: EnergyBarGaugeDemo,
    usageCode: `import {EnergyBarGauge, PhysicsStage, SpringOscillator} from '@lib/physics';

export const Example = () => (
  <PhysicsStage width={1080} height={640} origin={[120, 320]} showAxes={false}>
    <SpringOscillator anchor={[0, 0]} restLength={3.2} amplitude={1.1} omega={Math.PI} showVectors />
    <EnergyBarGauge omega={Math.PI} amplitude={1.1} x={760} y={190} />
  </PhysicsStage>
);`,
    props: [
      {name: 'omega / amplitude / phase', type: 'number', defaultValue: 'Math.PI / 1 / 0', description: 'Simple harmonic oscillator parameters for automatic W_đ and W_t.'},
      {name: 'kineticFn / potentialFn', type: '(t: number) => number', defaultValue: 'undefined', description: 'Optional custom energy functions overriding SHM defaults.'},
      {name: 'x / y', type: 'number', defaultValue: '0', description: 'SVG offset coordinates when placed inside PhysicsStage.'},
      {name: 'title', type: 'string', defaultValue: "'Cơ năng'", description: 'Header text above bar gauge.'},
    ],
  },
  {
    id: 'physics-wave-visualizer',
    libraryId: 'physics',
    libraryLabel: 'Physics Simulation',
    packageName: '@lib/physics',
    name: 'WaveVisualizer',
    filePath: 'src/libs/physics/WaveVisualizer.tsx',
    summary: 'Traveling transverse wave y(x, t) = A sin(kx - omega t) with oscillating medium particles.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: WaveVisualizerDemo,
    usageCode: `import {PhysicsStage, WaveVisualizer} from '@lib/physics';

export const Example = () => (
  <PhysicsStage width={1080} height={680} origin={[120, 340]} showAxes={false}>
    <WaveVisualizer
      amplitude={1.35}
      wavelength={3.2}
      frequency={0.8}
      xRange={[0, 8.4]}
      label="y(x,t) = A\\sin(kx - \\omega t)"
    />
  </PhysicsStage>
);`,
    props: [
      {name: 'amplitude', type: 'number', defaultValue: 'required', description: 'Wave amplitude A in meters.'},
      {name: 'wavelength', type: 'number', defaultValue: 'required', description: 'Spatial wavelength in meters.'},
      {name: 'frequency', type: 'number', defaultValue: 'required', description: 'Temporal frequency in Hz.'},
      {name: 'xRange', type: '[number, number]', defaultValue: 'required', description: 'Horizontal span [minX, maxX] in meters.'},
      {name: 'showParticles', type: 'boolean', defaultValue: 'true', description: 'Render medium particles oscillating vertically.'},
    ],
  },
  {
    id: 'physics-standing-wave',
    libraryId: 'physics',
    libraryLabel: 'Physics Simulation',
    packageName: '@lib/physics',
    name: 'StandingWave',
    filePath: 'src/libs/physics/StandingWave.tsx',
    summary: 'Standing wave (Sóng dừng) supporting fixed-fixed & fixed-free boundaries, amplitude envelope, nodes, antinodes, and lambda/2 markers.',
    durationInFrames: 100,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: StandingWaveDemo,
    usageCode: `import {StandingWave} from '@lib/physics';

export const Example = () => (
  <StandingWave
    boundary="fixed-fixed"
    harmonics={3}
    amplitude={1.25}
    omega={4.2}
    length={8.4}
    label="\\ell = 3\\frac{\\lambda}{2}"
  />
);`,
    props: [
      {name: 'boundary', type: "'fixed-fixed' | 'fixed-free'", defaultValue: "'fixed-fixed'", description: 'Two clamped ends vs one clamped + one free ring end.'},
      {name: 'harmonics', type: 'number', defaultValue: '3', description: 'Harmonic order k (loops for fixed-fixed, (2k-1) quarter-waves for fixed-free).'},
      {name: 'showEnvelope / showNodes', type: 'boolean', defaultValue: 'true', description: 'Display dashed amplitude envelope and Node (N) / Antinode (B) markers.'},
      {name: 'showWavelengthMarkers', type: 'boolean', defaultValue: 'true', description: 'Annotate lambda/2 or lambda/4 bracket.'},
    ],
  },
  {
    id: 'physics-wave-interference-2d',
    libraryId: 'physics',
    libraryLabel: 'Physics Simulation',
    packageName: '@lib/physics',
    name: 'WaveInterference2D',
    filePath: 'src/libs/physics/WaveInterference2D.tsx',
    summary: '2D two-source interference (Giao thoa sóng S1, S2) with concentric wavefronts, constructive/destructive hyperbolas, and probe point M.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: WaveInterference2DDemo,
    usageCode: `import {WaveInterference2D} from '@lib/physics';

export const Example = () => (
  <WaveInterference2D
    sourceDistance={4.4}
    wavelength={1.0}
    frequency={0.75}
    probePoint={[1.05, 1.9]}
    probeLabel="M"
  />
);`,
    props: [
      {name: 'sourceDistance', type: 'number', defaultValue: '4.4', description: 'Separation between coherent sources S1 and S2 in meters.'},
      {name: 'wavelength / frequency', type: 'number', defaultValue: '1.0 / 0.75', description: 'Wavelength and source oscillation frequency.'},
      {name: 'phaseDiffRad', type: 'number', defaultValue: '0', description: 'Initial phase difference delta phi between S2 and S1.'},
      {name: 'probePoint', type: '[number, number]', defaultValue: 'undefined', description: 'Optional observation point M showing path lengths d1 and d2.'},
    ],
  },
  {
    id: 'physics-electric-circuit',
    libraryId: 'physics',
    libraryLabel: 'Physics Simulation',
    packageName: '@lib/physics',
    name: 'ElectricCircuit',
    filePath: 'src/libs/physics/ElectricCircuit.tsx',
    summary: 'Animated IEC/VN schematic circuit supporting batteries, AC sources, RLC components, meters, glowing bulbs, and timed switches.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: ElectricCircuitDemo,
    usageCode: `import {ElectricCircuit} from '@lib/physics';

export const Example = () => (
  <ElectricCircuit
    branches={[
      {id: 'src', from: [0, 0], to: [0, 2], type: 'battery', label: '(E, r)', current: (t) => (t > 0.6 ? 1.2 : 0)},
      {id: 'sw', from: [0, 2], to: [2, 2], type: 'switch', label: 'K', switchClosed: (t) => t > 0.6},
      {id: 'bulb', from: [2, 2], to: [2, 0], type: 'bulb', label: '\\\\text{Đ}', current: (t) => (t > 0.6 ? 1.2 : 0)},
      {id: 'res', from: [2, 0], to: [0, 0], type: 'resistor', label: 'R', current: (t) => (t > 0.6 ? 1.2 : 0)},
    ]}
  />
);`,
    props: [
      {name: 'branches', type: 'CircuitBranch[]', defaultValue: 'required', description: 'Graph branches with from/to coordinates, element type, label, and optional dynamic current/switch state.'},
      {name: 'resistorStyle', type: "'iec' | 'zigzag'", defaultValue: "'iec'", description: 'Rectangular IEC/SGK resistor or zig-zag resistor symbol.'},
      {name: 'showChargeFlow', type: 'boolean', defaultValue: 'true', description: 'Animate moving charge dots when current != 0.'},
      {name: 'showJunctions', type: 'boolean', defaultValue: 'true', description: 'Render solder dots at nodes with >= 3 connected branches.'},
    ],
  },
  {
    id: 'physics-rlc-phasor',
    libraryId: 'physics',
    libraryLabel: 'Physics Simulation',
    packageName: '@lib/physics',
    name: 'RlcPhasor',
    filePath: 'src/libs/physics/RlcPhasor.tsx',
    summary: 'AC RLC voltage phasor diagram (Giản đồ vector xoay chiều) with origin or polygon modes, phase angle phi, and resonance detection.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: RlcPhasorDemo,
    usageCode: `import {RlcPhasor} from '@lib/physics';

export const Example = () => (
  <RlcPhasor
    ur={110}
    ul={95}
    uc={(t) => Math.max(40, 165 - 35 * t)}
    mode="origin"
    scalePxPerUnit={1.75}
  />
);`,
    props: [
      {name: 'ur / ul / uc', type: 'number | ((t: number) => number)', defaultValue: 'required', description: 'Static or time-varying RMS voltages U_R, U_L, U_C.'},
      {name: 'mode', type: "'origin' | 'polygon'", defaultValue: "'origin'", description: 'Draw component phasors from origin O or tip-to-tail polygon.'},
      {name: 'showResonanceBadge', type: 'boolean', defaultValue: 'true', description: 'Highlight when U_L == U_C (resonance).' },
      {name: 'scalePxPerUnit', type: 'number', defaultValue: '2.4', description: 'Pixels per volt unit.'},
    ],
  },
  {
    id: 'physics-field-lines-2d',
    libraryId: 'physics',
    libraryLabel: 'Physics Simulation',
    packageName: '@lib/physics',
    name: 'FieldLines2D',
    filePath: 'src/libs/physics/FieldLines2D.tsx',
    summary: '2D electromagnetic field visualizer: RK2 electrostatic streamlines for point charges or uniform B-field Lorentz cyclotron motion.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: FieldLines2DDemo,
    usageCode: `import {FieldLines2D} from '@lib/physics';

export const Example = () => (
  <FieldLines2D
    mode="magnetic-uniform"
    magneticDirection="cross"
    magneticStrengthB={1.4}
    particles={[{id: 'q1', x0: 0, y0: -1.4, vx0: 2.2, vy0: 0, q: 1, m: 1, label: 'q > 0'}]}
  />
);`,
    props: [
      {name: 'mode', type: "'electrostatic' | 'magnetic-uniform'", defaultValue: "'electrostatic'", description: 'Electrostatic RK2 field lines or uniform B-field with cyclotron particles.'},
      {name: 'charges', type: 'ElectricChargePoint[]', defaultValue: 'dipole', description: 'Point charges { x, y, q, label? } for electrostatic mode.'},
      {name: 'magneticDirection / magneticStrengthB', type: "'cross' | 'dot' / number", defaultValue: "'cross' / 1.5", description: 'Uniform B-field orientation and strength.'},
      {name: 'particles', type: 'MagneticParticleConfig[]', defaultValue: '1 particle', description: 'Charged particles orbiting under Lorentz force F_L.'},
    ],
  },
  {
    id: 'physics-gas-piston-chamber',
    libraryId: 'physics',
    libraryLabel: 'Physics Simulation',
    packageName: '@lib/physics',
    name: 'GasPistonChamber',
    filePath: 'src/libs/physics/GasPistonChamber.tsx',
    summary: 'Ideal gas cylinder & piston (Vật lý Nhiệt 12 GDPT 2018) with deterministic elastic molecules scaled by sqrt(T) and live p-V-T gauges.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: GasPistonChamberDemo,
    usageCode: `import {GasPistonChamber} from '@lib/physics';

export const Example = () => (
  <GasPistonChamber
    volumeAt={(t) => 0.72 - 0.24 * Math.sin(1.4 * t)}
    temperatureAt={(t) => 300 + 180 * Math.max(0, Math.sin(1.4 * t))}
    heatFlux="heating"
  />
);`,
    props: [
      {name: 'volumeAt', type: 'number | ((t: number) => number)', defaultValue: 'animated', description: 'Normalized chamber height ratio (0.28..1.0).'},
      {name: 'temperatureAt', type: 'number | ((t: number) => number)', defaultValue: '320', description: 'Gas temperature in Kelvin controlling molecular thermal speed.'},
      {name: 'thermalWall / heatFlux', type: "'conductive' | 'adiabatic' / 'heating' | 'cooling' | 'none'", defaultValue: "'conductive' / 'none'", description: 'Wall insulation style and heat arrow indicator.'},
      {name: 'showGauges', type: 'boolean', defaultValue: 'true', description: 'Display live p, V, T state readout card.'},
    ],
  },
  {
    id: 'physics-thermo-cycle-diagram',
    libraryId: 'physics',
    libraryLabel: 'Physics Simulation',
    packageName: '@lib/physics',
    name: 'ThermoCycleDiagram',
    filePath: 'src/libs/physics/ThermoCycleDiagram.tsx',
    summary: 'Thermodynamic cycle plotter (p-V, p-T, V-T) supporting isothermal, adiabatic, isobaric, and isochoric curves with work shading.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: ThermoCycleDiagramDemo,
    usageCode: `import {ThermoCycleDiagram} from '@lib/physics';

export const Example = () => (
  <ThermoCycleDiagram
    diagramType="pV"
    states={[
      {id: '1', label: '1', x: 2.0, y: 4.5},
      {id: '2', label: '2', x: 5.0, y: 1.8},
      {id: '3', label: '3', x: 6.5, y: 1.2},
      {id: '4', label: '4', x: 2.6, y: 3.1},
    ]}
    processes={[
      {from: '1', to: '2', kind: 'isothermal'},
      {from: '2', to: '3', kind: 'adiabatic'},
      {from: '3', to: '4', kind: 'isothermal'},
      {from: '4', to: '1', kind: 'adiabatic'},
    ]}
  />
);`,
    props: [
      {name: 'diagramType', type: "'pV' | 'pT' | 'VT'", defaultValue: "'pV'", description: 'Thermodynamic coordinate plane selection.'},
      {name: 'states', type: 'ThermoStateNode[]', defaultValue: 'required', description: 'Corner equilibrium states { id, label, x, y }.'},
      {name: 'processes', type: 'ThermoProcessEdge[]', defaultValue: 'required', description: 'Cycle edges specifying kind: isothermal | adiabatic | isobaric | isochoric.'},
      {name: 'showWorkArea / animateTracer', type: 'boolean', defaultValue: 'true', description: 'Shade enclosed cycle area and animate state tracer dot.'},
      {name: 'cyclePeriodSec', type: 'number', defaultValue: '4', description: 'Cycle loop period in physical seconds (replaces deprecated cyclePeriodSeconds).'},
    ],
  },
  {
    id: 'physics-ray-optics-bench',
    libraryId: 'physics',
    libraryLabel: 'Physics Simulation',
    packageName: '@lib/physics',
    name: 'RayOpticsBench',
    filePath: 'src/libs/physics/RayOpticsBench.tsx',
    summary: 'Converging/diverging thin lens optical bench tracing 3 principal light rays and automatic real/virtual image AB -> A\'B\'.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: RayOpticsBenchDemo,
    usageCode: `import {RayOpticsBench} from '@lib/physics';

export const Example = () => (
  <RayOpticsBench
    lensType="converging"
    focalLength={2.0}
    objectDistance={(t) => 3.6 - 0.55 * t}
    objectHeight={1.3}
  />
);`,
    props: [
      {name: 'lensType', type: "'converging' | 'diverging'", defaultValue: "'converging'", description: 'Converging convex or diverging concave thin lens.'},
      {name: 'focalLength', type: 'number', defaultValue: '2.0', description: 'Focal length magnitude |f| in bench units.'},
      {name: 'objectDistance', type: 'number | ((t: number) => number)', defaultValue: '3.2', description: 'Object distance d > 0 from optical center O.'},
      {name: 'showRays', type: 'boolean', defaultValue: 'true', description: 'Draw 3 principal rays and virtual backward extensions.'},
    ],
  },
  {
    id: 'physics-young-slit-pattern',
    libraryId: 'physics',
    libraryLabel: 'Physics Simulation',
    packageName: '@lib/physics',
    name: 'YoungSlitPattern',
    filePath: 'src/libs/physics/YoungSlitPattern.tsx',
    summary: 'Young double-slit light interference (Giao thoa khe Y-âng) with optical path geometry and monochromatic or rainbow white-light fringe bands.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: YoungSlitPatternDemo,
    usageCode: `import {YoungSlitPattern} from '@lib/physics';

export const Example = () => (
  <YoungSlitPattern
    mode="monochromatic"
    wavelengthNm={532}
    slitSeparationMm={1.0}
    screenDistanceM={2.0}
    probeFringeOrder={(t) => 0.8 + 0.55 * t}
  />
);`,
    props: [
      {name: 'mode', type: "'monochromatic' | 'white-light'", defaultValue: "'monochromatic'", description: 'Single-wavelength spectral color or full white-light rainbow fringes.'},
      {name: 'wavelengthNm', type: 'number', defaultValue: '632', description: 'Optical wavelength in nm (380..750).'},
      {name: 'probeFringeOrder', type: 'number | ((t: number) => number)', defaultValue: '2.0', description: 'Observation point x_M in multiples of fringe spacing i.'},
      {name: 'showFormulaCard', type: 'boolean', defaultValue: 'true', description: 'Display fringe spacing i = lambda D / a summary card.'},
    ],
  },
  {
    id: 'physics-electromagnetic-induction',
    libraryId: 'physics',
    libraryLabel: 'Physics Simulation',
    packageName: '@lib/physics',
    name: 'ElectromagneticInduction',
    filePath: 'src/libs/physics/ElectromagneticInduction.tsx',
    summary: 'Sliding conductor MN in uniform magnetic field B illustrating Lenz\'s law induced current I_c, braking force F_t, and flux readout.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: ElectromagneticInductionDemo,
    usageCode: `import {ElectromagneticInduction} from '@lib/physics';

export const Example = () => (
  <ElectromagneticInduction
    magneticDirection="cross"
    magneticStrengthB={0.85}
    railSeparationL={0.5}
    resistanceR={2.0}
    rodVelocity={1.5}
  />
);`,
    props: [
      {name: 'magneticDirection', type: "'cross' | 'dot'", defaultValue: "'cross'", description: 'Magnetic field into plane (cross) or out of plane (dot).'},
      {name: 'rodVelocity', type: 'number | ((t: number) => number)', defaultValue: '1.6', description: 'Conductor rod velocity along rails in m/s.'},
      {name: 'magneticStrengthB / railSeparationL / resistanceR', type: 'number', defaultValue: '0.8 / 0.5 / 2.0', description: 'Physical parameters for flux Phi, EMF |e_c|, and current I_c.'},
      {name: 'showReadoutCard', type: 'boolean', defaultValue: 'true', description: 'Render live LaTeX readout card below rails.'},
    ],
  },
  {
    id: 'physics-pulley-system',
    libraryId: 'physics',
    libraryLabel: 'Physics Simulation',
    packageName: '@lib/physics',
    name: 'PulleySystem',
    filePath: 'src/libs/physics/PulleySystem.tsx',
    summary: 'Atwood machine, movable pulley, and table-edge pulley simulator with rotating spoked wheels, moving masses, and tension/gravity force vectors.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: PulleySystemDemo,
    usageCode: `import {PulleySystem} from '@lib/physics';

export const Example = () => (
  <PulleySystem variant="atwood" m1={2.0} m2={3.2} showForces />
);`,
    props: [
      {name: 'variant', type: "'atwood' | 'movable' | 'table-edge'", defaultValue: "'atwood'", description: 'Pulley mechanical configuration.'},
      {name: 'm1 / m2', type: 'number', defaultValue: '2.0 / 3.2', description: 'Masses in kg determining net acceleration and rope motion.'},
      {name: 'frictionCoeff', type: 'number', defaultValue: '0.15', description: 'Sliding friction coefficient used in table-edge mode.'},
      {name: 'showForces', type: 'boolean', defaultValue: 'true', description: 'Display tension, weight, and friction force vectors.'},
    ],
  },
  {
    id: 'physics-collision-track',
    libraryId: 'physics',
    libraryLabel: 'Physics Simulation',
    packageName: '@lib/physics',
    name: 'CollisionTrack',
    filePath: 'src/libs/physics/CollisionTrack.tsx',
    summary: '1D elastic and perfectly inelastic air-track collision solver computing exact impact instant, shock ring, velocity arrows, and momentum sum.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: CollisionTrackDemo,
    usageCode: `import {CollisionTrack} from '@lib/physics';

export const Example = () => (
  <CollisionTrack collisionType="elastic" m1={2.0} m2={1.2} v1={2.4} v2={-1.2} />
);`,
    props: [
      {name: 'collisionType', type: "'elastic' | 'inelastic'", defaultValue: "'elastic'", description: 'Elastic (kinetic energy conserved) or sticky inelastic collision.'},
      {name: 'm1 / m2', type: 'number', defaultValue: '2.0 / 1.2', description: 'Block masses in kg.'},
      {name: 'v1 / v2', type: 'number', defaultValue: '2.4 / -1.2', description: 'Initial velocities in m/s before impact.'},
      {name: 'showMomentumBar', type: 'boolean', defaultValue: 'true', description: 'Render live total momentum conservation readout.'},
    ],
  },
  {
    id: 'physics-rigid-body-pivot',
    libraryId: 'physics',
    libraryLabel: 'Physics Simulation',
    packageName: '@lib/physics',
    name: 'RigidBodyPivot',
    filePath: 'src/libs/physics/RigidBodyPivot.tsx',
    summary: 'Pivoted rigid beam with multiple forces, extended dashed lines of action, exact perpendicular lever arms d_i with right-angle markers, and net torque.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: RigidBodyPivotDemo,
    usageCode: `import {RigidBodyPivot} from '@lib/physics';

export const Example = () => (
  <RigidBodyPivot
    forces={[
      {id: 'f1', r: -2.3, angleDeg: -90, magnitude: 2.2, label: '\\\\vec{F}_1'},
      {id: 'f2', r: 2.1, angleDeg: -52, magnitude: 2.8, label: '\\\\vec{F}_2'},
    ]}
  />
);`,
    props: [
      {name: 'beamLength', type: 'number', defaultValue: '6.2', description: 'Total rigid beam length in coordinate units.'},
      {name: 'forces', type: 'RigidBodyForce[]', defaultValue: 'required', description: 'Applied forces { r, angleDeg, magnitude?, label?, color? }.'},
      {name: 'showLeverArms', type: 'boolean', defaultValue: 'true', description: 'Drop perpendicular lever arms d_i onto extended lines of action.'},
      {name: 'showTorqueReadout', type: 'boolean', defaultValue: 'true', description: 'Display live net moment sum M_O around pivot O.'},
    ],
  },
  {
    id: 'physics-circular-motion-rig',
    libraryId: 'physics',
    libraryLabel: 'Physics Simulation',
    packageName: '@lib/physics',
    name: 'CircularMotionRig',
    filePath: 'src/libs/physics/CircularMotionRig.tsx',
    summary: 'Uniform and accelerated circular motion rig displaying swept angle sector, tangential velocity v, centripetal acceleration a_ht, and tangential acceleration a_t.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: CircularMotionRigDemo,
    usageCode: `import {CircularMotionRig} from '@lib/physics';

export const Example = () => (
  <CircularMotionRig radiusPx={195} omega0={1.6} angularAccel={0.25} />
);`,
    props: [
      {name: 'radiusPx', type: 'number', defaultValue: '195', description: 'Orbit radius in SVG pixels.'},
      {name: 'omega0 / angularAccel', type: 'number', defaultValue: '1.6 / 0', description: 'Initial angular speed (rad/s) and optional angular acceleration (rad/s^2).'},
      {name: 'showSweptArc / showVectors', type: 'boolean', defaultValue: 'true', description: 'Render swept angular sector and kinematic vectors v, a_ht, a_t.'},
    ],
  },
  {
    id: 'physics-kepler-orbit',
    libraryId: 'physics',
    libraryLabel: 'Physics Simulation',
    packageName: '@lib/physics',
    name: 'KeplerOrbit',
    filePath: 'src/libs/physics/KeplerOrbit.tsx',
    summary: 'Elliptical Keplerian orbit solved via Newton-Raphson Kepler equation with Sun at focus F_1, equal-area perihelion/aphelion swept sectors, and varying orbital velocity.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: KeplerOrbitDemo,
    usageCode: `import {KeplerOrbit} from '@lib/physics';

export const Example = () => (
  <KeplerOrbit eccentricity={0.52} orbitalPeriodSec={6} showEqualAreaSectors />
);`,
    props: [
      {name: 'eccentricity', type: 'number', defaultValue: '0.52', description: 'Orbital eccentricity e clamped to [0.05, 0.78].'},
      {name: 'semiMajorPx / orbitalPeriodSec', type: 'number', defaultValue: '265 / 6', description: 'Semi-major axis in pixels and orbital period T in seconds.'},
      {name: 'showEqualAreaSectors', type: 'boolean', defaultValue: 'true', description: 'Shade equal-time swept areas S_1 = S_2 illustrating Kepler II.'},
      {name: 'showVelocity', type: 'boolean', defaultValue: 'true', description: 'Draw dynamic tangent velocity vector obeying angular momentum conservation.'},
    ],
  },
  {
    id: 'physics-energy-level-diagram',
    libraryId: 'physics',
    libraryLabel: 'Physics Simulation',
    packageName: '@lib/physics',
    name: 'EnergyLevelDiagram',
    filePath: 'src/libs/physics/EnergyLevelDiagram.tsx',
    summary: 'Bohr atomic stationary energy levels (K..P, E_n = -13.6/n^2 eV) with animated quantum transitions and sinusoidal emitted/absorbed photon waves.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: EnergyLevelDiagramDemo,
    usageCode: `import {EnergyLevelDiagram} from '@lib/physics';

export const Example = () => (
  <EnergyLevelDiagram useVisualSpacing />
);`,
    props: [
      {name: 'levels', type: 'EnergyLevelItem[]', defaultValue: 'Bohr Hydrogen (n=1..6)', description: 'Stationary shell list { n, label?, energyEv }.'},
      {name: 'transitions', type: 'EnergyTransitionItem[]', defaultValue: 'Lyman/Balmer/Paschen', description: 'Quantum jumps { fromN, toN, label?, color?, showPhoton? }.'},
      {name: 'useVisualSpacing', type: 'boolean', defaultValue: 'true', description: 'Use non-linear shell spacing so upper levels remain clearly legible.'},
    ],
  },
  {
    id: 'physics-nuclear-decay-view',
    libraryId: 'physics',
    libraryLabel: 'Physics Simulation',
    packageName: '@lib/physics',
    name: 'NuclearDecayView',
    filePath: 'src/libs/physics/NuclearDecayView.tsx',
    summary: 'Deterministic radioactive nuclear decay lattice synced with exponential N(t) = N_0 * 2^(-t/T) curve and half-life markers.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: NuclearDecayViewDemo,
    usageCode: `import {NuclearDecayView} from '@lib/physics';

export const Example = () => (
  <NuclearDecayView rows={8} cols={12} halfLifeSec={2.2} showCurve />
);`,
    props: [
      {name: 'rows / cols', type: 'number', defaultValue: '8 / 12', description: 'Nuclear lattice dimensions giving initial nuclei count N_0 = rows * cols.'},
      {name: 'halfLifeSec', type: 'number', defaultValue: '2.2', description: 'Radioactive half-life T in seconds.'},
      {name: 'seed', type: 'string', defaultValue: "'nuclear-decay'", description: 'Deterministic Remotion PRNG seed for decay timestamps.'},
      {name: 'showCurve', type: 'boolean', defaultValue: 'true', description: 'Display synchronized N(t) exponential decay graph.'},
    ],
  },
  {
    id: 'chemistry-molecule-diagram',
    libraryId: 'chemistry',
    libraryLabel: 'Chemistry',
    packageName: '@lib/chemistry',
    name: 'MoleculeDiagram',
    filePath: 'src/libs/chemistry/MoleculeDiagram.tsx',
    summary: '2D structural formula with single/double/triple bonds, masked atom badges, and LaTeX symbols.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: MoleculeDiagramDemo,
    usageCode: `import {MoleculeDiagram} from '@lib/chemistry';

export const Example = () => (
  <MoleculeDiagram
    atomRadius={42}
    atoms={[
      {id: 'c1', symbol: 'H_3C', rawLatex: true, x: 210, y: 300},
      {id: 'c2', symbol: 'CH', rawLatex: true, x: 450, y: 300, highlight: true},
      {id: 'c3', symbol: 'CH_2', rawLatex: true, x: 690, y: 300, highlight: true},
    ]}
    bonds={[
      {from: 'c1', to: 'c2', order: 1},
      {from: 'c2', to: 'c3', order: 2},
    ]}
  />
);`,
    props: [
      {name: 'atoms', type: 'MoleculeAtom[]', defaultValue: 'required', description: 'List of atoms/groups; set rawLatex: true for subscripts like CH_3 or NH_4^+.'},
      {name: 'bonds', type: 'MoleculeBond[]', defaultValue: 'required', description: 'Connections with bond order 1, 2, or 3.'},
      {name: 'staggerFrames', type: 'number', defaultValue: '4', description: 'Frame offset between sequential atom/bond reveals.'},
    ],
  },
  {
    id: 'chemistry-bohr-atom',
    libraryId: 'chemistry',
    libraryLabel: 'Chemistry',
    packageName: '@lib/chemistry',
    name: 'BohrAtom',
    filePath: 'src/libs/chemistry/BohrAtom.tsx',
    summary: 'Concentric electron shell diagram with deterministic orbital rotation and LaTeX nucleus.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: BohrAtomDemo,
    usageCode: `import {StageLayout} from '@lib/core';
import {BohrAtom} from '@lib/chemistry';

export const Example = () => (
  <StageLayout>
    <BohrAtom symbol="Na" protons={11} shells={[2, 8, 1]} size={640} />
  </StageLayout>
);`,
    props: [
      {name: 'symbol', type: 'string', defaultValue: 'required', description: 'Element symbol rendered in nucleus.'},
      {name: 'protons', type: 'number', defaultValue: 'undefined', description: 'Optional proton count p^+ below symbol.'},
      {name: 'shells', type: 'number[]', defaultValue: 'required', description: 'Electron count per concentric shell.'},
      {name: 'angularSpeed', type: 'number', defaultValue: '0.85', description: 'Base angular speed in rad/s.'},
    ],
  },
  {
    id: 'chemistry-reaction-equation',
    libraryId: 'chemistry',
    libraryLabel: 'Chemistry',
    packageName: '@lib/chemistry',
    name: 'ReactionEquation',
    filePath: 'src/libs/chemistry/ReactionEquation.tsx',
    summary: 'LaTeX chemical reaction equation with animated balancing coefficients and wiped arrow.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: ReactionEquationDemo,
    usageCode: `import {ReactionEquation} from '@lib/chemistry';

export const Example = () => (
  <ReactionEquation
    reactants={[{coeff: '2', latex: '\\\\text{H}_2'}, {latex: '\\\\text{O}_2'}]}
    products={[{coeff: '2', latex: '\\\\text{H}_2\\\\text{O}'}]}
    conditionLatex="\\Delta"
    showBalancing
  />
);`,
    props: [
      {name: 'reactants', type: 'ReactionSpecies[]', defaultValue: 'required', description: 'Left-hand side species with optional coeff and latex.'},
      {name: 'products', type: 'ReactionSpecies[]', defaultValue: 'required', description: 'Right-hand side product species.'},
      {name: 'conditionLatex', type: 'string', defaultValue: 'undefined', description: 'Reaction condition displayed above arrow.'},
      {name: 'showBalancing', type: 'boolean', defaultValue: 'false', description: 'Highlight and spring-scale stoichiometric coefficients.'},
    ],
  },
  {
    id: 'chemistry-energy-profile',
    libraryId: 'chemistry',
    libraryLabel: 'Chemistry',
    packageName: '@lib/chemistry',
    name: 'EnergyProfile',
    filePath: 'src/libs/chemistry/EnergyProfile.tsx',
    summary: 'Reaction coordinate energy curve with Ea activation barrier and Delta H LaTeX annotations.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: EnergyProfileDemo,
    usageCode: `import {EnergyProfile} from '@lib/chemistry';

export const Example = () => (
  <EnergyProfile
    reactantEnergy={65}
    activationPeak={145}
    productEnergy={28}
    width={960}
    height={640}
  />
);`,
    props: [
      {name: 'reactantEnergy', type: 'number', defaultValue: 'required', description: 'Initial energy level of reactants.'},
      {name: 'activationPeak', type: 'number', defaultValue: 'required', description: 'Transition state peak energy.'},
      {name: 'productEnergy', type: 'number', defaultValue: 'required', description: 'Final energy level of products.'},
      {name: 'labels', type: '{ yAxis?; xAxis?; reactants?; products? }', defaultValue: 'English defaults', description: 'Localized UI-font labels rendered via native SVG <text> (supports Vietnamese diacritics).'},
      {name: 'drawDuration', type: 'number', defaultValue: '45', description: 'Curve stroke reveal duration in frames.'},
    ],
  },
  {
    id: 'chemistry-beaker-vessel',
    libraryId: 'chemistry',
    libraryLabel: 'Chemistry',
    packageName: '@lib/chemistry',
    name: 'BeakerVessel',
    filePath: 'src/libs/chemistry/BeakerVessel.tsx',
    summary: 'Clipped SVG glass beaker simulating solution color transitions via interpolateColors.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: BeakerVesselDemo,
    usageCode: `import {BeakerVessel} from '@lib/chemistry';

export const Example = () => (
  <BeakerVessel
    fillLevel={0.68}
    startColor="#38bdf8"
    endColor="#ec4899"
    colorTransitionFrames={[20, 70]}
    labelLatex="\\text{HCl} + \\text{NaOH} \\rightarrow \\text{NaCl} + \\text{H}_2\\text{O}"
  />
);`,
    props: [
      {name: 'fillLevel', type: 'number', defaultValue: '0.65', description: 'Liquid fill ratio between 0.08 and 0.92.'},
      {name: 'startColor / endColor', type: 'string', defaultValue: "'#38bdf8' / '#ec4899'", description: 'Initial and final solution color interpolated over frames.'},
      {name: 'effervescence / precipitate / heating', type: 'boolean / object', defaultValue: 'false', description: 'Deterministic rising gas bubbles, settling bottom precipitate layer, and burner flame.'},
      {name: 'electrodeStrip', type: '{ label?; color?; coatingColor? }', defaultValue: 'undefined', description: 'Dipped metal strip accumulating surface plating during reaction.'},
    ],
  },
  {
    id: 'chemistry-organic-structure-builder',
    libraryId: 'chemistry',
    libraryLabel: 'Chemistry',
    packageName: '@lib/chemistry',
    name: 'OrganicStructureBuilder',
    filePath: 'src/libs/chemistry/OrganicStructureBuilder.tsx',
    summary: 'Automated 2D organic structure builder generating benzene, naphthalene, cycloalkanes, and zig-zag skeletal chains with outward substituents and IUPAC numbering.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: OrganicStructureBuilderDemo,
    usageCode: `import {OrganicStructureBuilder} from '@lib/chemistry';

export const Example = () => (
  <OrganicStructureBuilder
    template="benzene"
    showNumbering
    substituents={[
      {position: 1, groupLatex: 'OH', highlight: true},
      {position: 2, groupLatex: 'NO_2'},
      {position: 4, groupLatex: 'NO_2'},
      {position: 6, groupLatex: 'NO_2'},
    ]}
  />
);`,
    props: [
      {name: 'template', type: "'benzene' | 'naphthalene' | 'cyclohexane' | 'cyclopentane' | 'zigzag-chain'", defaultValue: "'benzene'", description: 'Backbone ring or carbon chain geometry preset.'},
      {name: 'substituents', type: 'OrganicSubstituent[]', defaultValue: '[]', description: 'Substituents attached at 1-based vertex positions with optional wedge/dash stereo.'},
      {name: 'doubleBonds / tripleBonds', type: 'number[]', defaultValue: '[]', description: '1-based edge indices to render as multiple bonds.'},
      {name: 'showNumbering / skeletal', type: 'boolean', defaultValue: 'false / true', description: 'Toggle IUPAC vertex numbers and skeletal implicit carbon style.'},
    ],
  },
  {
    id: 'chemistry-orbital-diagram',
    libraryId: 'chemistry',
    libraryLabel: 'Chemistry',
    packageName: '@lib/chemistry',
    name: 'OrbitalDiagram',
    filePath: 'src/libs/chemistry/OrbitalDiagram.tsx',
    summary: 'Hund-Pauli quantum orbital box diagram paired with 3D s, p, and d atomic orbital wavefunction lobes.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: OrbitalDiagramDemo,
    usageCode: `import {OrbitalDiagram} from '@lib/chemistry';

export const Example = () => (
  <OrbitalDiagram mode="both" aoShape="pz" showRulesCheck />
);`,
    props: [
      {name: 'mode', type: "'boxes' | 'shapes' | 'both'", defaultValue: "'both'", description: 'Show spin orbital boxes, 3D AO wavefunction lobes, or both.'},
      {name: 'subshells', type: 'OrbitalSubshell[]', defaultValue: 'Nitrogen 1s2 2s2 2p3', description: 'Subshells with box spin states (empty, up, down, paired).'},
      {name: 'aoShape', type: "'s' | 'px' | 'py' | 'pz' | 'dz2' | 'dx2y2'", defaultValue: "'pz'", description: '3D atomic orbital wavefunction lobe geometry.'},
      {name: 'showRulesCheck', type: 'boolean', defaultValue: 'true', description: 'Display Hund and Pauli rule reminder banner.'},
    ],
  },
  {
    id: 'chemistry-periodic-table-highlight',
    libraryId: 'chemistry',
    libraryLabel: 'Chemistry',
    packageName: '@lib/chemistry',
    name: 'PeriodicTableHighlight',
    filePath: 'src/libs/chemistry/PeriodicTableHighlight.tsx',
    summary: 'Interactive periodic table explorer highlighting element groups, zoomed atomic properties card, and periodic trends.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: PeriodicTableHighlightDemo,
    usageCode: `import {PeriodicTableHighlight} from '@lib/chemistry';

export const Example = () => (
  <PeriodicTableHighlight
    mode="compact"
    zoomAtomicNumber={11}
    trendOverlay="electronegativity"
    highlightElements={[{z: 11, badge: 'IA'}, {z: 17, badge: 'VIIA'}]}
  />
);`,
    props: [
      {name: 'mode', type: "'compact' | 'full'", defaultValue: "'compact'", description: 'Compact periods 1-4 for crisp video typography or full table.'},
      {name: 'zoomAtomicNumber', type: 'number', defaultValue: '11', description: 'Element atomic number Z displayed in the detail card.'},
      {name: 'highlightElements', type: 'PeriodicHighlightEntry[]', defaultValue: '[Na, Cl]', description: 'Highlighted elements with optional custom color and group badge.'},
      {name: 'trendOverlay', type: "'radius' | 'electronegativity' | 'metallic' | 'none'", defaultValue: "'electronegativity'", description: 'Directional trend arrows across periods and groups.'},
    ],
  },
  {
    id: 'chemistry-titration-bench',
    libraryId: 'chemistry',
    libraryLabel: 'Chemistry',
    packageName: '@lib/chemistry',
    name: 'TitrationBench',
    filePath: 'src/libs/chemistry/TitrationBench.tsx',
    summary: 'Acid-base titration bench syncing animated burette & indicator color flask with an exact charge-balance pH = f(V) curve and equivalence point.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: TitrationBenchDemo,
    usageCode: `import {TitrationBench} from '@lib/chemistry';

export const Example = () => (
  <TitrationBench
    mode="weak-acid-strong-base"
    analyteFormula="\\text{CH}_3\\text{COOH}"
    indicator="phenolphthalein"
    pKa={4.76}
  />
);`,
    props: [
      {name: 'mode', type: "'strong-acid-strong-base' | 'weak-acid-strong-base'", defaultValue: "'strong-acid-strong-base'", description: 'Exact strong acid or buffered weak acid titration equilibrium solver.'},
      {name: 'indicator', type: "'phenolphthalein' | 'methyl-orange' | 'bromothymol-blue'", defaultValue: "'phenolphthalein'", description: 'pH transition range and flask solution color shift.'},
      {name: 'volumeAddedAt', type: 'number | ((t: number) => number)', defaultValue: 'animated', description: 'Added titrant volume in mL at time t.'},
      {name: 'pKa', type: 'number', defaultValue: '4.76', description: 'Acid dissociation constant pKa used in weak-acid mode.'},
    ],
  },
  {
    id: 'chemistry-electrochemical-cell',
    libraryId: 'chemistry',
    libraryLabel: 'Chemistry',
    packageName: '@lib/chemistry',
    name: 'ElectrochemicalCell',
    filePath: 'src/libs/chemistry/ElectrochemicalCell.tsx',
    summary: 'Dual-mode Galvanic cell (salt bridge, voltmeter, electron stream, electrode plating) and Faraday electrolysis tank with live mass readout.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: ElectrochemicalCellDemo,
    usageCode: `import {ElectrochemicalCell} from '@lib/chemistry';

export const Example = () => (
  <ElectrochemicalCell
    cellType="galvanic"
    anode={{metal: 'Zn', ion: 'Zn^{2+}', standardPotential: -0.76}}
    cathode={{metal: 'Cu', ion: 'Cu^{2+}', standardPotential: 0.34}}
  />
);`,
    props: [
      {name: 'cellType', type: "'galvanic' | 'electrolysis'", defaultValue: "'galvanic'", description: 'Spontaneous galvanic battery or powered Faraday electrolysis cell.'},
      {name: 'anode / cathode', type: 'GalvanicElectrodeConfig', defaultValue: 'Zn / Cu', description: 'Electrode metal, aqueous ion, and standard reduction potential E0.'},
      {name: 'currentAmps / molarMassA / valenceN', type: 'number', defaultValue: '5.0 / 64 / 2', description: 'Faraday electrolysis parameters computing m = AIt/(nF).'},
    ],
  },
  {
    id: 'chemistry-phase-diagram-pt',
    libraryId: 'chemistry',
    libraryLabel: 'Chemistry',
    packageName: '@lib/chemistry',
    name: 'PhaseDiagramPT',
    filePath: 'src/libs/chemistry/PhaseDiagramPT.tsx',
    summary: 'P-T phase diagram for H2O, CO2, and custom substances with triple/critical points, anomalous melting slope, 1 atm reference, and animated state trajectory.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: PhaseDiagramPTDemo,
    usageCode: `import {PhaseDiagramPT} from '@lib/chemistry';

export const Example = () => (
  <PhaseDiagramPT
    substance="H2O"
    showRegions
    showSpecialPoints
    stateTrajectory={[
      {p: 0.004, t: 260, label: 'A'},
      {p: 1.0, t: 273, label: 'B'},
      {p: 1.0, t: 373, label: 'C'},
    ]}
    animateTracer
  />
);`,
    props: [
      {name: 'substance', type: "'H2O' | 'CO2' | 'custom'", defaultValue: "'H2O'", description: 'Preset thermodynamic phase boundaries (negative vs positive melting slope).'},
      {name: 'showRegions / showSpecialPoints', type: 'boolean', defaultValue: 'true', description: 'Render Solid/Liquid/Gas/Supercritical regions and Triple/Critical points.'},
      {name: 'stateTrajectory', type: 'PhaseStatePoint[]', defaultValue: 'undefined', description: 'Optional (T, p) path traced across phase boundaries.'},
      {name: 'animateTracer', type: 'boolean', defaultValue: 'true', description: 'Animate state tracer dot along stateTrajectory.'},
      {name: 'cyclePeriodSec', type: 'number', defaultValue: '4', description: 'Tracer sweep period in physical seconds (replaces deprecated cyclePeriodSeconds).'},
    ],
  },
  {
    id: 'chemistry-reaction-kinetics-view',
    libraryId: 'chemistry',
    libraryLabel: 'Chemistry',
    packageName: '@lib/chemistry',
    name: 'ReactionKineticsView',
    filePath: 'src/libs/chemistry/ReactionKineticsView.tsx',
    summary: 'Deterministic 2D particle collision chamber paired with a two-temperature Maxwell-Boltzmann energy distribution and Ea / catalyzed Ea tail comparison.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: ReactionKineticsViewDemo,
    usageCode: `import {ReactionKineticsView} from '@lib/chemistry';

export const Example = () => (
  <ReactionKineticsView
    temperatureK={480}
    compareTemperatureK={300}
    activationEnergyKJ={50}
    catalystActivationKJ={36}
  />
);`,
    props: [
      {name: 'temperatureK / compareTemperatureK', type: 'number', defaultValue: '480 / 300', description: 'Active chamber temperature and baseline comparison temperature (K).'},
      {name: 'activationEnergyKJ / catalystActivationKJ', type: 'number', defaultValue: '50 / undefined', description: 'Activation energy threshold Ea and optional catalyzed threshold Ea_prime.'},
      {name: 'particleCount', type: 'number', defaultValue: '12', description: 'Number of A/B reactant particle pairs in the collision box.'},
      {name: 'seed', type: 'string', defaultValue: "'kinetics-v1'", description: 'Deterministic Remotion random seed for particle initial states.'},
    ],
  },
  {
    id: 'chemistry-equilibrium-shift-lab',
    libraryId: 'chemistry',
    libraryLabel: 'Chemistry',
    packageName: '@lib/chemistry',
    name: 'EquilibriumShiftLab',
    filePath: 'src/libs/chemistry/EquilibriumShiftLab.tsx',
    summary: "Le Chatelier equilibrium shift simulator coupling live molar concentration bars with a multi-phase C_M(t) curve showing vertical jumps or thermal kinks at t1.",
    durationInFrames: 150,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: EquilibriumShiftLabDemo,
    usageCode: `import {EquilibriumShiftLab} from '@lib/chemistry';

export const Example = () => (
  <EquilibriumShiftLab
    enthalpySign="exothermic"
    disturbance="add-reactant"
    disturbanceTimeSec={2.0}
  />
);`,
    props: [
      {name: 'disturbance', type: "'add-reactant' | 'remove-product' | 'increase-pressure' | 'increase-temp' | 'decrease-temp' | 'catalyst'", defaultValue: "'add-reactant'", description: 'Perturbation applied at disturbanceTimeSec.'},
      {name: 'enthalpySign', type: "'exothermic' | 'endothermic'", defaultValue: "'exothermic'", description: 'Determines Le Chatelier shift direction under temperature changes.'},
      {name: 'reactants / products', type: 'EquilibriumSpeciesConfig[]', defaultValue: 'Haber-Bosch N2+3H2 <=> 2NH3', description: 'Stoichiometric coefficients and initial molar concentrations.'},
      {name: 'showMoleBars', type: 'boolean', defaultValue: 'true', description: 'Display live concentration bars synced to current timeline frame.'},
    ],
  },
  {
    id: 'chemistry-spectrum-analyzer',
    libraryId: 'chemistry',
    libraryLabel: 'Chemistry',
    packageName: '@lib/chemistry',
    name: 'SpectrumAnalyzer',
    filePath: 'src/libs/chemistry/SpectrumAnalyzer.tsx',
    summary: 'Multi-mode spectroscopy analyzer supporting reversed-axis IR transmittance curves, Mass Spectrometry m/z sticks, and visible atomic emission/absorption lines.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: SpectrumAnalyzerDemo,
    usageCode: `import {SpectrumAnalyzer} from '@lib/chemistry';

export const Example = () => (
  <SpectrumAnalyzer
    mode="ir"
    peaks={[
      {position: 3340, intensity: 78, width: 240, labelLatex: '\\\\text{O-H}\\\\,(3340)', highlight: true},
      {position: 1055, intensity: 82, width: 55, labelLatex: '\\\\text{C-O}\\\\,(1055)'},
    ]}
  />
);`,
    props: [
      {name: 'mode', type: "'ir' | 'ms' | 'atomic-line'", defaultValue: 'required', description: 'Infrared (4000-400 cm^-1), Mass Spec (m/z), or visible optical line spectrum.'},
      {name: 'peaks', type: 'SpectralPeak[]', defaultValue: 'required', description: 'Peak positions, intensities (0..100), widths, and LaTeX labels.'},
      {name: 'lineKind', type: "'emission' | 'absorption'", defaultValue: "'emission'", description: 'Bright colored lines on dark strip or dark Fraunhofer lines on rainbow.'},
      {name: 'molecularIonMz', type: 'number', defaultValue: 'undefined', description: 'Optional m/z value highlighted as the molecular ion [M]+ in MS mode.'},
    ],
  },
  {
    id: 'chemistry-crystal-lattice-3d',
    libraryId: 'chemistry',
    libraryLabel: 'Chemistry',
    packageName: '@lib/chemistry',
    name: 'CrystalLattice3D',
    filePath: 'src/libs/chemistry/CrystalLattice3D.tsx',
    summary: '3D crystal unit cell renderer (SC, BCC, FCC, NaCl, Diamond) using Orbit 3D projection, painter depth sorting, slice planes, and crystallographic stats.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: CrystalLattice3DDemo,
    usageCode: `import {CrystalLattice3D} from '@lib/chemistry';

export const Example = () => (
  <CrystalLattice3D
    latticeType="nacl"
    highlightUnitSlice
    showPackingInfo
    atomRadiiMode="ball-and-stick"
  />
);`,
    props: [
      {name: 'latticeType', type: "'sc' | 'bcc' | 'fcc' | 'nacl' | 'diamond'", defaultValue: "'fcc'", description: 'Crystal lattice unit cell preset.'},
      {name: 'atomRadiiMode', type: "'ball-and-stick' | 'space-filling'", defaultValue: "'ball-and-stick'", description: 'Render slender ball-and-stick bonds or tangent space-filling spheres.'},
      {name: 'highlightUnitSlice', type: 'boolean', defaultValue: 'false', description: 'Highlight characteristic (110)/(111) plane or coordination polyhedron.'},
      {name: 'showPackingInfo', type: 'boolean', defaultValue: 'true', description: 'Display Z, coordination number, packing efficiency, and lattice formula card.'},
    ],
  },
  {
    id: 'chemistry-hess-cycle-diagram',
    libraryId: 'chemistry',
    libraryLabel: 'Chemistry',
    packageName: '@lib/chemistry',
    name: 'HessCycleDiagram',
    filePath: 'src/libs/chemistry/HessCycleDiagram.tsx',
    summary: 'Thermochemical Hess Law and Born-Haber cycle diagram with direct vs indirect enthalpy path tracing and live summation card.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: HessCycleDiagramDemo,
    usageCode: `import {HessCycleDiagram} from '@lib/chemistry';

export const Example = () => (
  <HessCycleDiagram variant="born-haber" highlightRoute="auto" />
);`,
    props: [
      {name: 'variant', type: "'hess' | 'born-haber'", defaultValue: "'hess'", description: 'Standard enthalpy triangle or 5-step NaCl Born-Haber cycle preset.'},
      {name: 'states / steps', type: 'HessStateNode[] / HessStepEdge[]', defaultValue: 'preset', description: 'Optional custom thermochemical states and directed enthalpy steps.'},
      {name: 'highlightRoute', type: "'auto' | 'direct' | 'indirect' | 'both'", defaultValue: "'auto'", description: 'Sequential animation or focused route emphasis.'},
    ],
  },
  {
    id: 'chemistry-lab-apparatus',
    libraryId: 'chemistry',
    libraryLabel: 'Chemistry',
    packageName: '@lib/chemistry',
    name: 'LabApparatus',
    filePath: 'src/libs/chemistry/LabApparatus.tsx',
    summary: 'Modular laboratory glassware rig supporting distillation (condenser), liquid-liquid separatory funnel extraction, and water/air gas collection.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: LabApparatusDemo,
    usageCode: `import {LabApparatus} from '@lib/chemistry';

export const Example = () => (
  <LabApparatus preset="distillation" showFlowArrows />
);`,
    props: [
      {name: 'preset', type: "'distillation' | 'gas-collection' | 'separatory-extraction' | 'custom'", defaultValue: "'distillation'", description: 'Complete assembled apparatus preset or custom module list.'},
      {name: 'collectionMethod', type: "'water-displacement' | 'upward-air' | 'downward-air'", defaultValue: "'water-displacement'", description: 'Gas jar orientation and collection mechanism.'},
      {name: 'modules', type: 'LabModuleSpec[]', defaultValue: 'undefined', description: 'Custom list of round-flask, condenser, separatory-funnel, delivery-tube, and gas-jar modules.'},
    ],
  },
  {
    id: 'charts-data-table',
    libraryId: 'charts',
    libraryLabel: 'Charts & Tables',
    packageName: '@lib/charts',
    name: 'DataTable',
    filePath: 'src/libs/charts/DataTable.tsx',
    summary: 'Staggered animated data table with tabular numerals, row/column highlights, and LaTeX cells.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: DataTableDemo,
    usageCode: `import {Latex} from '@lib/core';
import {DataTable} from '@lib/charts';

export const Example = () => (
  <DataTable
    highlightRow={1}
    highlightCol="integral"
    columns={[
      {key: 'fn', label: 'Function'},
      {key: 'integral', label: 'Exact Integral', align: 'right'},
    ]}
    rows={[
      {fn: <Latex latex="f(x) = x" fontSize={22} />, integral: <Latex latex="2" fontSize={22} />},
      {fn: <Latex latex="f(x) = x^2" fontSize={22} />, integral: <Latex latex="\\frac{8}{3}" fontSize={22} />},
    ]}
  />
);`,
    props: [
      {name: 'columns', type: 'DataTableColumn[]', defaultValue: 'required', description: 'Column definitions with key, label, align, and width.'},
      {name: 'rows', type: 'Record<string, ReactNode>[]', defaultValue: 'required', description: 'Row objects mapped by column keys.'},
      {name: 'highlightRow', type: 'number', defaultValue: 'undefined', description: 'Zero-based row index to highlight.'},
      {name: 'highlightCol', type: 'string', defaultValue: 'undefined', description: 'Column key to accent.'},
      {name: 'rowStaggerFrames', type: 'number', defaultValue: '5', description: 'Frame offset between sequential rows.'},
    ],
  },
  {
    id: 'charts-bar-chart',
    libraryId: 'charts',
    libraryLabel: 'Charts & Tables',
    packageName: '@lib/charts',
    name: 'BarChart',
    filePath: 'src/libs/charts/BarChart.tsx',
    summary: 'Vertical or horizontal SVG bar chart animated independently via spring() with tabular values.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: BarChartDemo,
    usageCode: `import {BarChart} from '@lib/charts';

export const Example = () => (
  <BarChart
    unit="%"
    data={[
      {label: 'Q1', value: 42, color: '#38bdf8'},
      {label: 'Q2', value: 68, color: '#38bdf8'},
      {label: 'Q3', value: 54, color: '#fbbf24'},
      {label: 'Q4', value: 91, color: '#34d399'},
    ]}
  />
);`,
    props: [
      {name: 'data', type: 'BarChartDatum[]', defaultValue: 'required', description: 'Array of {label, value, color?}.'},
      {name: 'orientation', type: "'vertical' | 'horizontal'", defaultValue: "'vertical'", description: 'Bar layout direction.'},
      {name: 'maxValue', type: 'number', defaultValue: 'auto (1.15x)', description: 'Upper axis scale bound.'},
      {name: 'staggerFrames', type: 'number', defaultValue: '6', description: 'Delay increment per bar.'},
    ],
  },
  {
    id: 'charts-line-chart',
    libraryId: 'charts',
    libraryLabel: 'Charts & Tables',
    packageName: '@lib/charts',
    name: 'LineChart',
    filePath: 'src/libs/charts/LineChart.tsx',
    summary: 'Multi-series SVG line chart with strokeDashoffset reveal and progressive point markers.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: LineChartDemo,
    usageCode: `import {LineChart} from '@lib/charts';

export const Example = () => (
  <LineChart
    series={[
      {id: 'a', label: 'Baseline', color: '#94a3b8', points: [{x: 0, y: 18}, {x: 4, y: 52}]},
      {id: 'b', label: 'Optimized', color: '#38bdf8', points: [{x: 0, y: 20}, {x: 4, y: 94}]},
    ]}
  />
);`,
    props: [
      {name: 'series', type: 'LineChartSeries[]', defaultValue: 'required', description: 'List of data series with points and colors.'},
      {name: 'xDomain', type: '[number, number]', defaultValue: 'auto', description: 'Optional explicit X bounds.'},
      {name: 'yDomain', type: '[number, number]', defaultValue: 'auto', description: 'Optional explicit Y bounds.'},
      {name: 'drawDuration', type: 'number', defaultValue: '45', description: 'Line draw duration in frames.'},
    ],
  },
  {
    id: 'charts-pie-donut',
    libraryId: 'charts',
    libraryLabel: 'Charts & Tables',
    packageName: '@lib/charts',
    name: 'PieDonutChart',
    filePath: 'src/libs/charts/PieDonutChart.tsx',
    summary: 'SVG circle-stroke pie and donut chart starting at 12 o’clock with percentage legend.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: PieDonutChartDemo,
    usageCode: `import {PieDonutChart} from '@lib/charts';

export const Example = () => (
  <PieDonutChart
    radius={220}
    innerRadius={130}
    centerLabel="100%"
    slices={[
      {label: 'Physics', value: 38, color: '#38bdf8'},
      {label: 'Mathematics', value: 32, color: '#fbbf24'},
      {label: 'Chemistry', value: 18, color: '#34d399'},
      {label: 'Code', value: 12, color: '#a78bfa'},
    ]}
  />
);`,
    props: [
      {name: 'slices', type: 'PieSlice[]', defaultValue: 'required', description: 'Slice items with label, value, and color.'},
      {name: 'radius', type: 'number', defaultValue: '200', description: 'Outer radius in pixels.'},
      {name: 'innerRadius', type: 'number', defaultValue: '110', description: 'Inner cutout radius (0 for solid pie).'},
      {name: 'centerLabel', type: 'string', defaultValue: 'undefined', description: 'Centered text inside donut cutout.'},
      {name: 'legendPlacement', type: "'right' | 'bottom'", defaultValue: "'right'", description: 'Legend stack position relative to responsive chart SVG.'},
    ],
  },
  {
    id: 'charts-comparison-matrix',
    libraryId: 'charts',
    libraryLabel: 'Charts & Tables',
    packageName: '@lib/charts',
    name: 'ComparisonMatrix',
    filePath: 'src/libs/charts/ComparisonMatrix.tsx',
    summary: 'Feature comparison matrix using inline SVG tick/cross icons and staggered row reveal.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: ComparisonMatrixDemo,
    usageCode: `import {ComparisonMatrix} from '@lib/charts';

export const Example = () => (
  <ComparisonMatrix
    headers={['Standard CSS', 'Remotion Inline SVG']}
    highlightColumn={1}
    items={[
      {feature: 'Frame-accurate deterministic render', values: [false, true]},
      {feature: 'Zero external stylesheet conflicts', values: [false, true]},
    ]}
  />
);`,
    props: [
      {name: 'headers', type: 'string[]', defaultValue: 'required', description: 'Column names for compared options.'},
      {name: 'items', type: 'ComparisonItem[]', defaultValue: 'required', description: 'Features and boolean/string values per column.'},
      {name: 'highlightColumn', type: 'number', defaultValue: 'undefined', description: 'Column index to emphasize.'},
    ],
  },
  {
    id: 'charts-histogram',
    libraryId: 'charts',
    libraryLabel: 'Charts & Tables',
    packageName: '@lib/charts',
    name: 'HistogramChart',
    filePath: 'src/libs/charts/HistogramChart.tsx',
    summary: 'Continuous grouped frequency histogram with auto density mode, frequency polygon, and cumulative ogive curve.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: HistogramChartDemo,
    usageCode: `import {HistogramChart} from '@lib/charts';

export const Example = () => (
  <HistogramChart
    title="Phân bố điểm thi thử Toán THPT"
    xLabel="Điểm [a; b)"
    yLabel="Tần số (n)"
    showPolygon
    showOgive
    bins={[
      {from: 4, to: 5, count: 4},
      {from: 5, to: 6, count: 9},
      {from: 6, to: 7, count: 16},
      {from: 7, to: 8, count: 22},
      {from: 8, to: 9, count: 13},
      {from: 9, to: 10, count: 6},
    ]}
  />
);`,
    props: [
      {name: 'bins', type: 'HistogramBinInput[]', defaultValue: 'undefined', description: 'Continuous interval bins {from, to, count, label?, color?}.'},
      {name: 'values', type: 'number[]', defaultValue: 'undefined', description: 'Optional raw numeric sample auto-binned when bins is omitted.'},
      {name: 'metric', type: "'auto' | 'count' | 'frequency' | 'density'", defaultValue: "'auto'", description: 'Bar height metric; auto uses density for unequal bin widths.'},
      {name: 'showPolygon', type: 'boolean', defaultValue: 'false', description: 'Overlay animated frequency polygon through bin midpoints.'},
      {name: 'showOgive', type: 'boolean', defaultValue: 'false', description: 'Overlay cumulative frequency curve with right-hand % axis.'},
      {name: 'highlightBins', type: 'number[]', defaultValue: 'undefined', description: 'Indices of bins to emphasize.'},
    ],
  },
  {
    id: 'charts-box-plot',
    libraryId: 'charts',
    libraryLabel: 'Charts & Tables',
    packageName: '@lib/charts',
    name: 'BoxPlotChart',
    filePath: 'src/libs/charts/BoxPlotChart.tsx',
    summary: 'Box-and-whisker distribution chart computing Q1, Me, Q3, IQR, and 1.5*IQR outliers with LaTeX annotations.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: BoxPlotChartDemo,
    usageCode: `import {BoxPlotChart} from '@lib/charts';

export const Example = () => (
  <BoxPlotChart
    title="So sánh phân bố điểm"
    valueLabel="Điểm số"
    showIqrBracket
    referenceLine={{value: 5, label: 'Ngưỡng đạt'}}
    groups={[
      {id: 'a', label: 'Lớp 12A1', values: [3.2, 5.4, 6.0, 6.8, 7.1, 7.8, 8.5, 9.6]},
      {id: 'b', label: 'Lớp 12A2', values: [4.5, 5.2, 5.8, 6.1, 6.5, 7.0, 7.4]},
    ]}
  />
);`,
    props: [
      {name: 'groups', type: 'BoxPlotGroup[]', defaultValue: 'required', description: 'Sample groups via raw values[] or explicit stats {min, q1, median, q3, max}.'},
      {name: 'orientation', type: "'vertical' | 'horizontal'", defaultValue: "'vertical'", description: 'Box plot layout direction.'},
      {name: 'showOutliers', type: 'boolean', defaultValue: 'true', description: 'Render 1.5*IQR outlier markers.'},
      {name: 'showAnnotations', type: 'boolean', defaultValue: 'true', description: 'Display Q1, Me, Q3 LaTeX callouts.'},
      {name: 'showIqrBracket', type: 'boolean', defaultValue: 'false', description: 'Draw IQR bracket labeled ΔQ.'},
      {name: 'referenceLine', type: 'BoxPlotReferenceLine', defaultValue: 'undefined', description: 'Optional dashed benchmark threshold line.'},
    ],
  },
  {
    id: 'charts-scatter-regression',
    libraryId: 'charts',
    libraryLabel: 'Charts & Tables',
    packageName: '@lib/charts',
    name: 'ScatterRegressionChart',
    filePath: 'src/libs/charts/ScatterRegressionChart.tsx',
    summary: 'Experimental scatter plot with x/y error bars, OLS linear/quadratic/exponential fit, RMSE band, and LaTeX equation.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: ScatterRegressionChartDemo,
    usageCode: `import {ScatterRegressionChart} from '@lib/charts';

export const Example = () => (
  <ScatterRegressionChart
    title="Khảo sát T² theo chiều dài ℓ"
    xLabelLatex="\\\\ell\\\\;(\\\\text{m})"
    yLabelLatex="T^2\\\\;(\\\\text{s}^2)"
    regression="linear"
    showConfidenceBand
    points={[
      {x: 0.2, y: 0.82, xErr: 0.015, yErr: 0.08},
      {x: 0.4, y: 1.59, xErr: 0.015, yErr: 0.1},
      {x: 0.6, y: 2.45, xErr: 0.015, yErr: 0.11},
      {x: 0.8, y: 3.18, xErr: 0.015, yErr: 0.12},
    ]}
  />
);`,
    props: [
      {name: 'points', type: 'ScatterPoint[]', defaultValue: 'undefined', description: 'Single-series data points with optional xErr and yErr.'},
      {name: 'series', type: 'ScatterSeries[]', defaultValue: 'undefined', description: 'Multi-series scatter datasets with independent fits.'},
      {name: 'regression', type: "'none' | 'linear' | 'quadratic' | 'exponential'", defaultValue: "'linear'", description: 'Curve-fitting model computed automatically from data.'},
      {name: 'showConfidenceBand', type: 'boolean', defaultValue: 'false', description: 'Shade ±RMSE band around regression curve.'},
      {name: 'showResiduals', type: 'boolean', defaultValue: 'false', description: 'Draw vertical residual segments from points to fit line.'},
    ],
  },
  {
    id: 'charts-trace-truth-table',
    libraryId: 'charts',
    libraryLabel: 'Charts & Tables',
    packageName: '@lib/charts',
    name: 'TraceTruthTable',
    filePath: 'src/libs/charts/TraceTruthTable.tsx',
    summary: 'Informatics algorithm trace and logic truth table with step progression, cell-level read/write/match states, and column groups.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: TraceTruthTableDemo,
    usageCode: `import {TraceTruthTable} from '@lib/charts';

export const Example = () => (
  <TraceTruthTable
    mode="trace"
    title="Truy vết Tìm kiếm nhị phân"
    columns={[
      {key: 'low', label: 'low', role: 'pointer'},
      {key: 'high', label: 'high', role: 'pointer'},
      {key: 'mid', label: 'mid', role: 'pointer'},
      {key: 'amid', label: 'A[mid]', role: 'state'},
    ]}
    rows={[
      {stepLabel: 'Lần 1', values: {low: 0, high: 6, mid: 3, amid: 19}, cellStates: {mid: 'write', amid: 'read'}},
      {stepLabel: 'Lần 2', values: {low: 4, high: 6, mid: 5, amid: 31}, cellStates: {low: 'write', amid: 'read'}},
      {stepLabel: 'Lần 3', values: {low: 4, high: 4, mid: 4, amid: 23}, cellStates: {amid: 'match'}, rowState: 'match'},
    ]}
  />
);`,
    props: [
      {name: 'mode', type: "'trace' | 'truth'", defaultValue: "'trace'", description: 'Algorithm step trace mode or grouped logic truth table mode.'},
      {name: 'columns', type: 'TraceTableColumn[]', defaultValue: 'required', description: 'Column definitions with optional role (pointer, state, input, output).'},
      {name: 'columnGroups', type: 'TraceColumnGroup[]', defaultValue: 'undefined', description: 'Optional spanned header groups (e.g. Inputs / Outputs).'},
      {name: 'rows', type: 'TraceTableRow[]', defaultValue: 'required', description: 'Rows with values, per-cell cellStates, rowState, and step note.'},
      {name: 'activeStep', type: 'number', defaultValue: 'auto from frame', description: 'Pinned step index; auto-advances via framesPerStep when omitted.'},
    ],
  },
  {
    id: 'charts-heatmap-matrix',
    libraryId: 'charts',
    libraryLabel: 'Charts & Tables',
    packageName: '@lib/charts',
    name: 'HeatmapMatrix',
    filePath: 'src/libs/charts/HeatmapMatrix.tsx',
    summary: '2D color-encoded matrix for AI confusion matrices, weighted graphs, and correlation heatmaps.',
    durationInFrames: 100,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: HeatmapMatrixDemo,
    usageCode: `import {HeatmapMatrix} from '@lib/charts';

export const Example = () => (
  <HeatmapMatrix
    title="Confusion Matrix"
    colorScale="confusion"
    rowLabels={['Lớp A', 'Lớp B', 'Lớp C']}
    colLabels={['Lớp A', 'Lớp B', 'Lớp C']}
    values={[
      [46, 2, 1],
      [1, 51, 3],
      [0, 2, 44],
    ]}
  />
);`,
    props: [
      {name: 'values', type: 'Array<Array<number | null>>', defaultValue: 'required', description: '2D matrix values; null renders cleanly as nullLabel.'},
      {name: 'rowLabels', type: 'Array<string | HeatmapAxisItem>', defaultValue: 'required', description: 'Row category labels (supports labelLatex).'},
      {name: 'colLabels', type: 'Array<string | HeatmapAxisItem>', defaultValue: 'required', description: 'Column category labels (supports labelLatex).'},
      {name: 'colorScale', type: "'sequential' | 'diverging' | 'confusion' | custom", defaultValue: "'sequential'", description: 'Color mapping preset or custom {lowColor, midColor?, highColor}.'},
      {name: 'showColorbar', type: 'boolean', defaultValue: 'true', description: 'Render continuous gradient legend bar on right edge.'},
    ],
  },
  {
    id: 'charts-combo-chart',
    libraryId: 'charts',
    libraryLabel: 'Charts & Tables',
    packageName: '@lib/charts',
    name: 'ComboChart',
    filePath: 'src/libs/charts/ComboChart.tsx',
    summary: 'Dual-Y-axis chart combining grouped bars and smooth or dashed lines over shared categories.',
    durationInFrames: 100,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: ComboChartDemo,
    usageCode: `import {ComboChart} from '@lib/charts';

export const Example = () => (
  <ComboChart
    title="Lượng mưa & Nhiệt độ"
    categories={['T1', 'T3', 'T5', 'T7', 'T9']}
    leftAxis={{label: 'Lượng mưa (mm)'}}
    rightAxis={{label: 'Nhiệt độ (°C)', unit: '°C'}}
    barSeries={[{id: 'rain', label: 'Lượng mưa', values: [22, 48, 185, 295, 240]}]}
    lineSeries={[{id: 'temp', label: 'Nhiệt độ', values: [16.5, 20.8, 27.6, 29.4, 27.1], smooth: true}]}
  />
);`,
    props: [
      {name: 'categories', type: 'string[]', defaultValue: 'required', description: 'Shared X-axis category labels.'},
      {name: 'barSeries', type: 'ComboBarSeries[]', defaultValue: '[]', description: 'Grouped bar series bound to left or right axis.'},
      {name: 'lineSeries', type: 'ComboLineSeries[]', defaultValue: '[]', description: 'Overlay line series with optional smooth spline and dashed strokes.'},
      {name: 'leftAxis', type: 'ComboAxisConfig', defaultValue: 'undefined', description: 'Left Y-axis title, unit, domain, color, and decimalPlaces.'},
      {name: 'rightAxis', type: 'ComboAxisConfig', defaultValue: 'undefined', description: 'Right Y-axis title, unit, domain, color, and decimalPlaces.'},
    ],
  },
  {
    id: 'charts-radar-chart',
    libraryId: 'charts',
    libraryLabel: 'Charts & Tables',
    packageName: '@lib/charts',
    name: 'RadarChart',
    filePath: 'src/libs/charts/RadarChart.tsx',
    summary: 'Multi-criteria spider/radar chart with concentric polygon or circle grids and spring-animated series.',
    durationInFrames: 100,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: RadarChartDemo,
    usageCode: `import {RadarChart} from '@lib/charts';

export const Example = () => (
  <RadarChart
    title="Đánh giá đa tiêu chí"
    axes={[
      {key: 'speed', label: 'Tốc độ'},
      {key: 'acc', label: 'Độ chính xác'},
      {key: 'mem', label: 'RAM'},
      {key: 'stab', label: 'Ổn định'},
      {key: 'exp', label: 'Giải thích'},
    ]}
    series={[
      {id: 'a', label: 'Mô hình A', values: {speed: 90, acc: 85, mem: 78, stab: 75, exp: 88}},
      {id: 'b', label: 'Mô hình B', values: {speed: 72, acc: 95, mem: 65, stab: 90, exp: 64}, dashed: true},
    ]}
  />
);`,
    props: [
      {name: 'axes', type: 'RadarAxis[]', defaultValue: 'required', description: 'Spoke definitions with key, label, optional labelLatex, min, and max.'},
      {name: 'series', type: 'RadarSeries[]', defaultValue: 'required', description: 'Overlay polygons given by keyed record or value array.'},
      {name: 'gridShape', type: "'polygon' | 'circle'", defaultValue: "'polygon'", description: 'Concentric web ring geometry.'},
      {name: 'levels', type: 'number', defaultValue: '4', description: 'Number of concentric grid rings.'},
      {name: 'maxValue', type: 'number', defaultValue: '100', description: 'Default axis maximum scale.'},
    ],
  },
  {
    id: 'charts-waterfall',
    libraryId: 'charts',
    libraryLabel: 'Charts & Tables',
    packageName: '@lib/charts',
    name: 'WaterfallChart',
    filePath: 'src/libs/charts/WaterfallChart.tsx',
    summary: 'Cumulative bridge waterfall chart tracking positive/negative deltas from start to total.',
    durationInFrames: 100,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: WaterfallChartDemo,
    usageCode: `import {WaterfallChart} from '@lib/charts';

export const Example = () => (
  <WaterfallChart
    title="Biến động ngân sách"
    items={[
      {id: 'start', label: 'Đầu kỳ', value: 120, kind: 'start'},
      {id: 'inc', label: 'Thu thêm', value: 45, kind: 'delta'},
      {id: 'dec', label: 'Chi phí', value: -38, kind: 'delta'},
      {id: 'end', label: 'Cuối kỳ', kind: 'total'},
    ]}
  />
);`,
    props: [
      {name: 'items', type: 'WaterfallItem[]', defaultValue: 'required', description: 'Sequence of start, delta, and auto-summed total items.'},
      {name: 'showConnectors', type: 'boolean', defaultValue: 'true', description: 'Draw dashed horizontal bridge lines between consecutive bars.'},
      {name: 'decimalPlaces', type: 'number', defaultValue: '0', description: 'Number of decimal digits displayed on values and axis ticks.'},
      {name: 'unit', type: 'string', defaultValue: "''", description: 'Suffix unit appended to numeric labels.'},
    ],
  },
  {
    id: 'charts-funnel',
    libraryId: 'charts',
    libraryLabel: 'Charts & Tables',
    packageName: '@lib/charts',
    name: 'FunnelChart',
    filePath: 'src/libs/charts/FunnelChart.tsx',
    summary: 'Conversion funnel chart with trapezoid or centered-bar geometry and automatic step retention percentages.',
    durationInFrames: 100,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: FunnelChartDemo,
    usageCode: `import {FunnelChart} from '@lib/charts';

export const Example = () => (
  <FunnelChart
    title="Phễu chuyển đổi"
    stages={[
      {id: 's1', label: 'Truy cập', value: 12000},
      {id: 's2', label: 'Học thử', value: 6400},
      {id: 's3', label: 'Đăng ký', value: 1920},
    ]}
  />
);`,
    props: [
      {name: 'stages', type: 'FunnelStage[]', defaultValue: 'required', description: 'Ordered stage values from top to bottom.'},
      {name: 'shape', type: "'trapezoid' | 'bar-centered'", defaultValue: "'trapezoid'", description: 'Funnel geometry style.'},
      {name: 'showPercentages', type: 'boolean', defaultValue: 'true', description: 'Show percentage relative to top stage.'},
      {name: 'showStepConversion', type: 'boolean', defaultValue: 'true', description: 'Show step-to-step conversion percentage.'},
    ],
  },
  {
    id: 'charts-kpi-stat-card',
    libraryId: 'charts',
    libraryLabel: 'Charts & Tables',
    packageName: '@lib/charts',
    name: 'KpiStatCard',
    filePath: 'src/libs/charts/KpiStatCard.tsx',
    summary: 'Animated quantitative KPI card with tabular-nums counter, directional delta badge, and inline SVG sparkline.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: KpiStatCardDemo,
    usageCode: `import {KpiStatCard} from '@lib/charts';

export const Example = () => (
  <KpiStatCard
    label="Điểm trung bình"
    badge="Toán 12"
    value={8.45}
    decimalPlaces={2}
    delta={6.8}
    deltaLabel="So với kỳ trước"
    sparkline={[7.4, 7.6, 7.85, 8.1, 8.45]}
  />
);`,
    props: [
      {name: 'label', type: 'ReactNode', defaultValue: 'required', description: 'KPI metric title.'},
      {name: 'value', type: 'number', defaultValue: 'required', description: 'Target numeric value animated from 0.'},
      {name: 'delta', type: 'number', defaultValue: 'undefined', description: 'Percentage delta shown with directional triangle badge.'},
      {name: 'deltaInvertColor', type: 'boolean', defaultValue: 'false', description: 'Treat negative delta as favorable (success color).'},
      {name: 'sparkline', type: 'number[]', defaultValue: 'undefined', description: 'Optional series rendered as an animated area sparkline.'},
    ],
  },
  {
    id: 'code-window',
    libraryId: 'code',
    libraryLabel: 'Code Walkthrough',
    packageName: '@lib/code',
    name: 'CodeWindow',
    filePath: 'src/libs/code/CodeWindow.tsx',
    summary: 'Multi-language code window with tabs, window controls, footer, smooth scroll viewport, and CodeContext metric sync.',
    durationInFrames: 60,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: CodeWindowDemo,
    usageCode: `import {CodeReveal, CodeWindow} from '@lib/code';

export const Example = () => (
  <CodeWindow
    filename="integral.py"
    language="python"
    showWindowControls
    tabs={[
      {id: 'main', filename: 'integral.py', languageLabel: 'Python 3.12', modified: true},
      {id: 'sql', filename: 'queries.sql', languageLabel: 'SQL'},
    ]}
    activeTabId="main"
  >
    <CodeReveal lines={['def area(x):', '    return x ** 3 / 3']} showIndentGuides indentSize={4} />
  </CodeWindow>
);`,
    props: [
      {name: 'language', type: "'ts' | 'js' | 'python' | 'cpp' | 'sql' | 'html' | 'plain'", defaultValue: 'inferred', description: 'Built-in multi-language syntax highlighter propagated via CodeContext.'},
      {name: 'tabs', type: 'CodeWindowTab[]', defaultValue: 'undefined', description: 'Optional multi-file editor tabs with active/modified badges.'},
      {name: 'showWindowControls', type: 'boolean', defaultValue: 'false', description: 'Shows minimal window control dots in the header.'},
      {name: 'maxVisibleLines', type: 'number', defaultValue: 'undefined', description: 'Clips vertical viewport cleanly to N lines while keeping side annotations unclipped.'},
      {name: 'scrollToLine', type: 'number', defaultValue: 'undefined', description: 'Spring-scrolls code viewport to center around the target line.'},
      {name: 'footer', type: 'React.ReactNode', defaultValue: 'undefined', description: 'Optional status/metadata bar rendered at the bottom of the window.'},
    ],
  },
  {
    id: 'code-reveal',
    libraryId: 'code',
    libraryLabel: 'Code Walkthrough',
    packageName: '@lib/code',
    name: 'CodeReveal',
    filePath: 'src/libs/code/CodeReveal.tsx',
    summary: 'Reveals code line-by-line, by revealGroups, or flicker-free typewriter with indentation guides.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: CodeRevealDemo,
    usageCode: `import {CodeReveal, CodeWindow} from '@lib/code';

export const Example = () => (
  <CodeWindow filename="binary_search.cpp" language="cpp">
    <CodeReveal
      lines={['int l = 0, r = n - 1;', 'while (l <= r) {', '  int mid = l + (r - l) / 2;', '}']}
      mode="typewriter"
      charsPerFrame={2.4}
      delayFrames={8}
      showIndentGuides
    />
  </CodeWindow>
);`,
    props: [
      {name: 'lines', type: 'string[]', defaultValue: 'required', description: 'Source lines to animate.'},
      {name: 'mode', type: "'line' | 'typewriter'", defaultValue: "'line'", description: 'Line-stepped or pre-tokenized flicker-free typewriter reveal.'},
      {name: 'revealGroups', type: 'number[][]', defaultValue: 'undefined', description: 'Optional 1-indexed line groups revealed together per step.'},
      {name: 'showIndentGuides', type: 'boolean', defaultValue: 'false', description: 'Renders deterministic vertical indent rails in monospace ch units.'},
      {name: 'indentSize', type: 'number', defaultValue: '2', description: 'Spaces per indentation level for guides.'},
      {name: 'tokenizeLine', type: 'CodeTokenizer', defaultValue: 'CodeContext', description: 'Optional custom tokenizer overriding CodeWindow language.'},
    ],
  },
  {
    id: 'code-line-highlighter',
    libraryId: 'code',
    libraryLabel: 'Code Walkthrough',
    packageName: '@lib/code',
    name: 'LineHighlighter',
    filePath: 'src/libs/code/LineHighlighter.tsx',
    summary: 'Multi-step timeline highlighter supporting disjoint focusRanges, inlineHighlights, and indent guides.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: LineHighlighterDemo,
    usageCode: `import {CodeWindow, LineHighlighter} from '@lib/code';

export const Example = () => (
  <CodeWindow filename="integral.py" language="python">
    <LineHighlighter
      lines={lines}
      showIndentGuides
      indentSize={4}
      steps={[
        {range: [2, 4], startFrame: 0},
        {range: [5, 7], startFrame: 28, color: '#fbbf24'},
        {range: [8, 8], startFrame: 56, extraRanges: [[3, 3]], color: '#34d399'},
      ]}
      inlineHighlights={[{line: 6, match: 'a + i * h', color: '#fbbf24'}]}
    />
  </CodeWindow>
);`,
    props: [
      {name: 'lines', type: 'string[]', defaultValue: 'required', description: 'Source lines.'},
      {name: 'focusRange', type: '[number, number]', defaultValue: 'undefined', description: '1-indexed [startLine, endLine] to highlight in single-step mode.'},
      {name: 'steps', type: 'LineHighlightStep[]', defaultValue: 'undefined', description: 'Timeline array of focus ranges & colors smoothly interpolated by frame.'},
      {name: 'focusRanges', type: 'Array<[number, number]>', defaultValue: 'undefined', description: 'Simultaneous disjoint line ranges to keep highlighted.'},
      {name: 'inlineHighlights', type: 'InlineCodeHighlight[]', defaultValue: 'undefined', description: 'Sub-line token/expression highlights inside specific lines.'},
      {name: 'showIndentGuides', type: 'boolean', defaultValue: 'false', description: 'Renders vertical indentation guides.'},
    ],
  },
  {
    id: 'code-annotation',
    libraryId: 'code',
    libraryLabel: 'Code Walkthrough',
    packageName: '@lib/code',
    name: 'CodeAnnotation',
    filePath: 'src/libs/code/CodeAnnotation.tsx',
    summary: 'Inline SVG arrow or multi-line curly brace callout with side placement, wrapping, and LaTeX support.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: CodeAnnotationDemo,
    usageCode: `import {CodeAnnotation, CodeWindow, LineHighlighter} from '@lib/code';

export const Example = () => (
  <CodeWindow filename="integral.py" width={880}>
    <LineHighlighter lines={lines} focusRange={[5, 7]} />
    <CodeAnnotation
      targetRange={[5, 7]}
      side="right"
      maxWidth={430}
      text="Cộng dồn giá trị hàm tại các mốc chia"
      latex="S_n = h\\left(\\frac{f(a)+f(b)}{2} + \\sum_{i=1}^{n-1} f(a+ih)\\right)"
      delayFrames={10}
    />
  </CodeWindow>
);`,
    props: [
      {name: 'targetLine', type: 'number', defaultValue: '1', description: '1-indexed target line for single-line pointer arrow.'},
      {name: 'targetRange', type: '[number, number]', defaultValue: 'undefined', description: 'Multi-line range drawing an SVG curly brace spanning the block.'},
      {name: 'side', type: "'right' | 'left' | 'bottom' | 'inline-below'", defaultValue: "'right'", description: 'Annotation side placement avoiding SplitFrame overflows.'},
      {name: 'maxWidth', type: 'number', defaultValue: 'undefined', description: 'Enables clean multi-line wrapping for longer explanations.'},
      {name: 'latex', type: 'string', defaultValue: 'undefined', description: 'Optional LaTeX expression rendered inside callout.'},
    ],
  },
  {
    id: 'code-diff',
    libraryId: 'code',
    libraryLabel: 'Code Walkthrough',
    packageName: '@lib/code',
    name: 'CodeDiff',
    filePath: 'src/libs/code/CodeDiff.tsx',
    summary: 'Unified or side-by-side split code diff with dual line numbers, word-level diff, and theme-derived tints.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: CodeDiffDemo,
    usageCode: `import {CodeDiff, CodeWindow} from '@lib/code';

export const Example = () => (
  <CodeWindow filename="two_sum.py" language="python" width={1400}>
    <CodeDiff
      layout="split"
      rows={[
        {type: 'unchanged', text: 'def two_sum(nums, target):'},
        {type: 'removed', text: '    return brute_force(nums, target)'},
        {type: 'added', text: '    return hash_map_lookup(nums, target)'},
      ]}
    />
  </CodeWindow>
);`,
    props: [
      {name: 'rows', type: 'CodeDiffRow[]', defaultValue: 'required', description: 'Diff rows typed as unchanged, removed, or added.'},
      {name: 'layout', type: "'unified' | 'split'", defaultValue: "'unified'", description: 'Single-column dual-numbered diff or 2-column side-by-side comparison.'},
      {name: 'highlightWordDiff', type: 'boolean', defaultValue: 'true', description: 'Highlights intra-line changed spans between paired removed/added rows.'},
      {name: 'revealAddFrames', type: 'number', defaultValue: '20', description: 'ClipWipe duration for added lines.'},
      {name: 'tokenizeLine', type: 'CodeTokenizer', defaultValue: 'CodeContext', description: 'Optional custom tokenizer overriding CodeWindow language.'},
    ],
  },
  {
    id: 'code-terminal-console',
    libraryId: 'code',
    libraryLabel: 'Code Walkthrough',
    packageName: '@lib/code',
    name: 'TerminalConsole',
    filePath: 'src/libs/code/TerminalConsole.tsx',
    summary: 'Deterministic CLI and Python REPL simulator with typed commands, stdin badges, stdout/stderr styling, and smooth scrolling.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: TerminalConsoleDemo,
    usageCode: `import {TerminalConsole} from '@lib/code';

export const Example = () => (
  <TerminalConsole
    title="Terminal — python3 main.py"
    shellLabel="Python 3.12"
    lines={[
      {kind: 'command', prompt: '$ ', text: 'python3 main.py', startFrame: 0},
      {kind: 'stdin', prompt: 'n = ', text: '29', startFrame: 20},
      {kind: 'success', text: '✓ 29 is prime', startFrame: 42},
    ]}
  />
);`,
    props: [
      {name: 'lines', type: 'TerminalLine[]', defaultValue: 'required', description: 'Sequence of terminal lines typed as command, stdin, stdout, stderr, success, or info.'},
      {name: 'title', type: 'string', defaultValue: "'Terminal'", description: 'Header title text.'},
      {name: 'shellLabel', type: 'string', defaultValue: "'bash'", description: 'Shell/runtime label shown on the right of the header.'},
      {name: 'lineIntervalFrames', type: 'number', defaultValue: '14', description: 'Automatic stagger interval when per-line startFrame is omitted.'},
      {name: 'maxVisibleLines', type: 'number', defaultValue: 'undefined', description: 'Scrolls viewport smoothly when output exceeds maxVisibleLines.'},
    ],
  },
  {
    id: 'code-pseudocode-block',
    libraryId: 'code',
    libraryLabel: 'Code Walkthrough',
    packageName: '@lib/code',
    name: 'PseudocodeBlock',
    filePath: 'src/libs/code/PseudocodeBlock.tsx',
    summary: 'Academic & THPT algorithm pseudocode block combining bold keywords, inline LaTeX ($...$), indent guides, and step highlighting.',
    durationInFrames: 100,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: PseudocodeBlockDemo,
    usageCode: `import {PseudocodeBlock} from '@lib/code';

export const Example = () => (
  <PseudocodeBlock
    algorithmNumber="Thuật toán 1"
    title="Binary Search"
    inputLatex="A[0..n-1], x"
    lines={[
      'while $l \\\\le r$ do',
      {text: 'Set $mid \\\\leftarrow \\\\lfloor (l+r)/2 \\\\rfloor$', indent: 1},
      {text: 'if $A[mid] = x$ then return $mid$', indent: 1},
    ]}
    steps={[{range: [1, 1], startFrame: 0}, {range: [2, 3], startFrame: 30}]}
  />
);`,
    props: [
      {name: 'lines', type: 'Array<string | PseudocodeLine>', defaultValue: 'required', description: 'Pseudocode lines supporting inline $...$ LaTeX expressions and automatic keyword bolding.'},
      {name: 'title', type: 'string', defaultValue: "'Thuật toán'", description: 'Algorithm display title.'},
      {name: 'inputLatex / outputLatex', type: 'string', defaultValue: 'undefined', description: 'Optional Input/Output specifications rendered via LaTeX.'},
      {name: 'steps', type: 'PseudocodeStep[]', defaultValue: 'undefined', description: 'Multi-step timeline focus bar synced by frame.'},
      {name: 'showIndentGuides', type: 'boolean', defaultValue: 'true', description: 'Draws structural vertical guide rails for nested blocks.'},
    ],
  },
  {
    id: 'code-execution-watch',
    libraryId: 'code',
    libraryLabel: 'Code Walkthrough',
    packageName: '@lib/code',
    name: 'ExecutionWatchPanel',
    filePath: 'src/libs/code/ExecutionWatchPanel.tsx',
    summary: 'Synchronized Variable Watch, spring-sliding Array Pointer Strip, and Call Stack frames driven by execution snapshots.',
    durationInFrames: 100,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: ExecutionWatchPanelDemo,
    usageCode: `import {ExecutionWatchPanel} from '@lib/code';

export const Example = () => (
  <ExecutionWatchPanel
    title="Binary Search Trace"
    snapshots={[
      {
        startFrame: 0,
        variables: [{name: 'l', value: 0}, {name: 'r', value: 5}],
        arrayState: {name: 'a', values: [2, 5, 9, 13, 18, 24], pointers: [{name: 'l', index: 0}]},
        callStack: [{fn: 'binary_search', args: 'a, 13', state: 'active'}],
      },
    ]}
  />
);`,
    props: [
      {name: 'snapshots', type: 'ExecutionSnapshot[]', defaultValue: 'undefined', description: 'Timeline snapshots containing variables, arrayState, and callStack per startFrame.'},
      {name: 'variables', type: 'WatchVariable[]', defaultValue: 'undefined', description: 'Static fallback variable cards with optional LaTeX names.'},
      {name: 'arrayState', type: 'ArrayWatchState', defaultValue: 'undefined', description: 'Static fallback 1D array values and sliding pointers.'},
      {name: 'callStack', type: 'CallStackFrame[]', defaultValue: 'undefined', description: 'Static fallback recursion/call stack frames.'},
    ],
  },
  {
    id: 'code-file-tree',
    libraryId: 'code',
    libraryLabel: 'Code Walkthrough',
    packageName: '@lib/code',
    name: 'FileTreeExplorer',
    filePath: 'src/libs/code/FileTreeExplorer.tsx',
    summary: 'Project file tree with animated folder expansion, status badges, extension SVG icons, and sliding active-file arrow.',
    durationInFrames: 100,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: FileTreeExplorerDemo,
    usageCode: `import {FileTreeExplorer} from '@lib/code';

export const Example = () => (
  <FileTreeExplorer
    title="WEB-THPT-12"
    activeSteps={[
      {path: 'index.html', startFrame: 0},
      {path: 'styles/theme.css', startFrame: 32},
    ]}
    nodes={[
      {name: 'index.html', kind: 'file', status: 'modified'},
      {
        name: 'styles',
        kind: 'folder',
        children: [{name: 'theme.css', kind: 'file', status: 'added'}],
      },
    ]}
  />
);`,
    props: [
      {name: 'nodes', type: 'FileTreeNode[]', defaultValue: 'required', description: 'Hierarchical folder/file nodes supporting status badges and expandAtFrame.'},
      {name: 'activePath', type: 'string', defaultValue: 'undefined', description: 'Static active file path highlighted with pointer arrow.'},
      {name: 'activeSteps', type: 'FileTreeActiveStep[]', defaultValue: 'undefined', description: 'Timeline of file paths to slide the active indicator between.'},
      {name: 'showIndentGuides', type: 'boolean', defaultValue: 'true', description: 'Renders vertical tree hierarchy guide rails.'},
    ],
  },
  {
    id: 'code-notebook-cell',
    libraryId: 'code',
    libraryLabel: 'Code Walkthrough',
    packageName: '@lib/code',
    name: 'NotebookCodeCell',
    filePath: 'src/libs/code/NotebookCodeCell.tsx',
    summary: 'Jupyter/Colab-style In [n] code cell with animated Out [n] stdout, LaTeX math, and DataFrame table outputs.',
    durationInFrames: 110,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: NotebookCodeCellDemo,
    usageCode: `import {NotebookCodeCell} from '@lib/code';

export const Example = () => (
  <NotebookCodeCell
    executionCount={1}
    title="Con lắc đơn"
    language="python"
    code={['g, L = 9.81, 1.0', 'T = 2 * 3.1416 * (L / g) ** 0.5', 'print(f"T = {T:.4f} s")']}
    outputText="T = 2.0061 s"
    outputLatex="T = 2\\\\pi\\\\sqrt{\\\\frac{L}{g}} \\\\approx 2.0061\\\\text{ s}"
  />
);`,
    props: [
      {name: 'code', type: 'string | string[]', defaultValue: 'required', description: 'Source code inside the In [n] cell.'},
      {name: 'language', type: 'CodeLanguage', defaultValue: "'python'", description: 'Tokenizer language for cell syntax highlighting.'},
      {name: 'outputText', type: 'string | string[]', defaultValue: 'undefined', description: 'Console stdout lines displayed in Out [n].'},
      {name: 'outputLatex', type: 'string', defaultValue: 'undefined', description: 'Rendered display LaTeX formula inside Out [n].'},
      {name: 'outputTable', type: 'NotebookOutputTable', defaultValue: 'undefined', description: 'Compact DataFrame table rendered in Out [n].'},
    ],
  },
  {
    id: 'code-step-player',
    libraryId: 'code',
    libraryLabel: 'Code Walkthrough',
    packageName: '@lib/code',
    name: 'CodeStepPlayer',
    filePath: 'src/libs/code/CodeStepPlayer.tsx',
    summary: 'All-in-one walkthrough orchestrator syncing CodeWindow, LineHighlighter, CodeAnnotation, ExecutionWatchPanel, and TerminalConsole.',
    durationInFrames: 135,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: CodeStepPlayerDemo,
    usageCode: `import {CodeStepPlayer} from '@lib/code';

export const Example = () => (
  <CodeStepPlayer
    filename="gcd_euclid.py"
    language="python"
    lines={['def gcd(a, b):', '    if b == 0:', '        return a', '    return gcd(b, a % b)']}
    walkthroughSteps={[
      {startFrame: 0, title: 'Call gcd(48, 18)', focusRange: [4, 4], callStack: [{fn: 'gcd', args: '48, 18'}]},
      {startFrame: 40, title: 'Base case', focusRange: [2, 3], callStack: [{fn: 'gcd', args: '6, 0', state: 'returning', returnValue: 6}]},
    ]}
  />
);`,
    props: [
      {name: 'lines', type: 'string[]', defaultValue: 'required', description: 'Source code lines.'},
      {name: 'walkthroughSteps', type: 'CodeWalkthroughStep[]', defaultValue: 'required', description: 'Unified timeline steps driving highlight, scroll, annotations, variables, stack, and progress header.'},
      {name: 'terminalLines', type: 'TerminalLine[]', defaultValue: 'undefined', description: 'Optional synchronized terminal panel rendered underneath.'},
      {name: 'maxVisibleLines', type: 'number', defaultValue: 'undefined', description: 'Enables smooth spring-animated scrolling across walkthrough steps.'},
    ],
  },
  {
    id: 'code-http-api-playground',
    libraryId: 'code',
    libraryLabel: 'Code Walkthrough',
    packageName: '@lib/code',
    name: 'HttpApiPlayground',
    filePath: 'src/libs/code/HttpApiPlayground.tsx',
    summary: 'Animated REST HTTP Request/Response playground with syntax-highlighted JSON, status code badge, latency pill, and line highlights.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: HttpApiPlaygroundDemo,
    usageCode: `import {HttpApiPlayground} from '@lib/code';

export const Example = () => (
  <HttpApiPlayground
    method="POST"
    url="https://api.example.com/v1/evaluate"
    statusCode={200}
    statusText="OK"
    latencyMs={24}
    requestBody={{studentId: 'HS-01', score: 9.5}}
    responseBody={{ok: true, rank: 'Gioi'}}
    highlightResponseLines={[2, 3]}
  />
);`,
    props: [
      {name: 'url', type: 'string', defaultValue: 'required', description: 'Endpoint URL shown in the request bar.'},
      {name: 'method', type: "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'", defaultValue: "'GET'", description: 'HTTP method badge.'},
      {name: 'statusCode / statusText', type: 'number / string', defaultValue: "200 / 'OK'", description: 'Animated HTTP status badge revealed at responseDelayFrames.'},
      {name: 'requestBody / responseBody', type: 'unknown', defaultValue: 'undefined', description: 'JSON objects or raw strings rendered with deterministic JSON highlighting.'},
      {name: 'layout', type: "'split' | 'stacked'", defaultValue: "'split'", description: 'Side-by-side or stacked Request/Response arrangement.'},
    ],
  },
  {
    id: 'example-probability-statistics',
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'src/examples',
    name: 'ProbabilityStatisticsPresentation',
    filePath: 'src/examples/ProbabilityStatisticsPresentation.tsx',
    summary:
      'Complete 7-slide (42s) Probability & Statistics presentation built strictly with @lib/core, @lib/general, @lib/math, and @lib/charts: Events & Venn diagram, Bayes probability tree, Histogram & KPIs, Box Plot comparison, Standard Normal curve, and OLS Linear Regression.',
    durationInFrames: PROBABILITY_STATS_DURATION_FRAMES,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: ProbabilityStatisticsPresentation,
    usageCode: `import {Composition} from 'remotion';
import {
  ProbabilityStatisticsPresentation,
  PROBABILITY_STATS_DURATION_FRAMES,
} from './examples';

export const RemotionRoot = () => (
  <Composition
    id="ProbabilityStatisticsPresentation"
    component={ProbabilityStatisticsPresentation}
    durationInFrames={PROBABILITY_STATS_DURATION_FRAMES}
    fps={30}
    width={1920}
    height={1080}
  />
);`,
    scenes: [
      {label: '1. Giới thiệu', frame: 35},
      {label: '2. Biến cố & Venn', frame: 200},
      {label: '3. Định lý Bayes', frame: 410},
      {label: '4. Histogram', frame: 590},
      {label: '5. Box Plot', frame: 770},
      {label: '6. Phân phối chuẩn', frame: 965},
      {label: '7. Hồi quy OLS', frame: 1155},
    ],
    props: [
      {
        name: 'Slide 1 (0–119)',
        type: 'TitleCard + LowerThird',
        defaultValue: '4.0s',
        description: 'Opening title slide introducing Probability & Statistics topics.',
      },
      {
        name: 'Slide 2 (120–299)',
        type: 'VennDiagram + FormulaReveal + CalloutBox',
        defaultValue: '6.0s',
        description: 'Sample space, event intersection, addition rule, and conditional probability P(A|B).',
      },
      {
        name: 'Slide 3 (300–509)',
        type: 'ProbabilityTree + StepDerivation',
        defaultValue: '7.0s',
        description: 'Medical screening probability tree with Law of Total Probability and Bayes posterior derivation.',
      },
      {
        name: 'Slide 4 (510–689)',
        type: 'HistogramChart + KpiStatCard',
        defaultValue: '6.0s',
        description: 'Grouped score distribution (n = 100), frequency polygon, sample mean, and standard deviation.',
      },
      {
        name: 'Slide 5 (690–869)',
        type: 'BoxPlotChart + FormulaReveal',
        defaultValue: '6.0s',
        description: 'Quartile distribution comparison across two classes with IQR bracket and Tukey outlier rule.',
      },
      {
        name: 'Slide 6 (870–1064)',
        type: 'CoordinatePlane + ShadedArea + AnimatedCurve',
        defaultValue: '6.5s',
        description: 'Standard Normal N(0, 1) bell curve with layered 68-95-99.7 empirical rule probability regions.',
      },
      {
        name: 'Slide 7 (1065–1259)',
        type: 'ScatterRegressionChart + CalloutBox',
        defaultValue: '6.5s',
        description: 'OLS linear regression with residuals, confidence band, R^2, and presentation summary.',
      },
    ],
  },
  {
    id: 'example-definite-integral',
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'src/examples',
    name: 'DefiniteIntegral',
    filePath: 'src/examples/DefiniteIntegral.tsx',
    summary:
      'Full 6-second 1920x1080 video composing @lib/core, @lib/general, and @lib/math with LaTeX typography.',
    durationInFrames: 180,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: DefiniteIntegral,
    usageCode: `import {Sequence} from 'remotion';
import {Fade, Latex, StageLayout} from '@lib/core';
import {SplitFrame, TitleCard} from '@lib/general';
import {AnimatedCurve, CoordinatePlane, FormulaReveal, ShadedArea} from '@lib/math';

export const DefiniteIntegral = () => (
  <StageLayout>
    <Sequence from={0} durationInFrames={60}>
      <TitleCard title="Definite Integral" fadeInFrames={20} fadeOutEndFrames={11} totalFrames={60} />
    </Sequence>
    <Sequence from={60} durationInFrames={120}>
      <SplitFrame
        ratio={[1.35, 1]}
        left={
          <Fade inFrames={12}>
            <CoordinatePlane xDomain={[-0.3, 2.4]} yDomain={[-0.3, 4.5]}>
              <ShadedArea fn={(x) => x * x} fromX={0} toX={2} delayFrames={40} durationFrames={38} />
              <AnimatedCurve fn={(x) => x * x} fromX={-0.2} toX={2.2} delayFrames={8} durationFrames={32} label="f(x) = x^2" />
            </CoordinatePlane>
          </Fade>
        }
        right={
          <FormulaReveal
            caption={<>Area under <Latex latex="f(x) = x^2" fontSize={32} /> on <Latex latex="[0, 2]" fontSize={32} /></>}
            latex="\\int_0^2 x^2 \\, dx = \\frac{8}{3}"
            captionDelayFrames={40}
            delayFrames={78}
          />
        }
      />
    </Sequence>
  </StageLayout>
);`,
    scenes: [
      {label: '1. Title Card', frame: 30},
      {label: '2. Graph & Integral', frame: 150},
    ],
    props: [
      {name: 'durationInFrames', type: '180', defaultValue: '6s @ 30fps', description: 'Registered in src/Root.tsx.'},
      {name: 'resolution', type: '1920×1080', defaultValue: '16:9', description: 'Full HD Remotion composition target.'},
    ],
  },
];

export const SHOWCASE_ITEMS: ShowcaseItem[] = RAW_SHOWCASE_ITEMS.map((item) => ({
  ...item,
  ...resolveItemSubgroup(item.id, item.libraryId),
}));
