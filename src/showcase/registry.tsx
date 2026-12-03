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
  CoordinatePlane,
  FormulaReveal,
  ShadedArea,
  VectorArrow,
} from '@lib/math';
import {
  ForceVector,
  PendulumRig,
  PhysicsStage,
  SpringOscillator,
  TrajectoryMotion,
  WaveVisualizer,
} from '@lib/physics';
import {
  BeakerVessel,
  BohrAtom,
  EnergyProfile,
  MoleculeDiagram,
  ReactionEquation,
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

const PhysicsStageDemo: React.FC = () => (
  <StageLayout>
    <PhysicsStage
      width={1080}
      height={680}
      pixelsPerMeter={110}
      origin={[220, 520]}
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
        label="\vec{F}"
        fxLabel="F_x = F\cos\theta"
        fyLabel="F_y = F\sin\theta"
        delayFrames={8}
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
    >
      <TrajectoryMotion
        positionAt={(t) => [3.4 * t, 6.2 * t - 0.5 * 9.81 * t * t]}
        maxTime={1.26}
        label="\vec{r}(t)"
        delayFrames={6}
      />
    </PhysicsStage>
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
        maxAngleRad={0.44}
        omega={3.4}
        angleLabel="\theta(t)"
        lengthLabel="L"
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
    <BohrAtom symbol="Na" protons={11} shells={[2, 8, 1]} size={640} />
  </StageLayout>
);

const ReactionEquationDemo: React.FC = () => (
  <StageLayout>
    <ReactionEquation
      reactants={[
        {coeff: '2', latex: '\\text{H}_2'},
        {latex: '\\text{O}_2'},
      ]}
      products={[{coeff: '2', latex: '\\text{H}_2\\text{O}'}]}
      conditionLatex="\Delta"
      showBalancing
      fontSize={64}
    />
  </StageLayout>
);

const EnergyProfileDemo: React.FC = () => (
  <StageLayout>
    <EnergyProfile
      reactantEnergy={65}
      activationPeak={145}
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
      endColor="#ec4899"
      colorTransitionFrames={[20, 70]}
      labelLatex="\text{HCl} + \text{NaOH} \rightarrow \text{NaCl} + \text{H}_2\text{O}"
      width={420}
      height={460}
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
      {name: 'fontSize', type: 'number', defaultValue: '32', description: 'Base math font size in pixels.'},
      {name: 'color', type: 'string', defaultValue: "'#f8fafc'", description: 'Rendered glyph color.'},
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
      {name: 'theme', type: 'PartialVideoTheme | VideoTheme', defaultValue: 'DARK_THEME', description: 'Theme preset or deep-merged partial token override.'},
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
      {name: 'delayFrames', type: 'number', defaultValue: '0', description: 'Delay before formula animates in.'},
      {name: 'fontSize', type: 'number', defaultValue: '60', description: 'Formula font size in pixels.'},
    ],
  },
  {
    id: 'physics-stage',
    libraryId: 'physics',
    libraryLabel: 'Physics Simulation',
    packageName: '@lib/physics',
    name: 'PhysicsStage',
    filePath: 'src/libs/physics/PhysicsStage.tsx',
    summary: 'Meter-to-pixel simulation stage providing origin, grid, timeScale, and LaTeX axes.',
    durationInFrames: 60,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: PhysicsStageDemo,
    usageCode: `import {StageLayout} from '@lib/core';
import {PhysicsStage} from '@lib/physics';

export const Example = () => (
  <StageLayout>
    <PhysicsStage width={1080} height={680} pixelsPerMeter={110} origin={[220, 520]} />
  </StageLayout>
);`,
    props: [
      {name: 'pixelsPerMeter', type: 'number', defaultValue: '100', description: 'Conversion scale from meters to SVG pixels.'},
      {name: 'origin', type: '[number, number]', defaultValue: '[0.2w, 0.78h]', description: 'Origin pixel coordinates inside SVG.'},
      {name: 'timeScale', type: 'number', defaultValue: '1', description: 'Playback speed multiplier for physical time t.'},
      {name: 'showGrid', type: 'boolean', defaultValue: 'true', description: 'Render 1-meter background grid lines.'},
    ],
  },
  {
    id: 'physics-force-vector',
    libraryId: 'physics',
    libraryLabel: 'Physics Simulation',
    packageName: '@lib/physics',
    name: 'ForceVector',
    filePath: 'src/libs/physics/ForceVector.tsx',
    summary: 'Spring-animated force vector with optional Fx/Fy component decomposition and LaTeX labels.',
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
      label="\\vec{F}"
      fxLabel="F_x = F\\cos\\theta"
      fyLabel="F_y = F\\sin\\theta"
    />
  </PhysicsStage>
);`,
    props: [
      {name: 'origin', type: '[number, number]', defaultValue: 'required', description: 'Force application point in meters.'},
      {name: 'fx', type: 'number', defaultValue: 'required', description: 'Horizontal component magnitude.'},
      {name: 'fy', type: 'number', defaultValue: 'required', description: 'Vertical component magnitude.'},
      {name: 'showComponents', type: 'boolean', defaultValue: 'false', description: 'Draw dashed Fx and Fy projections.'},
      {name: 'label', type: 'string', defaultValue: "'\\vec{F}'", description: 'LaTeX vector label.'},
    ],
  },
  {
    id: 'physics-trajectory-motion',
    libraryId: 'physics',
    libraryLabel: 'Physics Simulation',
    packageName: '@lib/physics',
    name: 'TrajectoryMotion',
    filePath: 'src/libs/physics/TrajectoryMotion.tsx',
    summary: 'Deterministic parametric motion r(t) = [x(t), y(t)] with dashed guide path and live trail.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: TrajectoryMotionDemo,
    usageCode: `import {PhysicsStage, TrajectoryMotion} from '@lib/physics';

export const Example = () => (
  <PhysicsStage width={1080} height={680} pixelsPerMeter={130} timeScale={0.5}>
    <TrajectoryMotion
      positionAt={(t) => [3.4 * t, 6.2 * t - 0.5 * 9.81 * t * t]}
      maxTime={1.26}
      label="\\vec{r}(t)"
    />
  </PhysicsStage>
);`,
    props: [
      {name: 'positionAt', type: '(t: number) => [number, number]', defaultValue: 'required', description: 'Pure position function in meters at time t.'},
      {name: 'maxTime', type: 'number', defaultValue: 'required', description: 'Duration of motion in physical seconds.'},
      {name: 'showTrail', type: 'boolean', defaultValue: 'true', description: 'Render traversed path up to current frame.'},
      {name: 'showGuidePath', type: 'boolean', defaultValue: 'true', description: 'Render dashed full trajectory preview.'},
    ],
  },
  {
    id: 'physics-spring-oscillator',
    libraryId: 'physics',
    libraryLabel: 'Physics Simulation',
    packageName: '@lib/physics',
    name: 'SpringOscillator',
    filePath: 'src/libs/physics/SpringOscillator.tsx',
    summary: 'Harmonic spring-mass oscillator computing dynamic zig-zag SVG coils at each frame.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: SpringOscillatorDemo,
    usageCode: `import {PhysicsStage, SpringOscillator} from '@lib/physics';

export const Example = () => (
  <PhysicsStage width={1080} height={640} origin={[180, 320]} showAxes={false}>
    <SpringOscillator anchor={[0, 0]} restLength={3.8} amplitude={1.2} omega={4.2} massLabel="m" />
  </PhysicsStage>
);`,
    props: [
      {name: 'anchor', type: '[number, number]', defaultValue: 'required', description: 'Wall attachment coordinates in meters.'},
      {name: 'restLength', type: 'number', defaultValue: 'required', description: 'Equilibrium spring length in meters.'},
      {name: 'amplitude', type: 'number', defaultValue: 'required', description: 'Oscillation amplitude in meters.'},
      {name: 'omega', type: 'number', defaultValue: 'required', description: 'Angular frequency in rad/s.'},
      {name: 'direction', type: "'horizontal' | 'vertical'", defaultValue: "'horizontal'", description: 'Axis of oscillation.'},
    ],
  },
  {
    id: 'physics-pendulum-rig',
    libraryId: 'physics',
    libraryLabel: 'Physics Simulation',
    packageName: '@lib/physics',
    name: 'PendulumRig',
    filePath: 'src/libs/physics/PendulumRig.tsx',
    summary: 'Simple pendulum oscillating by theta(t) = theta0 * cos(omega * t) with LaTeX angle arc.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: PendulumRigDemo,
    usageCode: `import {PendulumRig, PhysicsStage} from '@lib/physics';

export const Example = () => (
  <PhysicsStage width={1080} height={680} origin={[540, 110]} showAxes={false}>
    <PendulumRig pivot={[0, 0]} length={3.3} maxAngleRad={0.44} omega={3.4} />
  </PhysicsStage>
);`,
    props: [
      {name: 'pivot', type: '[number, number]', defaultValue: 'required', description: 'Pivot coordinates in meters.'},
      {name: 'length', type: 'number', defaultValue: 'required', description: 'Rod length in meters.'},
      {name: 'maxAngleRad', type: 'number', defaultValue: 'required', description: 'Maximum angular amplitude in radians.'},
      {name: 'omega', type: 'number', defaultValue: 'required', description: 'Angular frequency in rad/s.'},
      {name: 'angleLabel', type: 'string', defaultValue: "'\\theta(t)'", description: 'LaTeX angle label.'},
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
      {name: 'startColor', type: 'string', defaultValue: "'#38bdf8'", description: 'Initial solution color.'},
      {name: 'endColor', type: 'string', defaultValue: "'#ec4899'", description: 'Target color after reaction.'},
      {name: 'colorTransitionFrames', type: '[number, number]', defaultValue: '[20, 65]', description: 'Frame interval for color interpolation.'},
      {name: 'labelLatex', type: 'string', defaultValue: 'undefined', description: 'LaTeX caption below the beaker.'},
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
