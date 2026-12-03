import React from 'react';
import {AbsoluteFill} from 'remotion';
import {DefiniteIntegral} from '../DefiniteIntegral';
import {
  ClipWipe,
  Fade,
  Latex,
  LIGHT_THEME,
  SpringSlide,
  StageLayout,
  StaticFrameProvider,
  useSafeFrame,
  useVideoTheme,
  VideoThemeProvider,
} from '@lib/core';
import {
  CalloutBox,
  LowerThird,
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
  ElectrochemicalCell,
  EnergyProfile,
  MoleculeDiagram,
  OrbitalDiagram,
  OrganicStructureBuilder,
  PeriodicTableHighlight,
  ReactionEquation,
  TitrationBench,
} from '@lib/chemistry';
import {
  BarChart,
  ComparisonMatrix,
  DataTable,
  LineChart,
  PieDonutChart,
} from '@lib/charts';
import {
  CodeAnnotation,
  CodeDiff,
  CodeReveal,
  CodeWindow,
  LineHighlighter,
} from '@lib/code';

export interface PropDoc {
  name: string;
  type: string;
  defaultValue: string;
  description: string;
}

export interface ShowcaseItem {
  id: string;
  libraryId:
    | 'core'
    | 'general'
    | 'math'
    | 'physics'
    | 'chemistry'
    | 'charts'
    | 'code'
    | 'compositions';
  libraryLabel: string;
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
}

const LatexDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <StageLayout>
      <div style={{display: 'flex', flexDirection: 'column', gap: 36, alignItems: 'center'}}>
        <Fade inFrames={16}>
          <Latex
            latex="\int_0^2 x^2 \, dx = \left[ \frac{x^3}{3} \right]_0^2 = \frac{8}{3}"
            displayMode
            fontSize={64}
            color={theme.colors.accent}
          />
        </Fade>
        <Fade delayFrames={16} inFrames={16}>
          <Latex
            latex="E = mc^2, \quad \vec{F} = m\vec{a}, \quad \Delta H^\circ = -285.8\text{ kJ/mol}"
            fontSize={38}
            color={theme.colors.textMuted}
          />
        </Fade>
      </div>
    </StageLayout>
  );
};

const FadeDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <StageLayout>
      <Fade inFrames={20} outFrames={15} totalFrames={90}>
        <div
          style={{
            fontSize: 72,
            fontWeight: 700,
            color: theme.colors.textPrimary,
            letterSpacing: '-0.02em',
          }}
        >
          Fade In &amp; Out
        </div>
      </Fade>
    </StageLayout>
  );
};

const SpringSlideDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <StageLayout>
      <div style={{display: 'flex', flexDirection: 'column', gap: 24, alignItems: 'center'}}>
        <SpringSlide fromY={60} delayFrames={0} damping={16} stiffness={120}>
          <div style={{fontSize: 64, fontWeight: 700, color: theme.colors.textPrimary}}>
            Spring Physics Motion
          </div>
        </SpringSlide>
        <SpringSlide fromX={-80} fromY={0} delayFrames={14} damping={18} stiffness={130}>
          <div style={{fontSize: 34, fontWeight: 500, color: theme.colors.accent}}>
            Zero-based local frame with configurable damping
          </div>
        </SpringSlide>
      </div>
    </StageLayout>
  );
};

const ClipWipeDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <StageLayout>
      <div style={{display: 'flex', flexDirection: 'column', gap: 28, alignItems: 'center'}}>
        <ClipWipe direction="ltr" durationFrames={32}>
          <div
            style={{
              padding: '24px 48px',
              backgroundColor: theme.colors.surface,
              border: `2px solid ${theme.colors.accent}`,
              borderRadius: 12,
              fontSize: 48,
              fontWeight: 700,
              color: theme.colors.textPrimary,
            }}
          >
            Left-to-Right Clip Wipe
          </div>
        </ClipWipe>
        <ClipWipe direction="btt" delayFrames={24} durationFrames={28}>
          <div style={{fontSize: 32, color: theme.colors.textMuted}}>
            Supports ltr, rtl, ttb, and btt directions
          </div>
        </ClipWipe>
      </div>
    </StageLayout>
  );
};

const StageLayoutDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <StageLayout padding={80} align="start">
      <div style={{display: 'flex', flexDirection: 'column', gap: 16}}>
        <div style={{fontSize: 48, fontWeight: 700, color: theme.colors.textPrimary}}>
          StageLayout Container
        </div>
        <div style={{fontSize: 28, color: theme.colors.textMuted}}>
          Standardized AbsoluteFill wrapper with background, typography, and safe padding.
        </div>
      </div>
    </StageLayout>
  );
};

const VideoThemeProviderDemo: React.FC = () => (
  <SplitFrame
    ratio={[1, 1]}
    gap={40}
    padding={64}
    left={
      <div
        style={{
          width: '100%',
          height: '100%',
          padding: 40,
          borderRadius: 16,
          backgroundColor: '#0f172a',
          border: '1px solid rgba(148, 163, 184, 0.25)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: 24,
        }}
      >
        <StepBadge step="1" label="DARK_THEME" description="Default slate canvas" />
        <CalloutBox label="Default Token Set">
          <Latex latex="E = h\nu" fontSize={34} />
        </CalloutBox>
      </div>
    }
    right={
      <VideoThemeProvider theme={LIGHT_THEME}>
        <div
          style={{
            width: '100%',
            height: '100%',
            padding: 40,
            borderRadius: 16,
            backgroundColor: LIGHT_THEME.colors.background,
            border: `1px solid ${LIGHT_THEME.colors.border}`,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 24,
          }}
        >
          <StepBadge step="2" label="LIGHT_THEME" description="Override via Provider" />
          <CalloutBox label="Scoped Theme Override">
            <Latex latex="E = h\nu" fontSize={34} />
          </CalloutBox>
        </div>
      </VideoThemeProvider>
    }
  />
);

const StaticFrameProviderDemo: React.FC = () => {
  const theme = useVideoTheme();
  const sampleBars = [
    {label: 'Q1', value: 42},
    {label: 'Q2', value: 78},
    {label: 'Q3', value: 64},
    {label: 'Q4', value: 95},
  ];
  return (
    <StageLayout padding={56}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
          gap: 28,
          width: '100%',
        }}
      >
        {[
          {frame: 6, label: 'frame={6} (Entering)'},
          {frame: 22, label: 'frame={22} (Mid-spring)'},
          {frame: 120, label: 'frame={120} (Settled)'},
        ].map((snap) => (
          <div
            key={snap.frame}
            style={{
              backgroundColor: theme.colors.surface,
              border: `1px solid ${theme.colors.border}`,
              borderRadius: 14,
              padding: 24,
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
            }}
          >
            <div
              style={{
                fontSize: 22,
                fontWeight: 700,
                color: theme.colors.accent,
                fontFamily: theme.typography.monoFamily,
              }}
            >
              {snap.label}
            </div>
            <StaticFrameProvider frame={snap.frame} fps={30}>
              <BarChart data={sampleBars} width={520} height={360} showValues />
            </StaticFrameProvider>
          </div>
        ))}
      </div>
    </StageLayout>
  );
};

const TitleCardDemo: React.FC = () => (
  <StageLayout>
    <TitleCard
      title="Chapter 1: Calculus"
      subtitle="Visualizing area under curves with Remotion"
      fadeInFrames={18}
      fadeOutEndFrames={12}
      totalFrames={90}
    />
  </StageLayout>
);

const SplitFrameDemo: React.FC = () => (
  <StageLayout>
    <SplitFrame
      ratio={[1.2, 1]}
      left={
        <div
          style={{
            width: '100%',
            height: 460,
            borderRadius: 16,
            border: '2px solid #334155',
            backgroundColor: '#1e293b',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 38,
            fontWeight: 700,
            color: '#38bdf8',
          }}
        >
          Visual Pane (ratio 1.2)
        </div>
      }
      right={
        <div style={{display: 'flex', flexDirection: 'column', gap: 16}}>
          <div style={{fontSize: 46, fontWeight: 700, color: '#f8fafc'}}>
            Adaptive SplitFrame
          </div>
          <div style={{fontSize: 28, color: '#94a3b8', lineHeight: 1.5}}>
            Automatically switches between horizontal row (16:9) and vertical stack (9:16).
          </div>
        </div>
      }
    />
  </StageLayout>
);

const CalloutBoxDemo: React.FC = () => (
  <StageLayout padding={140}>
    <CalloutBox label="Key Definition" delayFrames={8} width={960}>
      <div style={{display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap'}}>
        <span>The definite integral</span>
        <Latex latex="\int_a^b f(x)\,dx" fontSize={32} color="#38bdf8" />
        <span>measures the signed area bounded by the curve on</span>
        <Latex latex="[a, b]" fontSize={32} color="#38bdf8" />
        <span>.</span>
      </div>
    </CalloutBox>
  </StageLayout>
);

const LowerThirdDemo: React.FC = () => (
  <StageLayout>
    <div style={{fontSize: 42, fontWeight: 600, color: '#475569'}}>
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

const StepBadgeDemo: React.FC = () => (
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
        accentColor="#fbbf24"
      />
      <StepBadge
        step={3}
        label="Evaluate the bounds"
        description="Subtract F(0) from F(2) to obtain 8/3."
        delayFrames={44}
        accentColor="#34d399"
      />
    </div>
  </StageLayout>
);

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
        maxTime={1.26}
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

const SAMPLE_CODE_LINES = [
  "import {interpolate, useCurrentFrame} from 'remotion';",
  '',
  'export const integralArea = (x: number): number => {',
  '  // Antiderivative of f(x) = x^2 evaluated from 0',
  '  return (x * x * x) / 3;',
  '};',
  '',
  'export const result = integralArea(2); // 8/3',
];

const CodeWindowDemo: React.FC = () => (
  <StageLayout>
    <CodeWindow filename="integral.ts" width={1040}>
      <CodeReveal lines={SAMPLE_CODE_LINES} mode="line" framesPerStep={1} showCursor={false} />
    </CodeWindow>
  </StageLayout>
);

const CodeRevealDemo: React.FC = () => (
  <StageLayout>
    <CodeWindow filename="typewriter.ts" width={1040}>
      <CodeReveal
        lines={SAMPLE_CODE_LINES}
        mode="typewriter"
        charsPerFrame={2.2}
        delayFrames={4}
      />
    </CodeWindow>
  </StageLayout>
);

const LineHighlighterDemo: React.FC = () => (
  <StageLayout>
    <CodeWindow filename="integral.ts" width={1040}>
      <LineHighlighter
        lines={SAMPLE_CODE_LINES}
        prevFocusRange={[1, 1]}
        focusRange={[3, 6]}
        delayFrames={12}
      />
    </CodeWindow>
  </StageLayout>
);

const CodeAnnotationDemo: React.FC = () => (
  <StageLayout align="start" padding={140}>
    <CodeWindow filename="integral.ts" width={820}>
      <LineHighlighter
        lines={SAMPLE_CODE_LINES}
        focusRange={[5, 5]}
        dimOpacity={0.4}
      />
      <CodeAnnotation
        targetLine={5}
        text="Exact closed form"
        latex="\int_0^x t^2\,dt = \frac{x^3}{3}"
        delayFrames={12}
      />
    </CodeWindow>
  </StageLayout>
);

const CodeDiffDemo: React.FC = () => (
  <StageLayout>
    <CodeWindow filename="integral.ts" width={1040}>
      <CodeDiff
        delayFrames={10}
        rows={[
          {type: 'unchanged', text: 'export const area = (x: number) => {'},
          {type: 'removed', text: '  return x * x; // height only'},
          {type: 'added', text: '  return (x * x * x) / 3; // definite integral'},
          {type: 'unchanged', text: '};'},
        ]}
      />
    </CodeWindow>
  </StageLayout>
);

export const LIBRARY_GROUPS: Array<{
  id: ShowcaseItem['libraryId'];
  label: string;
  packageName: string;
}> = [
  {id: 'core', label: 'Core Primitives', packageName: '@lib/core'},
  {id: 'general', label: 'General Presentation', packageName: '@lib/general'},
  {id: 'math', label: 'Math & Coordinates', packageName: '@lib/math'},
  {id: 'physics', label: 'Physics Simulation', packageName: '@lib/physics'},
  {id: 'chemistry', label: 'Chemistry', packageName: '@lib/chemistry'},
  {id: 'charts', label: 'Charts & Tables', packageName: '@lib/charts'},
  {id: 'code', label: 'Code Walkthrough', packageName: '@lib/code'},
  {id: 'compositions', label: 'Compositions', packageName: 'examples'},
];

export const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: 'core-latex',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'Latex',
    filePath: 'src/libs/core/Latex.tsx',
    summary: 'Deterministic KaTeX LaTeX renderer for HTML and inline SVG (<SvgLatex>) math notation.',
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
      color="#38bdf8"
    />
  </StageLayout>
);`,
    props: [
      {name: 'latex', type: 'string', defaultValue: 'required', description: 'Standard LaTeX math expression.'},
      {name: 'displayMode', type: 'boolean', defaultValue: 'false', description: 'Render block-level display math.'},
      {name: 'fontSize', type: "number | 'inherit'", defaultValue: 'theme.typography.bodySize', description: 'Base math font size in pixels or inherit from parent text.'},
      {name: 'inlineScale', type: 'number', defaultValue: '0.85', description: 'Inline height multiplier compensating KaTeX 1.21em magnification when displayMode is false.'},
      {name: 'color', type: 'string', defaultValue: 'theme.colors.textPrimary', description: 'Rendered glyph color.'},
    ],
  },
  {
    id: 'core-fade',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'Fade',
    filePath: 'src/libs/core/Fade.tsx',
    summary: 'Clamped opacity transition supporting relative fade-in and optional sequence-end fade-out.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: FadeDemo,
    usageCode: `import {Sequence} from 'remotion';
import {Fade, StageLayout} from '@lib/core';

export const Example = () => (
  <StageLayout>
    <Sequence from={0} durationInFrames={90}>
      <Fade inFrames={20} outFrames={15} totalFrames={90}>
        <h1 style={{fontSize: 72, margin: 0}}>Fade In & Out</h1>
      </Fade>
    </Sequence>
  </StageLayout>
);`,
    props: [
      {name: 'children', type: 'ReactNode', defaultValue: 'required', description: 'Element to fade.'},
      {name: 'inFrames', type: 'number', defaultValue: '15', description: 'Frames for opacity 0 to 1.'},
      {name: 'outFrames', type: 'number', defaultValue: '0', description: 'Frames to fade out before totalFrames.'},
      {name: 'totalFrames', type: 'number', defaultValue: 'undefined', description: 'Sequence length required when outFrames > 0.'},
      {name: 'delayFrames', type: 'number', defaultValue: '0', description: 'Local frame delay before fading in.'},
    ],
  },
  {
    id: 'core-spring-slide',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'SpringSlide',
    filePath: 'src/libs/core/SpringSlide.tsx',
    summary: 'GPU-composited translate3d spring entrance driven by Remotion fps and damping.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: SpringSlideDemo,
    usageCode: `import {SpringSlide, StageLayout} from '@lib/core';

export const Example = () => (
  <StageLayout>
    <SpringSlide fromY={60} delayFrames={10} damping={16} stiffness={120}>
      <div style={{fontSize: 64, fontWeight: 700}}>Spring Physics Motion</div>
    </SpringSlide>
  </StageLayout>
);`,
    props: [
      {name: 'fromX', type: 'number', defaultValue: '0', description: 'Initial horizontal offset in pixels.'},
      {name: 'fromY', type: 'number', defaultValue: '24', description: 'Initial vertical offset in pixels.'},
      {name: 'delayFrames', type: 'number', defaultValue: '0', description: 'Local frames before spring starts.'},
      {name: 'damping', type: 'number', defaultValue: '20', description: 'Spring damping coefficient.'},
      {name: 'stiffness', type: 'number', defaultValue: '120', description: 'Spring stiffness coefficient.'},
    ],
  },
  {
    id: 'core-clip-wipe',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'ClipWipe',
    filePath: 'src/libs/core/ClipWipe.tsx',
    summary: 'Directional reveal mask using CSS clip-path inset interpolation.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: ClipWipeDemo,
    usageCode: `import {ClipWipe, StageLayout} from '@lib/core';

export const Example = () => (
  <StageLayout>
    <ClipWipe direction="ltr" durationFrames={32}>
      <div style={{fontSize: 48, fontWeight: 700}}>Left-to-Right Clip Wipe</div>
    </ClipWipe>
  </StageLayout>
);`,
    props: [
      {name: 'direction', type: "'ltr' | 'rtl' | 'ttb' | 'btt'", defaultValue: "'ltr'", description: 'Reveal sweep direction.'},
      {name: 'durationFrames', type: 'number', defaultValue: '30', description: 'Sweep duration in frames.'},
      {name: 'delayFrames', type: 'number', defaultValue: '0', description: 'Local delay before wipe begins.'},
    ],
  },
  {
    id: 'core-stage-layout',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'StageLayout',
    filePath: 'src/libs/core/StageLayout.tsx',
    summary: 'Base AbsoluteFill wrapper establishing theme background, font family, and alignment.',
    durationInFrames: 60,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: StageLayoutDemo,
    usageCode: `import {StageLayout} from '@lib/core';

export const Example = () => (
  <StageLayout backgroundColor="#0f172a" padding={80} align="start">
    <h1 style={{fontSize: 48, margin: 0}}>StageLayout Container</h1>
  </StageLayout>
);`,
    props: [
      {name: 'backgroundColor', type: 'string', defaultValue: "'#0f172a'", description: 'Canvas fill color.'},
      {name: 'padding', type: 'number', defaultValue: '0', description: 'Inner safe padding in pixels.'},
      {name: 'align', type: "'center' | 'start'", defaultValue: "'center'", description: 'Flex alignment inside AbsoluteFill.'},
    ],
  },
  {
    id: 'core-theme-provider',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'VideoThemeProvider',
    filePath: 'src/libs/core/ThemeContext.tsx',
    summary: 'Context provider supplying DARK_THEME, LIGHT_THEME, or partial brand overrides across all 7 libraries.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: VideoThemeProviderDemo,
    usageCode: `import {LIGHT_THEME, StageLayout, VideoThemeProvider} from '@lib/core';
import {CalloutBox} from '@lib/general';

export const Example = () => (
  <VideoThemeProvider theme={{...LIGHT_THEME, colors: {accent: '#0284c7'}}}>
    <StageLayout padding={80}>
      <CalloutBox label="Themed Card">Inherits light mode tokens automatically.</CalloutBox>
    </StageLayout>
  </VideoThemeProvider>
);`,
    props: [
      {name: 'theme', type: 'PartialVideoTheme | VideoTheme', defaultValue: 'DARK_THEME', description: 'Theme preset or deep-merged partial override (colors, typography fontFamily/monoFamily/titleSize/headingSize/bodySize/mathScale, motion).'},
      {name: 'children', type: 'ReactNode', defaultValue: 'required', description: 'Subtree receiving the active VideoTheme.'},
    ],
  },
  {
    id: 'core-static-frame-provider',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'StaticFrameProvider',
    filePath: 'src/libs/core/TimelineContext.tsx',
    summary: 'Timeline abstraction enabling rendering outside Remotion <Player> (defaults to settled frame 120, 1920×1080 @ 30fps) with optional frame pinning.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: StaticFrameProviderDemo,
    usageCode: `// Once at app root (Next.js / Vite / MDX):
import '@lib/core/katex.css';
import {LIGHT_THEME, StaticFrameProvider, VideoThemeProvider} from '@lib/core';
import {BarChart} from '@lib/charts';

export const StaticArticleWidget = () => (
  <VideoThemeProvider theme={LIGHT_THEME}>
    <StaticFrameProvider frame={120} fps={30}>
      <BarChart data={[{label: 'A', value: 40}, {label: 'B', value: 85}]} />
    </StaticFrameProvider>
  </VideoThemeProvider>
);`,
    props: [
      {name: 'frame', type: 'number', defaultValue: 'undefined', description: 'Explicit frame to pin animations to (overrides Remotion timeline when set).'},
      {name: 'defaultFrame', type: 'number', defaultValue: '120', description: 'Settled fallback frame when rendered outside Remotion without explicit frame.'},
      {name: 'fps', type: 'number', defaultValue: '30', description: 'Fallback frame rate outside Remotion.'},
      {name: 'width', type: 'number', defaultValue: '1920', description: 'Fallback canvas width outside Remotion.'},
      {name: 'height', type: 'number', defaultValue: '1080', description: 'Fallback canvas height outside Remotion.'},
      {name: 'durationInFrames', type: 'number', defaultValue: '180', description: 'Fallback total frame count outside Remotion.'},
    ],
  },
  {
    id: 'general-title-card',
    libraryId: 'general',
    libraryLabel: 'General Presentation',
    packageName: '@lib/general',
    name: 'TitleCard',
    filePath: 'src/libs/general/TitleCard.tsx',
    summary: 'Responsive opening or chapter title screen scaled dynamically from composition width.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: TitleCardDemo,
    usageCode: `import {Sequence} from 'remotion';
import {StageLayout} from '@lib/core';
import {TitleCard} from '@lib/general';

export const Example = () => (
  <StageLayout>
    <Sequence from={0} durationInFrames={90}>
      <TitleCard
        title="Chapter 1: Calculus"
        subtitle="Visualizing area under curves with Remotion"
        fadeInFrames={18}
        fadeOutEndFrames={12}
        totalFrames={90}
      />
    </Sequence>
  </StageLayout>
);`,
    props: [
      {name: 'title', type: 'string', defaultValue: 'required', description: 'Main heading text.'},
      {name: 'subtitle', type: 'string', defaultValue: 'undefined', description: 'Optional secondary line.'},
      {name: 'align', type: "'center' | 'left'", defaultValue: "'center'", description: 'Horizontal text alignment.'},
      {name: 'fadeInFrames', type: 'number', defaultValue: '20', description: 'Fade-in duration in frames.'},
      {name: 'fadeOutEndFrames', type: 'number', defaultValue: '0', description: 'Fade-out duration before totalFrames.'},
      {name: 'totalFrames', type: 'number', defaultValue: 'useVideoConfig()', description: 'Sequence frame count for fade-out.'},
    ],
  },
  {
    id: 'general-split-frame',
    libraryId: 'general',
    libraryLabel: 'General Presentation',
    packageName: '@lib/general',
    name: 'SplitFrame',
    filePath: 'src/libs/general/SplitFrame.tsx',
    summary: 'Two-pane layout switching automatically between row (16:9) and column (9:16) via useVideoConfig.',
    durationInFrames: 60,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: SplitFrameDemo,
    usageCode: `import {StageLayout} from '@lib/core';
import {SplitFrame} from '@lib/general';

export const Example = () => (
  <StageLayout>
    <SplitFrame
      ratio={[1.2, 1]}
      left={<VisualContent />}
      right={<FormulaContent />}
    />
  </StageLayout>
);`,
    props: [
      {name: 'left', type: 'ReactNode', defaultValue: 'required', description: 'Primary visual or graph slot.'},
      {name: 'right', type: 'ReactNode', defaultValue: 'required', description: 'Explanation or formula slot.'},
      {name: 'ratio', type: '[number, number]', defaultValue: '[1.3, 1]', description: 'Flex ratio between left and right panes.'},
      {name: 'gap', type: 'number', defaultValue: '64', description: 'Space between panes in pixels.'},
      {name: 'padding', type: 'number', defaultValue: '80', description: 'Outer safe padding in pixels.'},
    ],
  },
  {
    id: 'general-callout-box',
    libraryId: 'general',
    libraryLabel: 'General Presentation',
    packageName: '@lib/general',
    name: 'CalloutBox',
    filePath: 'src/libs/general/CalloutBox.tsx',
    summary: 'Highlighted definition or takeaway box animated with Fade and left-to-right ClipWipe.',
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
      {name: 'accentColor', type: 'string', defaultValue: "'#38bdf8'", description: 'Left accent bar and label color.'},
      {name: 'delayFrames', type: 'number', defaultValue: '0', description: 'Delay before wipe starts.'},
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
    summary: 'Corner overlay label anchored to safe viewport margins with horizontal SpringSlide.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: LowerThirdDemo,
    usageCode: `import {Sequence} from 'remotion';
import {StageLayout} from '@lib/core';
import {LowerThird} from '@lib/general';

export const Example = () => (
  <StageLayout>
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
      {name: 'totalFrames', type: 'number', defaultValue: 'useVideoConfig()', description: 'Sequence frame count for fade-out.'},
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
      {name: 'accentColor', type: 'string', defaultValue: "'#38bdf8'", description: 'Circular badge fill color.'},
      {name: 'delayFrames', type: 'number', defaultValue: '0', description: 'Local delay before step appears.'},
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
      maxTime={1.26}
      showVelocity
      showAcceleration
      strobeInterval={0.22}
      showProjections
    />
  </PhysicsStage>
);`,
    props: [
      {name: 'positionAt', type: '(t: number) => [number, number]', defaultValue: 'required', description: 'Pure position function in meters at time t.'},
      {name: 'maxTime', type: 'number', defaultValue: 'required', description: 'Duration of motion in physical seconds.'},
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
    id: 'code-window',
    libraryId: 'code',
    libraryLabel: 'Code Walkthrough',
    packageName: '@lib/code',
    name: 'CodeWindow',
    filePath: 'src/libs/code/CodeWindow.tsx',
    summary: 'Inline-styled code frame with file header, fixed lineHeight metric, and deterministic tokenizer.',
    durationInFrames: 60,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: CodeWindowDemo,
    usageCode: `import {CodeReveal, CodeWindow} from '@lib/code';

export const Example = () => (
  <CodeWindow filename="integral.ts" width={1040}>
    <CodeReveal lines={['const x = 2;', 'const area = (x ** 3) / 3;']} />
  </CodeWindow>
);`,
    props: [
      {name: 'filename', type: 'string', defaultValue: "'index.tsx'", description: 'Header file title.'},
      {name: 'languageLabel', type: 'string', defaultValue: "'TypeScript'", description: 'Language badge displayed in the header.'},
      {name: 'width', type: 'number | string', defaultValue: '1120', description: 'Window width in pixels or CSS unit.'},
      {name: 'fontSize', type: 'number', defaultValue: '24', description: 'Monospace font size in pixels.'},
      {name: 'lineHeight', type: 'number', defaultValue: '40', description: 'Fixed pixel height per line for deterministic offsets.'},
    ],
  },
  {
    id: 'code-reveal',
    libraryId: 'code',
    libraryLabel: 'Code Walkthrough',
    packageName: '@lib/code',
    name: 'CodeReveal',
    filePath: 'src/libs/code/CodeReveal.tsx',
    summary: 'Reveals code line-by-line or character-by-character with zero layout height jump.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: CodeRevealDemo,
    usageCode: `import {CodeReveal, CodeWindow} from '@lib/code';

export const Example = () => (
  <CodeWindow filename="typewriter.ts">
    <CodeReveal
      lines={['export const area = (x: number) => (x * x * x) / 3;']}
      mode="typewriter"
      charsPerFrame={2.2}
    />
  </CodeWindow>
);`,
    props: [
      {name: 'lines', type: 'string[]', defaultValue: 'required', description: 'Source lines to animate.'},
      {name: 'mode', type: "'line' | 'typewriter'", defaultValue: "'line'", description: 'Line-stepped or character-by-character reveal.'},
      {name: 'framesPerStep', type: 'number', defaultValue: '8', description: 'Frames between revealed lines in line mode.'},
      {name: 'charsPerFrame', type: 'number', defaultValue: '1.6', description: 'Typing speed in typewriter mode.'},
      {name: 'tokenizeLine', type: 'CodeTokenizer', defaultValue: 'tokenizeCodeLine', description: 'Optional custom syntax tokenizer (e.g. Python, SQL, Rust).'},
    ],
  },
  {
    id: 'code-line-highlighter',
    libraryId: 'code',
    libraryLabel: 'Code Walkthrough',
    packageName: '@lib/code',
    name: 'LineHighlighter',
    filePath: 'src/libs/code/LineHighlighter.tsx',
    summary: 'Dims surrounding code and slides a spring-animated focus bar across target line ranges.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: LineHighlighterDemo,
    usageCode: `import {CodeWindow, LineHighlighter} from '@lib/code';

export const Example = () => (
  <CodeWindow filename="integral.ts">
    <LineHighlighter
      lines={lines}
      prevFocusRange={[1, 1]}
      focusRange={[3, 6]}
      delayFrames={12}
    />
  </CodeWindow>
);`,
    props: [
      {name: 'lines', type: 'string[]', defaultValue: 'required', description: 'Source lines.'},
      {name: 'focusRange', type: '[number, number]', defaultValue: 'required', description: '1-indexed [startLine, endLine] to highlight.'},
      {name: 'prevFocusRange', type: '[number, number]', defaultValue: 'undefined', description: 'Optional previous range to animate from.'},
      {name: 'dimOpacity', type: 'number', defaultValue: '0.32', description: 'Opacity of unfocused lines.'},
      {name: 'tokenizeLine', type: 'CodeTokenizer', defaultValue: 'tokenizeCodeLine', description: 'Optional custom syntax tokenizer.'},
    ],
  },
  {
    id: 'code-annotation',
    libraryId: 'code',
    libraryLabel: 'Code Walkthrough',
    packageName: '@lib/code',
    name: 'CodeAnnotation',
    filePath: 'src/libs/code/CodeAnnotation.tsx',
    summary: 'Inline SVG arrow and callout badge pointing accurately to targetLine with optional LaTeX.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: CodeAnnotationDemo,
    usageCode: `import {CodeAnnotation, CodeWindow, LineHighlighter} from '@lib/code';

export const Example = () => (
  <CodeWindow filename="integral.ts" width={820}>
    <LineHighlighter lines={lines} focusRange={[5, 5]} />
    <CodeAnnotation
      targetLine={5}
      text="Exact closed form"
      latex="\\int_0^x t^2\\,dt = \\frac{x^3}{3}"
      delayFrames={12}
    />
  </CodeWindow>
);`,
    props: [
      {name: 'targetLine', type: 'number', defaultValue: 'required', description: '1-indexed line number for arrow target.'},
      {name: 'text', type: 'string', defaultValue: 'required', description: 'Annotation explanation text.'},
      {name: 'latex', type: 'string', defaultValue: 'undefined', description: 'Optional LaTeX expression rendered inside callout.'},
      {name: 'lineHeight', type: 'number', defaultValue: '40', description: 'Must match CodeWindow lineHeight.'},
    ],
  },
  {
    id: 'code-diff',
    libraryId: 'code',
    libraryLabel: 'Code Walkthrough',
    packageName: '@lib/code',
    name: 'CodeDiff',
    filePath: 'src/libs/code/CodeDiff.tsx',
    summary: 'Highlights removed lines and wipes in added lines left-to-right via ClipWipe.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: CodeDiffDemo,
    usageCode: `import {CodeDiff, CodeWindow} from '@lib/code';

export const Example = () => (
  <CodeWindow filename="integral.ts">
    <CodeDiff
      rows={[
        {type: 'unchanged', text: 'export const area = (x: number) => {'},
        {type: 'removed', text: '  return x * x;'},
        {type: 'added', text: '  return (x * x * x) / 3;'},
        {type: 'unchanged', text: '};'},
      ]}
    />
  </CodeWindow>
);`,
    props: [
      {name: 'rows', type: 'CodeDiffRow[]', defaultValue: 'required', description: 'Diff rows typed as unchanged, removed, or added.'},
      {name: 'revealAddFrames', type: 'number', defaultValue: '20', description: 'ClipWipe duration for added lines.'},
      {name: 'staggerFrames', type: 'number', defaultValue: '4', description: 'Delay increment per row.'},
      {name: 'tokenizeLine', type: 'CodeTokenizer', defaultValue: 'tokenizeCodeLine', description: 'Optional custom syntax tokenizer.'},
    ],
  },
  {
    id: 'comp-definite-integral',
    libraryId: 'compositions',
    libraryLabel: 'Compositions',
    packageName: 'examples',
    name: 'DefiniteIntegral',
    filePath: 'src/DefiniteIntegral.tsx',
    summary: 'Full 6-second 1920x1080 video composing @lib/core, @lib/general, and @lib/math with LaTeX typography.',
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
    props: [
      {name: 'durationInFrames', type: '180', defaultValue: '6s @ 30fps', description: 'Registered in src/Root.tsx.'},
      {name: 'resolution', type: '1920×1080', defaultValue: '16:9', description: 'Full HD Remotion composition target.'},
    ],
  },
];
