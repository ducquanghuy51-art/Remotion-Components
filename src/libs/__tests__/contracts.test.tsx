import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {Thumbnail} from '@remotion/player';
import {Sequence, useCurrentFrame} from 'remotion';
import {describe, expect, it} from 'vitest';
import {
  PROBABILITY_STATS_DURATION_FRAMES,
  ProbabilityStatisticsPresentation,
} from '../../examples';
import {
  ACADEMIC_PAPER_THEME,
  AuroraMeshBackdrop,
  binNumericValues,
  buildSpringCoilPath,
  clipLineToBox,
  clipPolygonHalfPlane,
  ClipWipe,
  colorizeLatex,
  computeHistogramBins,
  computeLinearRegression,
  computeQuadraticRegression,
  computeQuartiles,
  computeStageSafeInsets,
  computeSubTimelineFrame,
  DARK_THEME,
  DEFAULT_KATEX_FONT_SPECS,
  DotGridBackdrop,
  extractPrimaryFontFamily,
  Fade,
  FilmGrainOverlay,
  type FontFaceSetLike,
  generatePolygonVertices,
  getContrastRatio,
  getRelativeLuminance,
  getThemeFontSpecs,
  HIGH_CONTRAST_THEME,
  HighlighterSweep,
  isBrightColor,
  KATEX_DOM_BACKEND,
  Latex,
  lerpRgbColor,
  LIGHT_THEME,
  MathBackendProvider,
  type MathRenderBackend,
  MotionBlurTrail,
  niceTickValues,
  parseHexRgb,
  parseRgbColor,
  ParticleField,
  pickReadableTextColor,
  piTickValues,
  projectCavalier3D,
  projectOrbit3D,
  PulseWave,
  RenderCapabilitiesProvider,
  resolveTimingFrames,
  SafeAreaBox,
  sampleCurveSegments,
  sampleSpectralCurve,
  ScalePop,
  SeedProvider,
  solveOdeRK4,
  SpotlightMask,
  SpringSlide,
  STAGE_Z_LAYERS,
  StageLayout,
  StaggerGroup,
  StaticFrameProvider,
  SvgLatex,
  SvgPulseWave,
  TiltCard3D,
  toRgba,
  traceStreamline2D,
  useDeterministicSeed,
  useMotionProgress,
  useRenderCapabilities,
  useSafeFrame,
  useSafeTime,
  useSafeVideoConfig,
  useStageContext,
  useSvgId,
  VideoThemeProvider,
  waitForCoreFonts,
} from '@lib/core';
import {CalloutBox, LowerThird, SplitFrame, StepBadge, TitleCard} from '@lib/general';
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
  CodeToken,
  CodeWindow,
  ExecutionWatchPanel,
  FileTreeExplorer,
  HttpApiPlayground,
  inferCodeLanguage,
  LineHighlighter,
  NotebookCodeCell,
  PseudocodeBlock,
  sliceTokensToLength,
  TerminalConsole,
  tokenizeCodeLine,
  tokenizeCpp,
  tokenizeHtml,
  tokenizeJsTs,
  tokenizePython,
  tokenizeSql,
} from '@lib/code';

const DOMAIN_LIBS = ['general', 'math', 'physics', 'chemistry', 'charts', 'code'] as const;
const LIBS_ROOT = path.resolve(process.cwd(), 'src/libs');

const renderFullShowcaseTree = () => (
  <VideoThemeProvider theme={LIGHT_THEME}>
    <StageLayout padding={24}>
      <Fade inFrames={15}>
        <SpringSlide fromY={20}>
          <ClipWipe direction="ltr" durationFrames={24}>
            <TitleCard title="Contract Scene" subtitle="Deterministic Render" />
          </ClipWipe>
        </SpringSlide>
      </Fade>

      <SplitFrame
        left={
          <BarChart
            data={[
              {label: 'Q1', value: 42},
              {label: 'Q2', value: 88},
            ]}
          />
        }
        right={
          <LineChart
            series={[
              {
                id: 's1',
                label: 'Series',
                color: '#0284c7',
                points: [
                  {x: 0, y: 1},
                  {x: 1, y: 4},
                ],
              },
            ]}
          />
        }
      />

      <PieDonutChart
        slices={[
          {label: 'Alpha', value: 65, color: '#0284c7'},
          {label: 'Beta', value: 35, color: '#10b981'},
        ]}
        centerLabel="100%"
        legendPlacement="bottom"
      />

      <DataTable
        columns={[
          {key: 'item', label: 'Item'},
          {key: 'val', label: 'Value', align: 'right'},
        ]}
        rows={[{item: 'Velocity', val: <Latex latex="v = 9.8\text{ m/s}" fontSize={20} />}]}
      />

      <ComparisonMatrix
        headers={['Legacy', 'Modern']}
        highlightColumn={1}
        items={[{feature: 'Deterministic', values: [false, true]}]}
      />

      <HistogramChart
        showPolygon
        showOgive
        bins={[
          {from: 0, to: 5, count: 4},
          {from: 5, to: 10, count: 8},
        ]}
      />

      <BoxPlotChart
        groups={[{id: 'g1', label: 'Class A', values: [4, 5, 6, 7, 8, 9, 15]}]}
        showIqrBracket
      />

      <ScatterRegressionChart
        regression="linear"
        points={[
          {x: 1, y: 2, xErr: 0.1, yErr: 0.2},
          {x: 2, y: 4.1, xErr: 0.1, yErr: 0.2},
          {x: 3, y: 5.9, xErr: 0.1, yErr: 0.2},
        ]}
      />

      <TraceTruthTable
        mode="trace"
        columns={[
          {key: 'i', label: 'i', role: 'pointer'},
          {key: 's', label: 'sum', role: 'state'},
        ]}
        rows={[
          {stepLabel: '1', values: {i: 0, s: 1}, cellStates: {i: 'read', s: 'write'}},
        ]}
      />

      <HeatmapMatrix
        rowLabels={['A', 'B']}
        colLabels={['A', 'B']}
        colorScale="confusion"
        values={[
          [10, 1],
          [2, 12],
        ]}
      />

      <ComboChart
        categories={['T1', 'T2', 'T3']}
        barSeries={[{id: 'b', label: 'Rain', values: [20, 80, 50]}]}
        lineSeries={[{id: 'l', label: 'Temp', values: [18, 28, 24], smooth: true}]}
      />

      <RadarChart
        axes={[
          {key: 'a', label: 'A'},
          {key: 'b', label: 'B'},
          {key: 'c', label: 'C'},
        ]}
        series={[{id: 's1', label: 'S1', values: [70, 85, 60]}]}
      />

      <WaterfallChart
        items={[
          {id: 's', label: 'Start', value: 100, kind: 'start'},
          {id: 'd1', label: '+25', value: 25, kind: 'delta'},
          {id: 't', label: 'Total', kind: 'total'},
        ]}
      />

      <FunnelChart
        stages={[
          {id: 'a', label: 'Top', value: 1000},
          {id: 'b', label: 'Mid', value: 450},
        ]}
      />

      <KpiStatCard label="Revenue" value={125} suffix="B" delta={12.5} sparkline={[80, 95, 110, 125]} />

      <LowerThird heading="Section 1" subheading="Overview" />
      <StepBadge step={1} label="Setup" description="Verify step badge" />
      <CalloutBox label="Note">
        <Latex latex="\int_0^2 x^2\,dx = \frac{8}{3}" />
      </CalloutBox>

      <CoordinatePlane xDomain={[-1, 3]} yDomain={[-1, 5]}>
        <HalfPlaneRegion a={1} b={1} c={3} operator="<=" shadeTarget="excluded" />
        <AsymptoteLine type="vertical" value={1} label="x=1" />
        <SolidOfRevolution fn={(x) => 0.4 + 0.5 * x} fromX={0} toX={2} sliceAtX={1} />
        <RiemannSum fn={(x) => x * x} fromX={0} toX={2} subdivisions={[4, 8]} method="midpoint" />
        <AnimatedCurve fn={(x) => x * x} label="f(x)=x^2" />
        <CobwebPlot fn={(x) => Math.sqrt(Math.max(0, 2 + x))} u0={0.5} steps={3} />
        <TangentLine fn={(x) => x * x} x0={1} showSlopeTriangle />
        <ShadedArea fn={(x) => x * x} fromX={0} toX={2} pattern="hatch" />
        <VectorArrow from={[0, 0]} to={[1, 2]} label="\vec{v}" />
        <PointMarker x={1} y={1} label="A(1;1)" projectToAxes xTickLabel="1" yTickLabel="1" />
      </CoordinatePlane>

      <UnitCircle toAngle={Math.PI / 3} showTanAxis showCotAxis />

      <GeometryCanvas xDomain={[-2, 5]} yDomain={[-2, 5]}>
        <GeoPolygon points={[[0, 0], [3, 0], [0, 3]]} />
        <GeoSegment from={[0, 0]} to={[3, 0]} equalMarks={1} />
        <GeoLine through={[[0, 0], [3, 3]]} mode="ray" dashed />
        <GeoCircle center={[0, 0]} radius={1.5} showCenter />
        <GeoAngle vertex={[0, 0]} rayA={[3, 0]} rayB={[0, 3]} isRightAngle />
        <GeoPoint at={[0, 0]} label="O" />
      </GeometryCanvas>

      <Space3DCanvas projection="cavalier">
        <OxyzAxes axisLength={3} showUnitVectors showNegativeAxes />
        <Polyhedron3D preset="pyramid-quad" params={{apexAt: 'A'}} />
        <SpaceSegment
          from={[1.4, -1.7, 3.4]}
          to={[1.4, -1.7, 0]}
          kind="altitude"
          showRightAngle
          rightAngleRef={[1.4, 1.7, 0]}
        />
        <SpacePlaneSlice
          points={[
            [0.7, -0.85, 1.7],
            [0.7, 0.85, 1.7],
            [-0.7, 0.85, 1.7],
          ]}
          label="(P)"
        />
        <DihedralAngleMarker
          apex={[1.4, 1.7, 0]}
          ray1={[1.4, -1.7, 0]}
          ray2={[1.4, -1.7, 3.4]}
        />
      </Space3DCanvas>

      <VennDiagram
        sets={[
          {id: 'A', label: 'A'},
          {id: 'B', label: 'B'},
        ]}
        highlightRegion="A_AND_B"
        regionLabels={{onlyA: '4', AandB: '2', onlyB: '5'}}
      />

      <TermGrouping
        groups={[
          {id: 'g1', latex: 'x + \\frac{1}{x}', annotation: 'Cô-si:', annotationMath: '\\ge 2', highlight: true},
        ]}
      />

      <CombinatorialGrid
        rows={3}
        cols={4}
        checkerboard
        highlightedCells={[{row: 0, col: 0, label: 'S'}]}
        paths={[{points: [[0, 0], [2, 0], [2, 3], [4, 3]]}]}
      />

      <ModularCircle modulus={7} stepMode="power" multiplier={3} startValue={1} centerLabel="\pmod{7}" />

      <ProbabilityTree
        branches={[
          {
            id: 'A',
            label: 'A',
            edgeLabel: '0.6',
            highlight: true,
            children: [{id: 'AB', label: 'B', edgeLabel: '0.8', terminalLabel: '0.48'}],
          },
        ]}
      />

      <VariationTable
        nodes={[
          {x: '-\\infty', yPosition: 'bottom', yValue: '-\\infty'},
          {x: '1', derivativeMark: 'double-bar', yDoubleBar: true, yLeft: '+\\infty', yRight: '-\\infty'},
          {x: '+\\infty', yPosition: 'top', yValue: '+\\infty'},
        ]}
        intervals={[
          {sign: '+', trend: 'up'},
          {sign: '+', trend: 'up'},
        ]}
      />

      <SignTable
        xValues={['-\\infty', '1', '+\\infty']}
        highlightSigns="+"
        rows={[{label: 'x - 1', marks: ['0'], signs: ['-', '+']}]}
      />

      <NumberLine
        domain={[-2, 4]}
        ticks={[{value: 1, latex: '1'}]}
        intervals={[{from: 1, to: '+inf', leftBracket: '[', mode: 'keep'}]}
      />

      <StepDerivation
        steps={[
          {id: '1', left: 'x', relation: '=', right: '1', note: 'Nghiệm duy nhất', accent: 'result'},
        ]}
      />

      <FormulaReveal latex="E = mc^2" boxed />

      <PhysicsStage groundY={0} showTicks>
        <ForceVector origin={[0, 0]} fx={2} fy={1} showComponents showAngleArc />
        <VectorSumDiagram
          origin={[0, 0]}
          vectors={[
            {fx: 2, fy: 0.5, label: '\\vec{F}_1'},
            {fx: 0.5, fy: 1.5, label: '\\vec{F}_2'},
          ]}
        />
        <TrajectoryMotion
          positionAt={(t) => [t, t]}
          maxTime={2}
          showVelocity
          showAcceleration
          strobeInterval={0.5}
        />
        <SpringOscillator anchor={[0, 0]} restLength={2} amplitude={0.4} omega={2} showVectors />
        <WaveVisualizer amplitude={0.8} wavelength={2} frequency={1} xRange={[0, 4]} />
        <PendulumRig pivot={[0, 2]} length={1.8} maxAngleRad={0.3} omega={2} showForces />
        <PhasorDiagram
          cx={320}
          cy={200}
          radiusPx={90}
          phasors={[{id: 'p1', amplitude: 2, omega: 2, phase0: 0, label: 'x'}]}
        />
        <EnergyBarGauge omega={2} amplitude={1} x={520} y={80} />
      </PhysicsStage>
      <InclinedPlaneRig angleDeg={30} pulleyAtTop frictionCoeff={0.2} />
      <StandingWave boundary="fixed-free" harmonics={2} />
      <WaveInterference2D sourceDistance={4} wavelength={1} probePoint={[0.8, 1.5]} />
      <ElectricCircuit
        branches={[
          {id: 'b1', from: [0, 0], to: [0, 2], type: 'battery', label: 'E', current: 1},
          {id: 'b2', from: [0, 2], to: [2, 2], type: 'switch', switchClosed: true, current: 1},
          {id: 'b3', from: [2, 2], to: [2, 0], type: 'resistor', label: 'R', current: 1},
          {id: 'b4', from: [2, 0], to: [0, 0], type: 'wire', current: 1},
        ]}
      />
      <RlcPhasor ur={80} ul={90} uc={50} />
      <FieldLines2D mode="electrostatic" />
      <GasPistonChamber />
      <ThermoCycleDiagram
        states={[
          {id: '1', label: '1', x: 2, y: 4},
          {id: '2', label: '2', x: 4, y: 2},
          {id: '3', label: '3', x: 2, y: 2},
        ]}
        processes={[
          {from: '1', to: '2', kind: 'isothermal'},
          {from: '2', to: '3', kind: 'isobaric'},
          {from: '3', to: '1', kind: 'isochoric'},
        ]}
      />
      <RayOpticsBench />
      <YoungSlitPattern />
      <ElectromagneticInduction />
      <PulleySystem />
      <CollisionTrack />
      <RigidBodyPivot
        forces={[
          {id: 'f1', r: -2, angleDeg: -90, magnitude: 2, label: '\\vec{F}_1'},
          {id: 'f2', r: 2, angleDeg: -60, magnitude: 2.5, label: '\\vec{F}_2'},
        ]}
      />
      <CircularMotionRig />
      <KeplerOrbit />
      <EnergyLevelDiagram />
      <NuclearDecayView />

      <MoleculeDiagram
        atoms={[
          {id: 'a1', symbol: 'CH_3', rawLatex: true, x: 180, y: 200},
          {id: 'a2', symbol: 'OH', rawLatex: true, x: 340, y: 200},
        ]}
        bonds={[{from: 'a1', to: 'a2', order: 1}]}
      />
      <BohrAtom symbol="He" protons={2} shells={[2]} />
      <ReactionEquation
        reactants={[{coeff: '2', latex: 'H_2'}, {latex: 'O_2'}]}
        products={[{coeff: '2', latex: 'H_2O'}]}
        showBalancing
      />
      <BeakerVessel labelLatex="\text{pH} = 7.0" />
      <EnergyProfile reactantEnergy={30} activationPeak={90} productEnergy={15} />
      <OrganicStructureBuilder
        template="benzene"
        substituents={[{position: 1, groupLatex: 'OH'}]}
      />
      <OrbitalDiagram />
      <PeriodicTableHighlight />
      <TitrationBench />
      <ElectrochemicalCell />
      <PhaseDiagramPT />
      <ReactionKineticsView />
      <EquilibriumShiftLab />
      <SpectrumAnalyzer
        mode="atomic-line"
        peaks={[{position: 656.3, intensity: 95, labelLatex: 'H_\\alpha'}]}
      />
      <CrystalLattice3D latticeType="fcc" />
      <HessCycleDiagram />
      <LabApparatus preset="distillation" />

      <CodeWindow filename="script.py" languageLabel="Python">
        <CodeReveal lines={['def area(x):', '  return x ** 3 / 3']} />
        <LineHighlighter lines={['def area(x):', '  return x ** 3 / 3']} focusRange={[2, 2]} />
        <CodeDiff
          rows={[
            {type: 'removed', text: 'return x * x'},
            {type: 'added', text: 'return x ** 3 / 3'},
          ]}
        />
        <CodeAnnotation targetLine={2} text="Closed form" latex="\frac{x^3}{3}" />
      </CodeWindow>
    </StageLayout>
  </VideoThemeProvider>
);

describe('Architecture & Dependency DAG Contracts', () => {
  it('forbids cross-domain imports and direct Remotion timeline hooks inside domain libraries', () => {
    for (const libName of DOMAIN_LIBS) {
      const libDir = path.join(LIBS_ROOT, libName);
      const files = fs
        .readdirSync(libDir)
        .filter((file) => (file.endsWith('.ts') || file.endsWith('.tsx')) && !file.endsWith('.d.ts'));

      expect(files.length).toBeGreaterThan(0);

      for (const file of files) {
        const content = fs.readFileSync(path.join(libDir, file), 'utf8');
        const otherDomains = DOMAIN_LIBS.filter((d) => d !== libName);

        for (const other of otherDomains) {
          expect(content).not.toMatch(new RegExp(`from\\s+['"]@lib/${other}['"]`));
          expect(content).not.toMatch(new RegExp(`from\\s+['"]\\.\\./${other}`));
        }

        expect(content).not.toMatch(/\buseCurrentFrame\s*\(/);
        expect(content).not.toMatch(/\buseVideoConfig\s*\(/);
      }
    }
  });

  it('decouples KaTeX CSS from Latex.tsx and exposes @lib/core/katex.css', () => {
    const latexSource = fs.readFileSync(path.join(LIBS_ROOT, 'core/Latex.tsx'), 'utf8');
    const katexCssSource = fs.readFileSync(path.join(LIBS_ROOT, 'core/katex.css'), 'utf8');
    const corePkg = JSON.parse(
      fs.readFileSync(path.join(LIBS_ROOT, 'core/package.json'), 'utf8')
    ) as {exports?: Record<string, unknown>};

    expect(latexSource).not.toContain('katex.min.css');
    expect(katexCssSource).toContain("katex/dist/katex.min.css");
    expect(corePkg.exports?.['./katex.css']).toBe('./dist/katex.css');
  });
});

describe('Deterministic & Lifecycle Frame Contracts', () => {
  it('renders identically across repeated renders at the same pinned frame', () => {
    const firstPass = renderToStaticMarkup(
      <StaticFrameProvider frame={24} fps={30}>
        {renderFullShowcaseTree()}
      </StaticFrameProvider>
    );
    const secondPass = renderToStaticMarkup(
      <StaticFrameProvider frame={24} fps={30}>
        {renderFullShowcaseTree()}
      </StaticFrameProvider>
    );

    expect(firstPass).toBe(secondPass);
    expect(firstPass.length).toBeGreaterThan(5000);
  });

  it.each([0, 30, 120])(
    'renders all 37 components cleanly without throwing at frame %i',
    (frame) => {
      const html = renderToStaticMarkup(
        <StaticFrameProvider frame={frame} fps={30}>
          {renderFullShowcaseTree()}
        </StaticFrameProvider>
      );
      expect(html).toContain('<svg');
      expect(html).toContain('katex');
    }
  );

  it('renders cleanly outside both Remotion Player and StaticFrameProvider (default settled mode)', () => {
    const html = renderToStaticMarkup(
      <VideoThemeProvider theme={DARK_THEME}>
        <BarChart data={[{label: 'Settled', value: 100}]} />
        <Latex latex="a^2 + b^2 = c^2" />
      </VideoThemeProvider>
    );

    expect(html).toContain('Settled');
    expect(html).toContain('100');
    expect(html).toContain('katex');
  });
});

describe('P2 Extension Points', () => {
  it('supports custom tokenizeLine on CodeReveal, LineHighlighter, and CodeDiff', () => {
    const pythonTokenizer = (line: string): CodeToken[] =>
      line.split(/(\s+)/).map((part) => ({
        text: part,
        color: part === 'def' ? '#ff00aa' : '#112233',
      }));

    const revealHtml = renderToStaticMarkup(
      <StaticFrameProvider frame={120}>
        <CodeReveal lines={['def solve(x):']} tokenizeLine={pythonTokenizer} showCursor={false} />
      </StaticFrameProvider>
    );
    const highlightHtml = renderToStaticMarkup(
      <StaticFrameProvider frame={120}>
        <LineHighlighter
          lines={['def solve(x):']}
          focusRange={[1, 1]}
          tokenizeLine={pythonTokenizer}
        />
      </StaticFrameProvider>
    );
    const diffHtml = renderToStaticMarkup(
      <StaticFrameProvider frame={120}>
        <CodeDiff
          rows={[{type: 'added', text: 'def solve(x):'}]}
          tokenizeLine={pythonTokenizer}
        />
      </StaticFrameProvider>
    );

    expect(revealHtml).toContain('color:#ff00aa');
    expect(highlightHtml).toContain('color:#ff00aa');
    expect(diffHtml).toContain('color:#ff00aa');
  });

  it('supports rawLatex on MoleculeDiagram atoms for subscripted functional groups', () => {
    const html = renderToStaticMarkup(
      <StaticFrameProvider frame={120}>
        <MoleculeDiagram
          atoms={[
            {id: 'methyl', symbol: 'CH_3', rawLatex: true, x: 120, y: 120},
            {id: 'plain', symbol: 'Cl', x: 240, y: 120},
          ]}
          bonds={[{from: 'methyl', to: 'plain', order: 1}]}
        />
      </StaticFrameProvider>
    );

    // Subscripted CH_3 rendered with KaTeX msub structure rather than plain \text{CH_3}
    expect(html).toContain('msupsub');
    expect(html).toContain('Cl');
  });

  it('renders PieDonutChart responsively with bottom legend placement', () => {
    const html = renderToStaticMarkup(
      <StaticFrameProvider frame={120}>
        <PieDonutChart
          slices={[
            {label: 'One', value: 70, color: '#38bdf8'},
            {label: 'Two', value: 30, color: '#34d399'},
          ]}
          legendPlacement="bottom"
        />
      </StaticFrameProvider>
    );

    expect(html).toContain('flex-direction:column');
    expect(html).toContain('max-width:100%');
    expect(html).toContain('height:auto');
  });
});

describe('P0 Vietnamese THPT & HSG Math Contracts', () => {
  it('computes nice ticks, pi ticks, and splits curves across asymptotes', () => {
    expect(niceTickValues([0, 100], 5)).toEqual([20, 40, 60, 80, 100]);

    const piTicks = piTickValues([-Math.PI, Math.PI], 0.5);
    expect(piTicks.map((t) => t.latex)).toEqual(['-\\pi', '-\\frac{\\pi}{2}', '\\frac{\\pi}{2}', '\\pi']);

    const segments = sampleCurveSegments(
      (x) => 1 / (x - 1),
      -1,
      3,
      80,
      [-5, 5],
      (x) => x * 100,
      (y) => 500 - y * 50,
      {asymptotes: [1]}
    );
    expect(segments.length).toBeGreaterThanOrEqual(2);
  });

  it('renders CoordinatePlane equal aspectRatio, VariationTable, SignTable, NumberLine, and StepDerivation', () => {
    const html = renderToStaticMarkup(
      <StaticFrameProvider frame={120}>
        <VideoThemeProvider theme={LIGHT_THEME}>
          <CoordinatePlane
            xDomain={[-Math.PI, Math.PI]}
            yDomain={[-2, 2]}
            xTickFormat="pi"
            aspectRatio="equal"
            width={800}
            height={600}
          >
            <AnimatedCurve fn={(x) => 1 / (x - 0.5)} asymptotes={[0.5]} dashed />
            <PointMarker x={0} y={-2} label="A" projectToAxes />
          </CoordinatePlane>
          <VariationTable
            nodes={[
              {x: '-\\infty', yPosition: 'bottom', yValue: '-\\infty'},
              {x: '0', derivativeMark: '0', yPosition: 'top', yValue: '4'},
              {x: '+\\infty', yPosition: 'bottom', yValue: '-\\infty'},
            ]}
            intervals={[
              {sign: '+', trend: 'up'},
              {sign: '-', trend: 'down'},
            ]}
          />
          <SignTable
            xValues={['-\\infty', '2', '+\\infty']}
            highlightSigns="+"
            rows={[{label: 'x - 2', marks: ['0'], signs: ['-', '+']}]}
          />
          <NumberLine
            domain={[-3, 3]}
            ticks={[{value: 0, latex: '0'}]}
            intervals={[
              {from: '-inf', to: 0, rightBracket: ')', mode: 'exclude'},
              {from: 0, to: '+inf', leftBracket: '[', mode: 'keep'},
            ]}
          />
          <StepDerivation
            steps={[
              {id: 'a', left: 'P', relation: '\\ge', right: '2', note: 'Áp dụng BĐT Cô-si'},
            ]}
          />
        </VideoThemeProvider>
      </StaticFrameProvider>
    );

    expect(html).toContain('Variation table');
    expect(html).toContain('Sign table');
    expect(html).toContain('Number line');
    expect(html).toContain('Áp dụng BĐT Cô-si');
    expect(html).toContain('<pattern');
  });

  it('renders P1 AsymptoteLine, TangentLine, HalfPlaneRegion, UnitCircle, GeometryCanvas, and ProbabilityTree', () => {
    const clipped = clipLineToBox(
      {x: -50, y: 100},
      {x: 350, y: 100},
      {left: 0, right: 200, top: 0, bottom: 200}
    );
    expect(clipped).toEqual([
      {x: 0, y: 100},
      {x: 200, y: 100},
    ]);

    const poly = clipPolygonHalfPlane(
      [
        {x: 0, y: 0},
        {x: 4, y: 0},
        {x: 4, y: 4},
        {x: 0, y: 4},
      ],
      1,
      1,
      4
    );
    expect(poly.length).toBe(3);

    const html = renderToStaticMarkup(
      <StaticFrameProvider frame={120}>
        <VideoThemeProvider theme={LIGHT_THEME}>
          <CoordinatePlane xDomain={[-2, 4]} yDomain={[-2, 6]}>
            <HalfPlaneRegion a={1} b={1} c={3} operator="<=" shadeTarget="excluded" label="x+y=3" />
            <AsymptoteLine type="oblique" slope={1} intercept={0} label="y=x" />
            <TangentLine fn={(x) => x * x} x0={(p) => p * 2} showSlopeTriangle />
          </CoordinatePlane>
          <UnitCircle toAngle={(3 * Math.PI) / 4} showTanAxis showCotAxis />
          <GeometryCanvas xDomain={[-2, 4]} yDomain={[-2, 4]}>
            <GeoPolygon points={[[0, 0], [3, 0], [1, 2]]} />
            <GeoCircle center={[1, 1]} radius={1.2} />
            <GeoAngle vertex={[0, 0]} rayA={[3, 0]} rayB={[1, 2]} arcs={2} label="\alpha" />
            <GeoPoint at={[1, 2]} label="A" />
          </GeometryCanvas>
          <ProbabilityTree
            branches={[
              {id: 'A', label: 'A', edgeLabel: '0.5', highlight: true},
              {id: 'Ac', label: '\\overline{A}', edgeLabel: '0.5'},
            ]}
          />
        </VideoThemeProvider>
      </StaticFrameProvider>
    );

    expect(html).toContain('Trigonometric unit circle');
    expect(html).toContain('Euclidean geometry canvas');
    expect(html).toContain('Probability tree');
  });

  it('computes 3D projections and renders P2 Space3D, RiemannSum, CobwebPlot, VennDiagram, and TermGrouping', () => {
    const cav = projectCavalier3D({x: 0, y: 1, z: 2}, {scale: 100, origin: {x: 300, y: 400}});
    expect(cav.x).toBeCloseTo(400, 4);
    expect(cav.y).toBeCloseTo(200, 4);

    const orb = projectOrbit3D({x: 0, y: 0, z: 0}, {origin: {x: 250, y: 350}});
    expect(orb.x).toBeCloseTo(250, 4);
    expect(orb.y).toBeCloseTo(350, 4);

    const html = renderToStaticMarkup(
      <StaticFrameProvider frame={120}>
        <VideoThemeProvider theme={LIGHT_THEME}>
          <Space3DCanvas projection="orbit" yawDeg={35} pitchDeg={22}>
            <OxyzAxes showUnitVectors showNegativeAxes />
            <Polyhedron3D preset="prism-tri" />
            <SpaceSegment
              from={[1.4, -1.7, 3]}
              to={[1.4, -1.7, 0]}
              kind="altitude"
              showRightAngle
              rightAngleRef={[1.4, 1.7, 0]}
              label="h"
            />
            <SpacePlaneSlice
              points={[
                [1, 0, 1],
                [0, 1, 1],
                [-1, 0, 1],
              ]}
              label="(P)"
            />
            <DihedralAngleMarker
              apex={[0, 0, 0]}
              ray1={[1, 0, 0]}
              ray2={[0, 0, 1]}
              label="\varphi"
            />
          </Space3DCanvas>
          <CoordinatePlane xDomain={[0, 3]} yDomain={[0, 5]}>
            <RiemannSum fn={(x) => x * x} fromX={0} toX={2} subdivisions={[4, 8]} method="trapezoid" />
            <CobwebPlot fn={(x) => Math.sqrt(2 + x)} u0={0.5} steps={4} />
          </CoordinatePlane>
          <VennDiagram
            sets={[
              {id: 'A', label: 'A'},
              {id: 'B', label: 'B'},
              {id: 'C', label: 'C'},
            ]}
            highlightRegion="A_AND_B_AND_C"
            regionLabels={{center: '3'}}
          />
          <TermGrouping
            groups={[
              {
                id: 'g1',
                latex: '(x - 1) + \\frac{4}{x - 1}',
                annotation: 'Cô-si:',
                annotationMath: '\\ge 4',
                highlight: true,
              },
            ]}
          />
        </VideoThemeProvider>
      </StaticFrameProvider>
    );

    expect(html).toContain('3D spatial geometry canvas');
    expect(html).toContain('Venn diagram');
    expect(html).toContain('Cô-si:');
    expect(html).toContain('S_n');
  });

  it('renders P3 SolidOfRevolution, CombinatorialGrid, and ModularCircle cleanly', () => {
    const html = renderToStaticMarkup(
      <StaticFrameProvider frame={120}>
        <VideoThemeProvider theme={LIGHT_THEME}>
          <CoordinatePlane xDomain={[-0.2, 2.5]} yDomain={[-2, 2]} aspectRatio="equal">
            <SolidOfRevolution
              fn={(x) => 0.5 + 0.4 * x}
              lowerFn={(x) => 0.2 * x}
              fromX={0}
              toX={2}
              sliceAtX={1.2}
              sliceLabel="R(x)"
            />
          </CoordinatePlane>
          <CombinatorialGrid
            rows={4}
            cols={5}
            checkerboard
            highlightedCells={[{row: 1, col: 2, label: 'A'}]}
            paths={[{points: [[0, 0], [3, 0], [3, 4], [5, 4]], label: 'P'}]}
          />
          <ModularCircle
            modulus={7}
            stepMode="power"
            multiplier={3}
            startValue={1}
            highlightResidues={[1]}
            centerLabel="\mathrm{ord}_7(3)=6"
          />
        </VideoThemeProvider>
      </StaticFrameProvider>
    );

    expect(html).toContain('Combinatorial lattice grid');
    expect(html).toContain('Modular arithmetic residue circle');
    expect(html).toContain('R(x)');
  });

  it('scales inline Latex with inlineScale/mathScale, propagates --remotion-ui-font, and connects theme typography tokens', () => {
    const customFont = '"Be Vietnam Pro", sans-serif';
    const html = renderToStaticMarkup(
      <StaticFrameProvider frame={120}>
        <VideoThemeProvider
          theme={{
            ...LIGHT_THEME,
            typography: {
              fontFamily: customFont,
              titleSize: 120,
              headingSize: 60,
              bodySize: 40,
              mathScale: 1.1,
            },
          }}
        >
          <Latex latex="x^2 + 1" fontSize={32} />
          <Latex latex="a + b" fontSize="inherit" />
          <Latex latex="\int x\,dx" displayMode fontSize={50} />
          <TitleCard title="ỨNG DỤNG ĐẠO HÀM" />
          <CalloutBox label="Lưu ý">Nội dung</CalloutBox>
          <EnergyProfile
            reactantEnergy={30}
            activationPeak={80}
            productEnergy={20}
            labels={{yAxis: 'Năng lượng thế', reactants: 'Chất tham gia'}}
          />
        </VideoThemeProvider>
      </StaticFrameProvider>
    );

    // Inline 32 * 0.85 * 1.1 = 29.9px; inherit 0.85 * 1.1 = 0.935em; display 50 * 1.1 = 55px
    expect(html).toContain('font-size:29.9px');
    expect(html).toContain('font-size:0.935em');
    expect(html).toContain('font-size:55px');
    expect(html).toContain('--remotion-ui-font:&quot;Be Vietnam Pro&quot;, sans-serif');
    // TitleCard uses titleSize=120 and lineHeight=1.18
    expect(html).toContain('font-size:120px');
    expect(html).toContain('line-height:1.18');
    // CalloutBox body uses bodySize * 1.071 ~= 43px
    expect(html).toContain('font-size:43px');
    // EnergyProfile renders localized Vietnamese text labels via SVG text without KaTeX wrapping
    expect(html).toContain('Năng lượng thế');
    expect(html).toContain('Chất tham gia');
  });
});

describe('P0 Vietnamese THPT & HSG Physics Contracts', () => {
  it('generates valid SVG coil paths via buildSpringCoilPath', () => {
    const pathD = buildSpringCoilPath({x: 0, y: 0}, {x: 200, y: 0}, 8, 15, 16);
    expect(pathD.startsWith('M 0.00 0.00 L ')).toBe(true);
    expect(pathD.endsWith(' L 200.00 0.00')).toBe(true);
  });

  it('renders upgraded PhysicsStage, ForceVector, TrajectoryMotion, SpringOscillator, PendulumRig and new P0 components at frame 0 and 120', () => {
    for (const frame of [0, 120]) {
      const html = renderToStaticMarkup(
        <StaticFrameProvider frame={frame} fps={30}>
          <VideoThemeProvider theme={LIGHT_THEME}>
            <PhysicsStage pixelsPerMeter={100} groundY={0} wallX={-1} showTicks>
              <ForceVector
                origin={[0, 0]}
                originAt={(t) => [t * 0.5, 1]}
                fx={2}
                fy={1.5}
                vectorAt={(t) => [2 + 0.1 * t, 1.5]}
                showAngleArc
                angleLabel="\alpha"
              />
              <VectorSumDiagram
                mode="polygon"
                vectors={[
                  {fx: 2, fy: 0.4, label: '\\vec{F}_1'},
                  {fx: 0.8, fy: 1.6, label: '\\vec{F}_2'},
                ]}
              />
              <TrajectoryMotion
                positionAt={(t) => [2 * t, 4 * t - 4.9 * t * t]}
                maxTime={0.8}
                showVelocity
                showAcceleration
                strobeInterval={0.2}
                showProjections
              />
              <SpringOscillator
                anchor={[0, 1]}
                restLength={2}
                amplitude={0.5}
                omega={3}
                angleDeg={30}
                equilibriumOffset={0.4}
                showVectors
              />
              <PendulumRig
                pivot={[0, 2]}
                length={2}
                pegDistanceBelowPivot={1}
                maxAngleRad={0.4}
                omega={3}
                showForces
              />
              <EnergyBarGauge omega={Math.PI} amplitude={1.2} x={720} y={40} />
            </PhysicsStage>
            <InclinedPlaneRig
              angleDeg={35}
              frictionCoeff={0.25}
              pulleyAtTop
              hangingMassLabel="m_2"
              showForceDiagram
            />
            <PhasorDiagram
              showResultant
              highlightSector={[0, Math.PI / 2]}
              phasors={[
                {id: 'x1', amplitude: 3, omega: Math.PI, phase0: 0, label: 'x_1'},
                {id: 'x2', amplitude: 2, omega: Math.PI, phase0: Math.PI / 3, label: 'x_2'},
              ]}
            />
          </VideoThemeProvider>
        </StaticFrameProvider>
      );

      expect(html).toContain('Physics simulation stage');
      expect(html).toContain('Inclined plane mechanics diagram');
      expect(html).toContain('Fresnel phasor diagram');
      expect(html).toContain('Cơ năng');
      expect(html).toContain('<pattern');
    }
  });
});

describe('P1 Vietnamese THPT & HSG Physics Contracts', () => {
  it('traces 2D streamlines deterministically via traceStreamline2D', () => {
    const pts = traceStreamline2D(
      (x, y) => ({x: -y, y: x}),
      {x: 1, y: 0},
      0.1,
      20,
      {minX: -2, maxX: 2, minY: -2, maxY: 2}
    );
    expect(pts.length).toBe(21);
    expect(Math.hypot(pts[20].x, pts[20].y)).toBeCloseTo(1, 1);
  });

  it('renders StandingWave, WaveInterference2D, ElectricCircuit, RlcPhasor, and both modes of FieldLines2D at frame 0 and 120', () => {
    for (const frame of [0, 120]) {
      const html = renderToStaticMarkup(
        <StaticFrameProvider frame={frame} fps={30}>
          <VideoThemeProvider theme={LIGHT_THEME}>
            <StandingWave boundary="fixed-fixed" harmonics={3} label="\ell = 3\lambda/2" />
            <StandingWave boundary="fixed-free" harmonics={2} />
            <WaveInterference2D
              sourceDistance={4.4}
              wavelength={1.0}
              probePoint={[1.0, 1.8]}
              phaseDiffRad={Math.PI}
            />
            <ElectricCircuit
              resistorStyle="zigzag"
              branches={[
                {id: 'ac', from: [0, 0], to: [0, 2], type: 'ac-source', label: 'u(t)', current: (t) => Math.sin(t)},
                {id: 'r', from: [0, 2], to: [2, 2], type: 'resistor', label: 'R', current: (t) => Math.sin(t)},
                {id: 'l', from: [2, 2], to: [4, 2], type: 'inductor', label: 'L', current: (t) => Math.sin(t)},
                {id: 'c', from: [4, 2], to: [4, 0], type: 'capacitor', label: 'C', current: (t) => Math.sin(t)},
                {id: 'b', from: [4, 0], to: [2, 0], type: 'bulb', current: (t) => Math.sin(t)},
                {id: 'a', from: [2, 0], to: [0, 0], type: 'ammeter', meterReading: '0.7 A', current: (t) => Math.sin(t)},
              ]}
            />
            <RlcPhasor ur={100} ul={80} uc={80} mode="polygon" />
            <FieldLines2D mode="electrostatic" />
            <FieldLines2D mode="magnetic-uniform" magneticDirection="dot" />
          </VideoThemeProvider>
        </StaticFrameProvider>
      );

      expect(html).toContain('Standing wave simulation');
      expect(html).toContain('2D two-source wave interference diagram');
      expect(html).toContain('Electrical circuit schematic');
      expect(html).toContain('AC RLC phasor diagram');
      expect(html).toContain('Cộng hưởng (φ = 0)');
      expect(html).toContain('2D electromagnetic field lines simulation');
    }
  });
});

describe('P2 Vietnamese THPT & HSG Physics Contracts', () => {
  it('renders GasPistonChamber, ThermoCycleDiagram, RayOpticsBench, YoungSlitPattern, and ElectromagneticInduction cleanly at frame 0 and 120', () => {
    for (const frame of [0, 120]) {
      const html = renderToStaticMarkup(
        <StaticFrameProvider frame={frame} fps={30}>
          <VideoThemeProvider theme={LIGHT_THEME}>
            <GasPistonChamber thermalWall="adiabatic" heatFlux="heating" temperatureAt={450} />
            <ThermoCycleDiagram
              diagramType="pV"
              states={[
                {id: '1', label: '1', x: 2, y: 4.5},
                {id: '2', label: '2', x: 5, y: 1.8},
                {id: '3', label: '3', x: 6, y: 1.2},
                {id: '4', label: '4', x: 2.5, y: 3.0},
              ]}
              processes={[
                {from: '1', to: '2', kind: 'isothermal'},
                {from: '2', to: '3', kind: 'adiabatic'},
                {from: '3', to: '4', kind: 'isothermal'},
                {from: '4', to: '1', kind: 'adiabatic'},
              ]}
            />
            <RayOpticsBench lensType="converging" objectDistance={(t) => 1.4 + t * 0.5} />
            <RayOpticsBench lensType="diverging" objectDistance={2.5} />
            <YoungSlitPattern mode="monochromatic" wavelengthNm={532} />
            <YoungSlitPattern mode="white-light" />
            <ElectromagneticInduction
              magneticDirection="cross"
              rodVelocity={(t) => 1.5 * Math.cos(t)}
            />
          </VideoThemeProvider>
        </StaticFrameProvider>
      );

      expect(html).toContain('Ideal gas cylinder and piston simulation');
      expect(html).toContain('Thermodynamic cycle diagram');
      expect(html).toContain('Thin lens geometric ray optics bench');
      expect(html).toContain('Young double-slit light interference pattern');
      expect(html).toContain('Electromagnetic induction sliding conductor rail simulation');
    }
  });
});

describe('P3 Vietnamese HSG VPhO & Modern Physics Contracts', () => {
  it('integrates ODEs accurately using solveOdeRK4', () => {
    const expSamples = solveOdeRK4((_t, y) => [-y[0]], [1], 0, 1, 50);
    expect(expSamples.length).toBe(51);
    expect(expSamples[50].y[0]).toBeCloseTo(Math.exp(-1), 5);

    // Simple harmonic oscillator: x'' = -x => [v, -x]
    const shoSamples = solveOdeRK4((_t, y) => [y[1], -y[0]], [1, 0], 0, Math.PI, 100);
    expect(shoSamples[100].y[0]).toBeCloseTo(-1, 5);
    expect(shoSamples[100].y[1]).toBeCloseTo(0, 5);
  });

  it('renders PulleySystem variants, CollisionTrack modes, RigidBodyPivot, CircularMotionRig, KeplerOrbit, EnergyLevelDiagram, and NuclearDecayView at frame 0 and 120', () => {
    for (const frame of [0, 120]) {
      const html = renderToStaticMarkup(
        <StaticFrameProvider frame={frame} fps={30}>
          <VideoThemeProvider theme={LIGHT_THEME}>
            <PulleySystem variant="atwood" m1={2.0} m2={3.2} />
            <PulleySystem variant="movable" m1={2.0} m2={2.5} />
            <PulleySystem variant="table-edge" m1={1.8} m2={2.4} frictionCoeff={0.2} />
            <CollisionTrack collisionType="elastic" />
            <CollisionTrack collisionType="inelastic" />
            <RigidBodyPivot
              animateRotation
              forces={[
                {id: 'f1', r: -2.2, angleDeg: -90, magnitude: 2, label: '\\vec{F}_1'},
                {id: 'f2', r: 1.8, angleDeg: -45, magnitude: 2.5, label: '\\vec{F}_2'},
              ]}
            />
            <CircularMotionRig angularAccel={0.3} />
            <KeplerOrbit eccentricity={0.55} />
            <EnergyLevelDiagram useVisualSpacing />
            <NuclearDecayView rows={6} cols={8} halfLifeSec={2.0} />
          </VideoThemeProvider>
        </StaticFrameProvider>
      );

      expect(html).toContain('Pulley system mechanics simulation');
      expect(html).toContain('1D momentum conservation collision track');
      expect(html).toContain('Rigid body torque and lever arm diagram');
      expect(html).toContain('Circular motion and centripetal acceleration simulation');
      expect(html).toContain('Kepler elliptical orbit and equal-area law simulation');
      expect(html).toContain('Bohr atomic energy levels and photon transition diagram');
      expect(html).toContain('Radioactive nuclear decay lattice and exponential curve');
    }
  });
});

describe('P0 Vietnamese THPT & HSG Chemistry Contracts', () => {
  it('generates regular polygon vertices and smooth spectral curves deterministically', () => {
    const hex = generatePolygonVertices(200, 200, 6, 100, -90);
    expect(hex.length).toBe(6);
    expect(hex[0].x).toBeCloseTo(200, 4);
    expect(hex[0].y).toBeCloseTo(100, 4);

    const specGauss = sampleSpectralCurve([{center: 50, intensity: 100, width: 5}], [0, 100], 20, 'gaussian');
    expect(specGauss.length).toBe(21);
    expect(specGauss[10].y).toBeCloseTo(100, 4);

    const specLor = sampleSpectralCurve([{center: 50, intensity: 80, width: 10}], [0, 100], 20, 'lorentzian');
    expect(specLor[10].y).toBeCloseTo(80, 4);
  });

  it('renders upgraded Chemistry v2 components and OrganicStructureBuilder templates at frame 0 and 120', () => {
    for (const frame of [0, 120]) {
      const html = renderToStaticMarkup(
        <StaticFrameProvider frame={frame} fps={30}>
          <VideoThemeProvider theme={LIGHT_THEME}>
            <MoleculeDiagram
              atoms={[
                {id: 'c1', symbol: 'C', skeletalCarbon: true, x: 200, y: 200, formalCharge: '\\delta^+'},
                {id: 'n1', symbol: 'NH_3', rawLatex: true, x: 350, y: 200, lonePairs: 1},
                {id: 'cl', symbol: 'Cl', x: 200, y: 340, lonePairs: 3, formalCharge: '\\delta^-'},
              ]}
              bonds={[
                {from: 'c1', to: 'n1', kind: 'coordinate', state: 'forming'},
                {from: 'c1', to: 'cl', stereo: 'wedge', state: 'breaking'},
              ]}
              curvedArrows={[{from: 'n1', to: 'c1', electrons: 2}]}
            />
            <BohrAtom
              symbol="Na"
              protons={11}
              shells={[2, 8, 1]}
              highlightValenceShell
              ionCharge={1}
              electronTransition={{fromShell: 3, toShell: 2}}
            />
            <ReactionEquation
              arrowType="reversible"
              enthalpyLatex="\Delta_r H^\circ_{298} = -92\text{ kJ}"
              reactants={[{latex: '\\text{N}_2', state: 'g', oxidationNumber: '0'}]}
              products={[{coeff: '2', latex: '\\text{NH}_3', state: 'g', gas: true, oxidationNumber: '-3'}]}
              oxidationSteps={[{fromSpeciesIdx: 0, toSpeciesIdx: 0, electronDeltaLabel: '+6e'}]}
            />
            <EnergyProfile
              reactantEnergy={50}
              activationPeak={140}
              catalystActivationPeak={105}
              productEnergy={20}
              intermediates={[{energy: 70, peakBefore: 120, label: 'I_1'}]}
            />
            <BeakerVessel
              effervescence
              heating
              precipitate={{color: '#ffffff', label: '\\text{BaSO}_4'}}
              electrodeStrip={{label: '\\text{Fe}', coatingColor: '#d97706'}}
            />
            <OrganicStructureBuilder
              template="naphthalene"
              showNumbering
              substituents={[{position: 1, groupLatex: 'SO_3H', highlight: true}]}
            />
            <OrganicStructureBuilder
              template="zigzag-chain"
              chainLength={5}
              doubleBonds={[2]}
              substituents={[{position: 1, groupLatex: 'COOH', stereo: 'dash'}]}
            />
          </VideoThemeProvider>
        </StaticFrameProvider>
      );

      expect(html).toContain('2D molecular structure diagram');
      expect(html).toContain('Bohr model of Na');
      expect(html).toContain('Reversible reaction arrow');
      expect(html).toContain('Reaction energy profile diagram');
      expect(html).toContain('Laboratory beaker vessel');
      expect(html).toContain('Automated organic molecular structure diagram');
    }
  });
});

describe('P1 Vietnamese THPT & HSG Chemistry Contracts', () => {
  it('renders OrbitalDiagram, PeriodicTableHighlight, TitrationBench, and ElectrochemicalCell cleanly at frame 0 and 120', () => {
    for (const frame of [0, 120]) {
      const html = renderToStaticMarkup(
        <StaticFrameProvider frame={frame} fps={30}>
          <VideoThemeProvider theme={LIGHT_THEME}>
            <OrbitalDiagram mode="both" aoShape="dz2" />
            <OrbitalDiagram mode="shapes" aoShape="dx2y2" />
            <PeriodicTableHighlight mode="compact" trendOverlay="radius" zoomAtomicNumber={17} />
            <PeriodicTableHighlight mode="full" trendOverlay="metallic" zoomAtomicNumber={79} />
            <TitrationBench mode="strong-acid-strong-base" indicator="methyl-orange" />
            <TitrationBench mode="weak-acid-strong-base" indicator="phenolphthalein" pKa={4.76} />
            <ElectrochemicalCell cellType="galvanic" />
            <ElectrochemicalCell cellType="electrolysis" currentAmps={5.0} anodeGas cathodeGas />
          </VideoThemeProvider>
        </StaticFrameProvider>
      );

      expect(html).toContain('Atomic orbital box diagram and wavefunction shape');
      expect(html).toContain('Periodic table element and trend explorer');
      expect(html).toContain('Acid-base titration bench and pH curve simulation');
      expect(html).toContain('Electrochemical galvanic or Faraday electrolysis cell');
    }
  });
});

describe('P2 Vietnamese THPT & HSG Chemistry Contracts', () => {
  it('renders PhaseDiagramPT, ReactionKineticsView, EquilibriumShiftLab, and all SpectrumAnalyzer modes cleanly at frame 0 and 120', () => {
    for (const frame of [0, 120]) {
      const html = renderToStaticMarkup(
        <StaticFrameProvider frame={frame} fps={30}>
          <VideoThemeProvider theme={LIGHT_THEME}>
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
            <PhaseDiagramPT substance="CO2" />
            <ReactionKineticsView
              temperatureK={480}
              compareTemperatureK={300}
              activationEnergyKJ={50}
              catalystActivationKJ={36}
            />
            <EquilibriumShiftLab disturbance="increase-pressure" />
            <EquilibriumShiftLab disturbance="increase-temp" enthalpySign="exothermic" />
            <EquilibriumShiftLab disturbance="catalyst" />
            <SpectrumAnalyzer
              mode="ir"
              peaks={[
                {position: 3340, intensity: 78, width: 240, labelLatex: '\\text{O-H}'},
                {position: 1715, intensity: 88, width: 45, labelLatex: '\\text{C=O}'},
              ]}
            />
            <SpectrumAnalyzer
              mode="ms"
              molecularIonMz={60}
              peaks={[
                {position: 15, intensity: 28},
                {position: 43, intensity: 100, labelLatex: '43'},
                {position: 60, intensity: 45, labelLatex: 'M^+ = 60'},
              ]}
            />
            <SpectrumAnalyzer
              mode="atomic-line"
              lineKind="emission"
              peaks={[
                {position: 656.3, intensity: 95, labelLatex: 'H_\\alpha'},
                {position: 486.1, intensity: 78, labelLatex: 'H_\\beta'},
              ]}
            />
            <SpectrumAnalyzer
              mode="atomic-line"
              lineKind="absorption"
              peaks={[{position: 589.0, intensity: 90, labelLatex: 'Na_D'}]}
            />
          </VideoThemeProvider>
        </StaticFrameProvider>
      );

      expect(html).toContain('Pressure-temperature phase diagram');
      expect(html).toContain('Reaction kinetics collision chamber and Maxwell-Boltzmann distribution');
      expect(html).toContain('Le Chatelier chemical equilibrium shift concentration lab');
      expect(html).toContain('Infrared spectroscopy analyzer');
      expect(html).toContain('Mass spectrometry analyzer');
      expect(html).toContain('Atomic optical line spectrum analyzer');
    }
  });
});

describe('P3 Vietnamese HSG VChO & Solid-State Chemistry Contracts', () => {
  it('renders CrystalLattice3D presets, HessCycleDiagram variants, and LabApparatus presets cleanly at frame 0 and 120', () => {
    for (const frame of [0, 120]) {
      const html = renderToStaticMarkup(
        <StaticFrameProvider frame={frame} fps={30}>
          <VideoThemeProvider theme={LIGHT_THEME}>
            <CrystalLattice3D latticeType="sc" atomRadiiMode="space-filling" />
            <CrystalLattice3D latticeType="bcc" highlightUnitSlice />
            <CrystalLattice3D latticeType="fcc" highlightUnitSlice />
            <CrystalLattice3D latticeType="nacl" highlightUnitSlice />
            <CrystalLattice3D latticeType="diamond" highlightUnitSlice />
            <HessCycleDiagram variant="hess" />
            <HessCycleDiagram variant="born-haber" highlightRoute="auto" />
            <LabApparatus preset="distillation" />
            <LabApparatus preset="separatory-extraction" />
            <LabApparatus preset="gas-collection" collectionMethod="water-displacement" />
            <LabApparatus preset="gas-collection" collectionMethod="upward-air" />
            <LabApparatus preset="gas-collection" collectionMethod="downward-air" />
          </VideoThemeProvider>
        </StaticFrameProvider>
      );

      expect(html).toContain('3D crystal unit cell lattice visualization');
      expect(html).toContain('Thermochemical Hess and Born-Haber cycle diagram');
      expect(html).toContain('Modular laboratory chemistry apparatus');
    }
  });
});

describe('P1 STEM Charts & Tables Contracts', () => {
  it('computes histogram bins, quartiles/outliers, linear regression, and quadratic regression accurately', () => {
    const bins = computeHistogramBins([
      {from: 0, to: 5, count: 4},
      {from: 5, to: 15, count: 6},
    ]);
    expect(bins.length).toBe(2);
    expect(bins[0].relativeFrequency).toBeCloseTo(0.4, 5);
    expect(bins[1].density).toBeCloseTo(0.6, 5);
    expect(bins[1].cumulativeCount).toBe(10);

    const autoBins = binNumericValues([1, 2, 3, 4, 5, 6], {min: 0, max: 6, step: 2});
    expect(autoBins.map((b) => b.count)).toEqual([1, 2, 3]);

    const q = computeQuartiles([2, 4, 5, 6, 7, 8, 9, 25]);
    expect(q.median).toBeCloseTo(6.5, 5);
    expect(q.q1).toBeCloseTo(4.5, 5);
    expect(q.q3).toBeCloseTo(8.5, 5);
    expect(q.iqr).toBeCloseTo(4, 5);
    expect(q.outliers).toEqual([25]);

    const lin = computeLinearRegression([
      {x: 1, y: 3},
      {x: 2, y: 5},
      {x: 3, y: 7},
    ]);
    expect(lin.slope).toBeCloseTo(2, 5);
    expect(lin.intercept).toBeCloseTo(1, 5);
    expect(lin.r2).toBeCloseTo(1, 5);

    const quad = computeQuadraticRegression([
      {x: 0, y: 1},
      {x: 1, y: 2},
      {x: 2, y: 5},
      {x: 3, y: 10},
    ]);
    expect(quad.a).toBeCloseTo(1, 4);
    expect(quad.b).toBeCloseTo(0, 4);
    expect(quad.c).toBeCloseTo(1, 4);
    expect(quad.r2).toBeCloseTo(1, 4);
  });

  it('renders HistogramChart, BoxPlotChart, ScatterRegressionChart, and TraceTruthTable (both modes) cleanly at frame 0 and 120', () => {
    for (const frame of [0, 120]) {
      const html = renderToStaticMarkup(
        <StaticFrameProvider frame={frame} fps={30}>
          <VideoThemeProvider theme={LIGHT_THEME}>
            <HistogramChart
              title="Histogram"
              showPolygon
              showOgive
              bins={[
                {from: 0, to: 2, count: 4},
                {from: 2, to: 6, count: 8},
              ]}
            />
            <HistogramChart values={[1, 2, 3, 4, 5, 6, 7, 8]} intervalNotation />
            <BoxPlotChart
              orientation="vertical"
              showIqrBracket
              referenceLine={{value: 5, label: 'Target'}}
              groups={[
                {id: 'a', label: 'A', values: [2, 4, 5, 6, 7, 8, 20]},
                {id: 'b', label: 'B', stats: {min: 3, q1: 4.5, median: 6, q3: 7.5, max: 9}},
              ]}
            />
            <BoxPlotChart
              orientation="horizontal"
              groups={[{id: 'h', labelLatex: 'X_1', values: [1, 2, 3, 4, 5]}]}
            />
            <ScatterRegressionChart
              regression="quadratic"
              showResiduals
              showConfidenceBand
              xLabelLatex="x"
              yLabelLatex="y"
              points={[
                {x: 0, y: 1.1, xErr: 0.1, yErr: 0.2},
                {x: 1, y: 2.0, xErr: 0.1, yErr: 0.2},
                {x: 2, y: 4.9, xErr: 0.1, yErr: 0.2},
                {x: 3, y: 10.1, xErr: 0.1, yErr: 0.2},
              ]}
            />
            <ScatterRegressionChart
              series={[
                {
                  id: 'exp',
                  label: 'Decay',
                  regression: 'exponential',
                  points: [
                    {x: 0, y: 10},
                    {x: 1, y: 5},
                    {x: 2, y: 2.5},
                  ],
                },
              ]}
            />
            <TraceTruthTable
              mode="trace"
              title="Binary Search Trace"
              columns={[
                {key: 'low', label: 'low', role: 'pointer'},
                {key: 'mid', label: 'mid', role: 'pointer'},
              ]}
              rows={[
                {
                  stepLabel: 'S1',
                  values: {low: 0, mid: 3},
                  cellStates: {mid: 'write'},
                  note: 'Update mid',
                },
              ]}
            />
            <TraceTruthTable
              mode="truth"
              title="XOR Gate Truth Table"
              columnGroups={[
                {label: 'Inputs', colSpan: 2, accent: 'input'},
                {label: 'Output', colSpan: 1, accent: 'output'},
              ]}
              columns={[
                {key: 'a', label: 'A', role: 'input'},
                {key: 'b', label: 'B', role: 'input'},
                {key: 'out', label: <Latex latex="A \oplus B" fontSize={18} />, role: 'output'},
              ]}
              rows={[
                {values: {a: 0, b: 0, out: 0}},
                {values: {a: 0, b: 1, out: 1}, rowState: 'match'},
              ]}
            />
          </VideoThemeProvider>
        </StaticFrameProvider>
      );

      expect(html).toContain('Grouped frequency histogram chart');
      expect(html).toContain('Box and whisker quartile distribution chart');
      expect(html).toContain('Experimental scatter and regression chart');
      expect(html).toContain('Algorithm execution trace table');
      expect(html).toContain('Logic truth table');
    }
  });
});

describe('P2 Multidimensional Charts Contracts', () => {
  it('renders HeatmapMatrix scales, ComboChart dual-axis bars+lines, and RadarChart polygon/circle cleanly at frame 0 and 120', () => {
    for (const frame of [0, 120]) {
      const html = renderToStaticMarkup(
        <StaticFrameProvider frame={frame} fps={30}>
          <VideoThemeProvider theme={LIGHT_THEME}>
            <HeatmapMatrix
              title="Confusion Matrix"
              colorScale="confusion"
              rowLabels={[{label: 'C0', labelLatex: 'C_0'}, 'C1']}
              colLabels={[{label: 'C0', labelLatex: 'C_0'}, 'C1']}
              values={[
                [42, 3],
                [1, 39],
              ]}
              highlightCells={[{row: 0, col: 0}]}
            />
            <HeatmapMatrix
              colorScale="diverging"
              rowLabels={['X', 'Y']}
              colLabels={['X', 'Y']}
              values={[
                [1.0, -0.75],
                [-0.75, null],
              ]}
              nullLabel="∞"
            />
            <ComboChart
              title="Revenue & Growth"
              categories={['Q1', 'Q2', 'Q3', 'Q4']}
              leftAxis={{labelLatex: 'R\\;(\\text{B})'}}
              rightAxis={{label: 'Growth', unit: '%'}}
              barSeries={[
                {id: 'r1', label: 'Product A', values: [12, 18, 22, 29]},
                {id: 'r2', label: 'Product B', values: [8, 11, 14, 17]},
              ]}
              lineSeries={[
                {id: 'g1', label: 'YoY', values: [8.5, 14.2, 12.1, 19.4], smooth: true},
              ]}
              showBarValues
            />
            <RadarChart
              title="Model Benchmark"
              gridShape="polygon"
              showValues
              axes={[
                {key: 'a', label: 'Speed'},
                {key: 'b', labelLatex: 'F_1'},
                {key: 'c', label: 'RAM'},
                {key: 'd', label: 'Latency'},
              ]}
              series={[
                {id: 'm1', label: 'V1', values: {a: 80, b: 90, c: 70, d: 85}},
                {id: 'm2', label: 'V2', values: [92, 84, 76, 88], dashed: true},
              ]}
            />
            <RadarChart
              gridShape="circle"
              axes={[
                {key: 'x', label: 'X'},
                {key: 'y', label: 'Y'},
                {key: 'z', label: 'Z'},
              ]}
              series={[{id: 'c1', label: 'CircleGrid', values: [50, 75, 90]}]}
            />
          </VideoThemeProvider>
        </StaticFrameProvider>
      );

      expect(html).toContain('2D heatmap and confusion matrix');
      expect(html).toContain('Dual-axis combo bar and line chart');
      expect(html).toContain('Multi-axis radar spider chart');
    }
  });
});

describe('P3 Financial & Infographic Charts Contracts', () => {
  it('renders WaterfallChart, FunnelChart (both shapes), and KpiStatCard cleanly at frame 0 and 120', () => {
    for (const frame of [0, 120]) {
      const html = renderToStaticMarkup(
        <StaticFrameProvider frame={frame} fps={30}>
          <VideoThemeProvider theme={LIGHT_THEME}>
            <WaterfallChart
              title="Profit Bridge"
              yLabelLatex="\\Delta\\;(\\text{USD})"
              items={[
                {id: 'start', label: 'Base', value: 100, kind: 'start'},
                {id: 'add', label: 'Sales', value: 40, kind: 'delta'},
                {id: 'sub', label: 'Costs', value: -55, kind: 'delta'},
                {id: 'net', labelLatex: '\\text{Net}', kind: 'total'},
              ]}
            />
            <FunnelChart
              title="Conversion Funnel"
              shape="trapezoid"
              stages={[
                {id: 'v', label: 'Visits', value: 1000, sublabel: 'All users'},
                {id: 's', label: 'Signups', value: 400},
                {id: 'p', label: 'Paid', value: 120},
              ]}
            />
            <FunnelChart
              shape="bar-centered"
              stages={[
                {id: 'a', label: 'Step 1', value: 500},
                {id: 'b', label: 'Step 2', value: 250},
              ]}
            />
            <KpiStatCard
              label="Latency"
              badge="API"
              value={38.5}
              suffix=" ms"
              decimalPlaces={1}
              delta={-18.2}
              deltaInvertColor
              deltaLabel="vs baseline"
              targetLabel="SLA < 50ms"
              sparkline={[55, 50, 46, 41, 38.5]}
            />
          </VideoThemeProvider>
        </StaticFrameProvider>
      );

      expect(html).toContain('Cumulative waterfall bridge chart');
      expect(html).toContain('Conversion funnel stage chart');
      expect(html).toContain('Quantitative KPI stat card');
    }
  });
});

describe('P0 Code Walkthrough v2 & Multi-Language Contracts', () => {
  it('tokenizes Python, C++, SQL, HTML, and JS URL strings accurately without comment bleed', () => {
    const jsTokens = tokenizeJsTs('const url = "https://example.com"; // trailing', 'dark');
    const urlTok = jsTokens.find((t) => t.text.includes('https://example.com'));
    const commentTok = jsTokens.find((t) => t.text.includes('// trailing'));
    expect(urlTok?.color).toBe('#86efac');
    expect(commentTok?.color).toBe('#64748b');

    const pyTokens = tokenizePython('def f(x): # compute', 'dark');
    expect(pyTokens.find((t) => t.text === 'def')?.color).toBe('#38bdf8');
    expect(pyTokens.find((t) => t.text === '# compute')?.color).toBe('#64748b');

    const cppTokens = tokenizeCpp('#include <vector>', 'dark');
    expect(cppTokens.find((t) => t.text.includes('#include'))?.color).toBe('#fb7185');
    expect(cppTokens.find((t) => t.text === '<vector>')?.color).toBe('#86efac');

    const sqlTokens = tokenizeSql('select COUNT(*) from users -- active', 'light');
    expect(sqlTokens.find((t) => t.text === 'select')?.color).toBe('#0369a1');
    expect(sqlTokens.find((t) => t.text === 'COUNT')?.color).toBe('#0f766e');
    expect(sqlTokens.find((t) => t.text === '-- active')?.color).toBe('#94a3b8');

    const htmlTokens = tokenizeHtml('<div class="card">Hi</div>', 'dark');
    expect(htmlTokens.find((t) => t.text === '<div')?.color).toBe('#fb7185');
    expect(htmlTokens.find((t) => t.text === 'class')?.color).toBe('#7dd3fc');

    expect(inferCodeLanguage('solution.cpp')).toBe('cpp');
    expect(inferCodeLanguage('queries.sql')).toBe('sql');
    expect(inferCodeLanguage(undefined, 'Python 3.12')).toBe('python');
    expect(tokenizeCodeLine('SELECT 1;', 'dark', 'sql')[0]?.color).toBe('#38bdf8');
  });

  it('preserves full-line token colors when slicing partial typewriter prefixes', () => {
    const full = tokenizePython('print("Xin chao")', 'dark');
    const partial = sliceTokensToLength(full, 10);
    expect(partial.map((t) => t.text).join('')).toBe('print("Xin');
    expect(partial[partial.length - 1]?.color).toBe('#86efac');
  });

  it('hides CodeReveal lines cleanly before delayFrames and supports revealGroups + indent guides', () => {
    const lines = ['def f(n):', '    for i in range(n):', '        print(i)'];
    const beforeHtml = renderToStaticMarkup(
      <StaticFrameProvider frame={5} fps={30}>
        <CodeWindow filename="test.py">
          <CodeReveal lines={lines} delayFrames={20} showIndentGuides indentSize={4} />
        </CodeWindow>
      </StaticFrameProvider>
    );
    expect(beforeHtml).toContain('opacity:0');
    expect(beforeHtml).not.toContain('opacity:1');

    const groupedHtml = renderToStaticMarkup(
      <StaticFrameProvider frame={25} fps={30}>
        <CodeWindow filename="test.py">
          <CodeReveal
            lines={lines}
            delayFrames={20}
            framesPerStep={10}
            revealGroups={[[1], [2, 3]]}
            showIndentGuides
            indentSize={4}
          />
        </CodeWindow>
      </StaticFrameProvider>
    );
    expect(groupedHtml).toContain('left:0ch');
  });

  it('supports multi-step LineHighlighter, focusRanges, inlineHighlights, CodeAnnotation sides/braces, and Split CodeDiff at frames 0 and 120', () => {
    const lines = [
      'def solve(a):',
      '    ans = 0',
      '    for x in a:',
      '        ans += x * x',
      '    return ans',
    ];

    for (const frame of [0, 35, 120]) {
      const html = renderToStaticMarkup(
        <StaticFrameProvider frame={frame} fps={30}>
          <VideoThemeProvider theme={DARK_THEME}>
            <CodeWindow
              width={900}
              showWindowControls
              maxVisibleLines={4}
              scrollToLine={4}
              tabs={[
                {id: 'a', filename: 'solve.py', languageLabel: 'Python', modified: true},
                {id: 'b', filename: 'schema.sql', languageLabel: 'SQL'},
              ]}
              activeTabId="a"
              footer={<span>O(n)</span>}
            >
              <LineHighlighter
                lines={lines}
                showIndentGuides
                indentSize={4}
                steps={[
                  {range: [1, 2], startFrame: 0},
                  {range: [3, 4], startFrame: 20, extraRanges: [[1, 1]], color: '#fbbf24'},
                  {range: [5, 5], startFrame: 60, color: '#34d399'},
                ]}
                inlineHighlights={[{line: 4, match: 'x * x', color: '#fbbf24'}]}
              />
              <CodeAnnotation
                targetRange={[3, 4]}
                side="bottom"
                maxWidth={420}
                text="Vòng lặp cộng dồn bình phương"
                latex="\\sum x^2"
                delayFrames={6}
              />
              <CodeAnnotation
                targetLine={2}
                side="left"
                text="Khởi tạo"
                delayFrames={4}
              />
            </CodeWindow>

            <CodeWindow filename="refactor.py" width={1280}>
              <CodeDiff
                layout="split"
                rows={[
                  {type: 'unchanged', text: 'def area(x):'},
                  {type: 'removed', text: '    return x * x'},
                  {type: 'added', text: '    return (x * x * x) / 3'},
                ]}
              />
            </CodeWindow>
          </VideoThemeProvider>
        </StaticFrameProvider>
      );

      expect(html).toContain('solve.py');
      expect(html).toContain('schema.sql');
      expect(html).toContain('Vòng lặp cộng dồn bình phương');
      expect(html).toContain('Khởi tạo');
      expect(html).toContain('grid-template-columns:minmax(0, 1fr) minmax(0, 1fr)');
    }
  });
});

describe('P1 Code Walkthrough Execution & Algorithm Visualization Contracts', () => {
  it('renders TerminalConsole, PseudocodeBlock, and ExecutionWatchPanel deterministically at frames 0, 35, and 120', () => {
    for (const frame of [0, 35, 120]) {
      const html = renderToStaticMarkup(
        <StaticFrameProvider frame={frame} fps={30}>
          <VideoThemeProvider theme={DARK_THEME}>
            <TerminalConsole
              title="Terminal — python3 solve.py"
              shellLabel="Python 3.12"
              maxVisibleLines={4}
              lines={[
                {kind: 'command', prompt: '$ ', text: 'python3 solve.py', startFrame: 0},
                {kind: 'stdin', prompt: 'n = ', text: '29', startFrame: 15},
                {kind: 'stdout', text: 'Checking...', startFrame: 25},
                {kind: 'success', text: 'Prime', startFrame: 40},
                {kind: 'stderr', text: 'Warning: demo error', startFrame: 60},
              ]}
              footer={<span>Exit 0</span>}
            />

            <PseudocodeBlock
              algorithmNumber="Thuật toán 1"
              title="Binary Search"
              inputLatex="A[0..n-1], x"
              outputLatex="k"
              lines={[
                'while $l \\le r$ do',
                {text: 'Set $mid \\leftarrow \\lfloor (l+r)/2 \\rfloor$', indent: 1, commentLatex: 'O(\\log n)'},
                {text: 'if $A[mid] = x$ then return $mid$', indent: 1},
              ]}
              steps={[
                {range: [1, 1], startFrame: 0},
                {range: [2, 3], startFrame: 30, color: '#fbbf24'},
              ]}
            />

            <ExecutionWatchPanel
              title="Trace"
              snapshots={[
                {
                  startFrame: 0,
                  line: 2,
                  label: 'Init',
                  variables: [
                    {name: 'l', latexName: 'l', value: 0, type: 'int'},
                    {name: 'r', latexName: 'r', value: 5, type: 'int'},
                  ],
                  arrayState: {
                    name: 'a',
                    values: [2, 5, 9, 13, 18, 24],
                    pointers: [
                      {name: 'l', index: 0},
                      {name: 'r', index: 5},
                    ],
                  },
                  callStack: [{fn: 'binary_search', args: 'a, 13', state: 'active'}],
                },
                {
                  startFrame: 30,
                  line: 4,
                  label: 'Found',
                  variables: [
                    {name: 'l', latexName: 'l', value: 3, type: 'int'},
                    {name: 'r', latexName: 'r', value: 5, type: 'int'},
                  ],
                  arrayState: {
                    name: 'a',
                    values: [2, 5, 9, 13, 18, 24],
                    sortedIndices: [3],
                    pointers: [
                      {name: 'mid', index: 3, color: '#34d399'},
                      {name: 'l', index: 3},
                      {name: 'r', index: 5},
                    ],
                  },
                  callStack: [
                    {fn: 'binary_search', args: 'a, 13', state: 'returning', returnValue: 3},
                  ],
                },
              ]}
            />
          </VideoThemeProvider>
        </StaticFrameProvider>
      );

      expect(html).toContain('Terminal console output');
      expect(html).toContain('Binary Search');
      expect(html).toContain('katex');
      expect(html).toContain('Execution memory and call stack watch panel');
      expect(html).toContain('binary_search(a, 13)');
    }
  });

  it('renders TerminalConsole, PseudocodeBlock, and ExecutionWatchPanel cleanly in LIGHT_THEME outside Player', () => {
    const html = renderToStaticMarkup(
      <VideoThemeProvider theme={LIGHT_THEME}>
        <TerminalConsole
          lines={[{kind: 'command', text: 'echo ok'}, {kind: 'success', text: 'ok'}]}
        />
        <PseudocodeBlock lines={['return $x^2$']} />
        <ExecutionWatchPanel
          variables={[{name: 'x', value: 4}]}
          arrayState={{values: [1, 4, 9], highlightedIndices: [1]}}
          callStack={[{fn: 'sq', args: '2', state: 'returning', returnValue: 4}]}
        />
      </VideoThemeProvider>
    );

    expect(html).toContain('echo ok');
    expect(html).toContain('katex');
    expect(html).toContain('sq(2)');
  });
});

describe('P2 Code Walkthrough IDE & Notebook Ecosystem Contracts', () => {
  it('renders FileTreeExplorer with dynamic folder expansion, activeSteps, and status badges across frames', () => {
    const nodes = [
      {name: 'index.html', kind: 'file' as const, status: 'modified' as const},
      {
        name: 'scripts',
        kind: 'folder' as const,
        expandAtFrame: 20,
        children: [{name: 'app.js', kind: 'file' as const, status: 'added' as const}],
      },
    ];

    const earlyHtml = renderToStaticMarkup(
      <StaticFrameProvider frame={5} fps={30}>
        <VideoThemeProvider theme={DARK_THEME}>
          <FileTreeExplorer
            nodes={nodes}
            activeSteps={[
              {path: 'index.html', startFrame: 0},
              {path: 'scripts/app.js', startFrame: 25},
            ]}
          />
        </VideoThemeProvider>
      </StaticFrameProvider>
    );
    expect(earlyHtml).toContain('index.html');
    expect(earlyHtml).not.toContain('app.js');

    const lateHtml = renderToStaticMarkup(
      <StaticFrameProvider frame={120} fps={30}>
        <VideoThemeProvider theme={LIGHT_THEME}>
          <FileTreeExplorer
            nodes={nodes}
            activeSteps={[
              {path: 'index.html', startFrame: 0},
              {path: 'scripts/app.js', startFrame: 25},
            ]}
          />
        </VideoThemeProvider>
      </StaticFrameProvider>
    );
    expect(lateHtml).toContain('app.js');
    expect(lateHtml).toContain('Project file tree explorer');
  });

  it('renders NotebookCodeCell cleanly with stdout, LaTeX, and table output across frames and outside Player', () => {
    for (const frame of [0, 35, 120]) {
      const html = renderToStaticMarkup(
        <StaticFrameProvider frame={frame} fps={30}>
          <VideoThemeProvider theme={DARK_THEME}>
            <NotebookCodeCell
              executionCount={2}
              title="Harmonic Oscillator"
              language="python"
              code={['import math', 'omega = math.sqrt(9.81)', 'print(omega)']}
              outputText="3.1321"
              outputLatex="\\omega = \\sqrt{\\frac{g}{L}}"
              outputTable={{
                columns: ['t', 'x'],
                rows: [
                  [0, 1],
                  [0.5, 0],
                ],
              }}
            />
          </VideoThemeProvider>
        </StaticFrameProvider>
      );

      expect(html).toContain('In [2]:');
      expect(html).toContain('Out [2]:');
      expect(html).toContain('katex');
      expect(html).toContain('<table');
    }

    const staticHtml = renderToStaticMarkup(
      <VideoThemeProvider theme={LIGHT_THEME}>
        <NotebookCodeCell code="print(42)" outputText="42" />
      </VideoThemeProvider>
    );
    expect(staticHtml).toContain('42');
  });
});

describe('P3 Code Walkthrough Orchestration & DevRel API Contracts', () => {
  it('renders CodeStepPlayer synchronizing CodeWindow, LineHighlighter, CodeAnnotation, ExecutionWatchPanel, and TerminalConsole across frames', () => {
    for (const frame of [0, 35, 120]) {
      const html = renderToStaticMarkup(
        <StaticFrameProvider frame={frame} fps={30}>
          <VideoThemeProvider theme={DARK_THEME}>
            <CodeStepPlayer
              filename="gcd.py"
              language="python"
              maxVisibleLines={4}
              lines={[
                'def gcd(a, b):',
                '    if b == 0:',
                '        return a',
                '    return gcd(b, a % b)',
                'print(gcd(48, 18))',
              ]}
              walkthroughSteps={[
                {
                  startFrame: 0,
                  title: 'Call gcd',
                  focusRange: [5, 5],
                  annotation: {targetLine: 5, text: 'Entry point', latex: '\\gcd(48,18)'},
                  variables: [{name: 'a', value: 48}],
                  callStack: [{fn: 'gcd', args: '48, 18', state: 'active'}],
                },
                {
                  startFrame: 30,
                  title: 'Base case',
                  focusRange: [2, 3],
                  color: '#34d399',
                  variables: [{name: 'a', value: 6}],
                  callStack: [{fn: 'gcd', args: '6, 0', state: 'returning', returnValue: 6}],
                },
              ]}
              terminalLines={[
                {kind: 'command', text: 'python3 gcd.py', startFrame: 0},
                {kind: 'success', text: '6', startFrame: 50},
              ]}
            />
          </VideoThemeProvider>
        </StaticFrameProvider>
      );

      expect(html).toContain('Synchronized code walkthrough player');
      expect(html).toContain('Step ');
      expect(html).toContain('Execution memory and call stack watch panel');
      expect(html).toContain('Terminal console output');
    }
  });

  it('renders HttpApiPlayground cleanly across split/stacked layouts, pending/resolved states, and LIGHT_THEME', () => {
    const pendingHtml = renderToStaticMarkup(
      <StaticFrameProvider frame={5} fps={30}>
        <VideoThemeProvider theme={DARK_THEME}>
          <HttpApiPlayground
            method="POST"
            url="https://api.example.com/v1/scores"
            responseDelayFrames={20}
            statusCode={201}
            statusText="Created"
            requestBody={{id: 1}}
            responseBody={{ok: true, id: 1}}
            highlightResponseLines={[2]}
          />
        </VideoThemeProvider>
      </StaticFrameProvider>
    );
    expect(pendingHtml).toContain('Pending...');
    expect(pendingHtml).toContain('POST');

    const resolvedHtml = renderToStaticMarkup(
      <VideoThemeProvider theme={LIGHT_THEME}>
        <HttpApiPlayground
          layout="stacked"
          method="GET"
          url="https://api.example.com/v1/health"
          statusCode={200}
          statusText="OK"
          latencyMs={19}
          responseBody={{status: 'healthy'}}
        />
      </VideoThemeProvider>
    );
    expect(resolvedHtml).toContain('200 OK');
    expect(resolvedHtml).toContain('19 ms');
    expect(resolvedHtml).toContain('healthy');
  });

  it('matches Remotion useCurrentFrame() across multi-sequence timelines where from exceeds sequence duration', () => {
    const FrameProbe: React.FC<{label: string}> = ({label}) => {
      const remotionFrame = useCurrentFrame();
      const safeFrame = useSafeFrame();
      return <div data-probe={`${label}:${remotionFrame}:${safeFrame}`} />;
    };

    const MultiSequenceComp: React.FC = () => (
      <>
        <Sequence from={0} durationInFrames={120}>
          <FrameProbe label="s1" />
        </Sequence>
        <Sequence from={120} durationInFrames={180}>
          <FrameProbe label="s2" />
        </Sequence>
        <Sequence from={300} durationInFrames={210}>
          <FrameProbe label="s3" />
        </Sequence>
        <Sequence from={510} durationInFrames={180}>
          <FrameProbe label="s4" />
        </Sequence>
      </>
    );

    const checkpoints = [
      {frame: 40, expected: 's1:40:40'},
      {frame: 210, expected: 's2:90:90'},
      {frame: 380, expected: 's3:80:80'},
      {frame: 600, expected: 's4:90:90'},
    ];

    for (const cp of checkpoints) {
      const html = renderToStaticMarkup(
        <Thumbnail
          component={MultiSequenceComp}
          durationInFrames={1260}
          compositionWidth={1920}
          compositionHeight={1080}
          fps={30}
          frameToDisplay={cp.frame}
        />
      );
      expect(html).toContain(`data-probe="${cp.expected}"`);
    }
  });

  it('renders all 7 slides of ProbabilityStatisticsPresentation visibly across the timeline', () => {
    const slideFrames = [
      {frame: 40, marker: 'Xác suất &amp; Thống kê'},
      {frame: 180, marker: 'Slide 2/7'},
      {frame: 380, marker: 'Slide 3/7'},
      {frame: 580, marker: 'Slide 4/7'},
      {frame: 760, marker: 'Slide 5/7'},
      {frame: 950, marker: 'Slide 6/7'},
      {frame: 1140, marker: 'Slide 7/7'},
    ];

    for (const {frame, marker} of slideFrames) {
      const html = renderToStaticMarkup(
        <VideoThemeProvider theme={DARK_THEME}>
          <Thumbnail
            component={ProbabilityStatisticsPresentation}
            durationInFrames={PROBABILITY_STATS_DURATION_FRAMES}
            compositionWidth={1920}
            compositionHeight={1080}
            fps={30}
            frameToDisplay={frame}
          />
        </VideoThemeProvider>
      );
      expect(html).toContain(marker);
      if (frame >= 120) {
        expect(html).toContain('position:absolute;inset:0;opacity:1');
      }
    }
  });
});

describe('Core P0 Motion, Timeline & Attention Effects Contracts', () => {
  it('provides full VideoTheme.effects tokens and merges partial overrides safely', () => {
    expect(DARK_THEME.effects.glowStrength).toBe(1);
    expect(LIGHT_THEME.effects.glowStrength).toBeLessThan(DARK_THEME.effects.glowStrength);
    expect(DARK_THEME.effects.auroraPalette).toHaveLength(3);
    expect(LIGHT_THEME.effects.auroraPalette).toHaveLength(3);

    const Probe: React.FC = () => {
      const {progress} = useMotionProgress({delayFrames: 0, durationFrames: 20, easing: 'easeOutExpo'});
      return (
        <HighlighterSweep variant="marker">
          <span data-progress={progress.toFixed(3)}>Override</span>
        </HighlighterSweep>
      );
    };

    const html = renderToStaticMarkup(
      <VideoThemeProvider
        theme={{
          ...LIGHT_THEME,
          effects: {highlightMarker: 'rgba(16, 185, 129, 0.35)'},
        }}
      >
        <StaticFrameProvider frame={10} fps={30}>
          <Probe />
        </StaticFrameProvider>
      </VideoThemeProvider>
    );

    expect(html).toContain('rgba(16, 185, 129, 0.35)');
  });

  it('respects explicit StaticFrameProvider scrubbing vs implicit static settled fallback in useMotionProgress', () => {
    const MotionProbe: React.FC = () => {
      const {progress, isSettled} = useMotionProgress({
        delayFrames: 140,
        durationFrames: 30,
        easing: 'easeOutCubic',
        staticBehavior: 'final',
      });
      return <div data-progress={progress.toFixed(2)} data-settled={String(isSettled)} />;
    };

    const implicitStaticHtml = renderToStaticMarkup(
      <VideoThemeProvider theme={DARK_THEME}>
        <MotionProbe />
      </VideoThemeProvider>
    );
    expect(implicitStaticHtml).toContain('data-progress="1.00"');
    expect(implicitStaticHtml).toContain('data-settled="true"');

    const pinnedEarlyHtml = renderToStaticMarkup(
      <VideoThemeProvider theme={DARK_THEME}>
        <StaticFrameProvider frame={140} fps={30}>
          <MotionProbe />
        </StaticFrameProvider>
      </VideoThemeProvider>
    );
    expect(pinnedEarlyHtml).toContain('data-progress="0.00"');
    expect(pinnedEarlyHtml).toContain('data-settled="false"');
  });

  it('renders ScalePop and StaggerGroup deterministically across orders and layouts', () => {
    const Tree = () => (
      <VideoThemeProvider theme={DARK_THEME}>
        <ScalePop fromScale={0.75} delayFrames={4} durationFrames={20} easing="spring">
          <div>Pop Card</div>
        </ScalePop>
        <StaggerGroup layout="grid" columns={2} order="center-out" effect="scale-pop" staggerFrames={6}>
          <div>A</div>
          <div>B</div>
          <div>C</div>
          <div>D</div>
        </StaggerGroup>
      </VideoThemeProvider>
    );

    const pass1 = renderToStaticMarkup(
      <StaticFrameProvider frame={18} fps={30}>
        <Tree />
      </StaticFrameProvider>
    );
    const pass2 = renderToStaticMarkup(
      <StaticFrameProvider frame={18} fps={30}>
        <Tree />
      </StaticFrameProvider>
    );

    expect(pass1).toBe(pass2);
    expect(pass1).toContain('Pop Card');
    expect(pass1).toContain('scale(');
    expect(pass1).toContain('grid-template-columns:repeat(2, minmax(0, 1fr))');
  });

  it('interpolates SpotlightMask across targets and avoids SVG mask/filter ID collisions', () => {
    const DualSpotlights = () => (
      <VideoThemeProvider theme={DARK_THEME}>
        <SpotlightMask
          unit="percent"
          featherPx={10}
          transitionFrames={20}
          targets={[
            {atFrame: 0, x: 25, y: 50, width: 20, height: 30, shape: 'rect'},
            {atFrame: 40, x: 75, y: 50, width: 24, height: 32, shape: 'circle'},
          ]}
        />
        <SpotlightMask
          unit="px"
          quality="fast"
          targets={[{atFrame: 0, x: 960, y: 540, width: 400, height: 240, shape: 'pill'}]}
        />
      </VideoThemeProvider>
    );

    const html = renderToStaticMarkup(
      <StaticFrameProvider frame={30} fps={30}>
        <DualSpotlights />
      </StaticFrameProvider>
    );

    const maskIds = [...html.matchAll(/id="(spotlight-mask-[^"]+)"/g)].map((m) => m[1]);
    expect(maskIds.length).toBe(2);
    expect(maskIds[0]).not.toBe(maskIds[1]);
    expect(html).toContain('spotlight-blur-');
  });

  it('renders all HighlighterSweep variants cleanly with KaTeX under Dark and Light themes', () => {
    const variants = ['marker', 'underline', 'double-underline', 'circle', 'bracket'] as const;
    for (const theme of [DARK_THEME, LIGHT_THEME]) {
      const html = renderToStaticMarkup(
        <StaticFrameProvider frame={28} fps={30}>
          <VideoThemeProvider theme={theme}>
            <div>
              {variants.map((variant) => (
                <HighlighterSweep key={variant} variant={variant} seed={`seed-${variant}`}>
                  <Latex latex="P(A \mid B)" fontSize={28} />
                </HighlighterSweep>
              ))}
            </div>
          </VideoThemeProvider>
        </StaticFrameProvider>
      );
      expect(html).toContain('katex');
      expect(html).toContain('stroke-dashoffset');
    }
  });

  it('renders PulseWave and SvgPulseWave in loop and impulse modes deterministically', () => {
    const html = renderToStaticMarkup(
      <StaticFrameProvider frame={20} fps={30}>
        <VideoThemeProvider theme={DARK_THEME}>
          <PulseWave rings={3} maxRadius={80} mode="loop">
            <span>Beacon</span>
          </PulseWave>
          <svg width={200} height={200} viewBox="0 0 200 200">
            <SvgPulseWave cx={100} cy={100} rings={2} mode="impulse" durationFrames={40} />
          </svg>
        </VideoThemeProvider>
      </StaticFrameProvider>
    );

    expect(html).toContain('Beacon');
    expect(html).toContain('<circle');
  });

  it('enforces pure deterministic inline-style/SVG hygiene across all src/libs/core files', () => {
    const collectFiles = (dir: string): string[] => {
      const entries = fs.readdirSync(dir, {withFileTypes: true});
      const files: string[] = [];
      for (const entry of entries) {
        if (entry.name === 'dist' || entry.name === 'node_modules') {
          continue;
        }
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) {
          files.push(...collectFiles(full));
        } else if ((entry.name.endsWith('.ts') || entry.name.endsWith('.tsx')) && !entry.name.endsWith('.d.ts')) {
          files.push(full);
        }
      }
      return files;
    };

    const coreFiles = collectFiles(path.join(LIBS_ROOT, 'core'));
    expect(coreFiles.length).toBeGreaterThanOrEqual(15);

    for (const filePath of coreFiles) {
      const content = fs.readFileSync(filePath, 'utf8');
      expect(content).not.toMatch(/Math\.random\s*\(/);
      expect(content).not.toMatch(/Date\.now\s*\(/);
      expect(content).not.toMatch(/\bclassName=/);
      for (const domain of DOMAIN_LIBS) {
        expect(content).not.toMatch(new RegExp(`from\\s+['"]@lib/${domain}['"]`));
      }
    }
  });
});

describe('Core P2 Generative Backdrops, Depth & Temporal Echo Contracts', () => {
  it('renders AuroraMeshBackdrop deterministically across Dark and Light themes without blur filters', () => {
    for (const theme of [DARK_THEME, LIGHT_THEME]) {
      const renderOnce = () =>
        renderToStaticMarkup(
          <StaticFrameProvider frame={64} fps={30}>
            <VideoThemeProvider theme={theme}>
              <AuroraMeshBackdrop periodFrames={180} intensity={0.9} quality="high" />
            </VideoThemeProvider>
          </StaticFrameProvider>
        );
      const html1 = renderOnce();
      const html2 = renderOnce();
      expect(html1).toBe(html2);
      expect(html1).toContain('radial-gradient');
      expect(html1).not.toContain('filter:blur');
    }
  });

  it('renders DotGridBackdrop across pattern/ripple/radar modes with collision-safe pattern IDs', () => {
    const html = renderToStaticMarkup(
      <StaticFrameProvider frame={32} fps={30}>
        <VideoThemeProvider theme={DARK_THEME}>
          <DotGridBackdrop variant="pattern" shape="dot" />
          <DotGridBackdrop variant="pattern" shape="cross" />
          <DotGridBackdrop variant="ripple" shape="dot" spacing={180} />
          <DotGridBackdrop variant="radar" shape="cross" spacing={180} />
        </VideoThemeProvider>
      </StaticFrameProvider>
    );

    const patternIds = [...html.matchAll(/id="(dot-grid-pattern-[^"]+)"/g)].map((m) => m[1]);
    expect(patternIds.length).toBe(2);
    expect(patternIds[0]).not.toBe(patternIds[1]);
    expect(html).toContain('<circle');
    expect(html).toContain('<path');
  });

  it('renders ParticleField presets seek-safely and enforces quality particle caps', () => {
    const presets = ['dust', 'sparks', 'confetti', 'electrons'] as const;
    for (const preset of presets) {
      const renderAt75 = () =>
        renderToStaticMarkup(
          <StaticFrameProvider frame={75} fps={30}>
            <VideoThemeProvider theme={DARK_THEME}>
              <ParticleField preset={preset} count={120} quality="fast" seed={`p-${preset}`} />
            </VideoThemeProvider>
          </StaticFrameProvider>
        );

      const pass1 = renderAt75();
      const pass2 = renderAt75();
      expect(pass1).toBe(pass2);

      const countTag = preset === 'confetti' ? /<rect/g : /<circle/g;
      const renderedCount = (pass1.match(countTag) ?? []).length;
      expect(renderedCount).toBeLessThanOrEqual(16);
    }
  });

  it('renders FilmGrainOverlay with unique SVG filter IDs and disables cleanly in fast mode', () => {
    const fastHtml = renderToStaticMarkup(
      <VideoThemeProvider theme={DARK_THEME}>
        <FilmGrainOverlay quality="fast" />
      </VideoThemeProvider>
    );
    expect(fastHtml).toBe('');

    const highHtml = renderToStaticMarkup(
      <StaticFrameProvider frame={40} fps={30}>
        <VideoThemeProvider theme={LIGHT_THEME}>
          <FilmGrainOverlay animated holdFrames={4} quality="high" />
          <FilmGrainOverlay animated={false} quality="balanced" />
        </VideoThemeProvider>
      </StaticFrameProvider>
    );

    const filterIds = [...highHtml.matchAll(/id="(film-grain-[^"]+)"/g)].map((m) => m[1]);
    expect(filterIds.length).toBe(2);
    expect(filterIds[0]).not.toBe(filterIds[1]);
    expect(highHtml).toContain('feTurbulence');
  });

  it('renders TiltCard3D in float and entrance modes with glass surface and specular sheen', () => {
    const html = renderToStaticMarkup(
      <StaticFrameProvider frame={20} fps={30}>
        <VideoThemeProvider theme={DARK_THEME}>
          <TiltCard3D mode="entrance" glass showSheen>
            <span>Card Entrance</span>
          </TiltCard3D>
          <TiltCard3D mode="float" maxRotateX={6} maxRotateY={8}>
            <span>Card Float</span>
          </TiltCard3D>
        </VideoThemeProvider>
      </StaticFrameProvider>
    );

    expect(html).toContain('Card Entrance');
    expect(html).toContain('Card Float');
    expect(html).toContain('perspective:1200px');
    expect(html).toContain('rotateX(');
  });

  it('evaluates MotionBlurTrail ghost layers at historical StaticFrameProvider frames', () => {
    const FrameProbe: React.FC = () => {
      const f = useSafeFrame();
      return <span data-probe-frame={f}>{f}</span>;
    };

    const html = renderToStaticMarkup(
      <StaticFrameProvider frame={20} fps={30}>
        <VideoThemeProvider theme={DARK_THEME}>
          <MotionBlurTrail ghostCount={3} stepFrames={3}>
            <FrameProbe />
          </MotionBlurTrail>
        </VideoThemeProvider>
      </StaticFrameProvider>
    );

    const probedFrames = [...html.matchAll(/data-probe-frame="(\d+)"/g)].map((m) => Number(m[1]));
    expect(probedFrames).toEqual([11, 14, 17, 20]);

    const restStaticHtml = renderToStaticMarkup(
      <VideoThemeProvider theme={DARK_THEME}>
        <MotionBlurTrail ghostCount={4} staticBehavior="rest">
          <FrameProbe />
        </MotionBlurTrail>
      </VideoThemeProvider>
    );
    const restProbes = [...restStaticHtml.matchAll(/data-probe-frame="(\d+)"/g)];
    expect(restProbes).toHaveLength(1);
  });

  it('exposes Wave 1 core colorUtils, useSvgId, seriesPalette tokens, and PulseWave BaseEffectProps', () => {
    expect(parseHexRgb('#38bdf8')).toEqual([56, 189, 248]);
    expect(parseHexRgb('#abc')).toEqual([170, 187, 204]);
    expect(parseHexRgb('invalid')).toBeNull();
    expect(toRgba('#38bdf8', 0.5)).toBe('rgba(56, 189, 248, 0.5)');
    expect(toRgba('rgb(10, 20, 30)', 0.25)).toBe('rgba(10, 20, 30, 0.25)');
    expect(lerpRgbColor('#000000', '#ffffff', 0.5)).toBe('rgb(128, 128, 128)');
    expect(isBrightColor('#f8fafc')).toBe(true);
    expect(isBrightColor('#0f172a')).toBe(false);
    expect(DARK_THEME.colors.seriesPalette.length).toBeGreaterThanOrEqual(5);
    expect(LIGHT_THEME.colors.seriesPalette.length).toBeGreaterThanOrEqual(5);

    const SvgIdProbe: React.FC = () => {
      const id = useSvgId('test-grad');
      return <span data-svg-id={id}>{id}</span>;
    };

    const html = renderToStaticMarkup(
      <StaticFrameProvider frame={24} fps={30}>
        <VideoThemeProvider theme={LIGHT_THEME}>
          <SvgIdProbe />
          <PulseWave rings={5} quality="fast" seed="beacon-1" style={{marginTop: 4}}>
            <span>Fast Beacon</span>
          </PulseWave>
        </VideoThemeProvider>
      </StaticFrameProvider>
    );

    const idMatch = html.match(/data-svg-id="([^"]+)"/);
    expect(idMatch?.[1]).toMatch(/^test-grad-[a-zA-Z0-9_-]+$/);
    expect(idMatch?.[1]).not.toContain(':');
    // quality='fast' caps rings at 2
    expect((html.match(/<circle/g) ?? []).length).toBeLessThanOrEqual(3);
  });

  it('supports canonical durationFrames and staggerFrames aliases with backward compatibility (Wave 2)', () => {
    const durationHtmlCanonical = renderToStaticMarkup(
      <StaticFrameProvider frame={10} fps={30}>
        <VideoThemeProvider theme={DARK_THEME}>
          <EnergyProfile reactantEnergy={30} activationPeak={90} productEnergy={15} durationFrames={80} />
          <LineChart
            durationFrames={80}
            series={[{id: 's1', label: 'S1', color: '#38bdf8', points: [{x: 0, y: 1}, {x: 2, y: 5}]}]}
          />
          <ComboChart
            durationFrames={80}
            categories={['A', 'B']}
            barSeries={[{id: 'b', label: 'B', values: [10, 20]}]}
            lineSeries={[{id: 'l', label: 'L', values: [1, 2]}]}
          />
          <HistogramChart
            durationFrames={80}
            showPolygon
            bins={[{from: 0, to: 5, count: 4}, {from: 5, to: 10, count: 8}]}
          />
          <ScatterRegressionChart
            durationFrames={80}
            staggerFrames={6}
            regression="linear"
            points={[{x: 1, y: 2}, {x: 2, y: 4}, {x: 3, y: 6}]}
          />
        </VideoThemeProvider>
      </StaticFrameProvider>
    );

    const staggerHtmlCanonical = renderToStaticMarkup(
      <StaticFrameProvider frame={25} fps={30}>
        <VideoThemeProvider theme={LIGHT_THEME}>
          <SignTable
            staggerFrames={12}
            xValues={['-\\infty', '1', '+\\infty']}
            rows={[
              {label: 'x - 1', marks: ['0'], signs: ['-', '+']},
              {label: 'x + 1', marks: ['0'], signs: ['+', '+']},
            ]}
          />
          <ComparisonMatrix
            staggerFrames={10}
            headers={['Old', 'New']}
            items={[{feature: 'Typed', values: [false, true]}]}
          />
          <DataTable
            staggerFrames={8}
            columns={[{key: 'k', label: 'K'}]}
            rows={[{k: 'row-1'}, {k: 'row-2'}]}
          />
          <TraceTruthTable
            staggerFrames={10}
            mode="trace"
            columns={[{key: 'i', label: 'i'}]}
            rows={[{stepLabel: '1', values: {i: 0}}, {stepLabel: '2', values: {i: 1}}]}
          />
          <ModularCircle modulus={7} staggerFrames={8} />
          <StepDerivation
            staggerFrames={10}
            steps={[
              {id: '1', left: 'a', relation: '=', right: 'b'},
              {id: '2', left: 'b', relation: '=', right: 'c'},
            ]}
          />
          <ProbabilityTree
            staggerFrames={10}
            branches={[{id: 'A', label: 'A', children: [{id: 'B', label: 'B'}]}]}
          />
          <TerminalConsole
            staggerFrames={10}
            lines={[{kind: 'command', text: 'npm test'}, {kind: 'stdout', text: 'passed'}]}
          />
        </VideoThemeProvider>
      </StaticFrameProvider>
    );

    expect(durationHtmlCanonical).toContain('<svg');
    expect(staggerHtmlCanonical).toContain('row-2');
    expect(staggerHtmlCanonical).toContain('npm test');
  });

  it('propagates root style prop across domain libraries and marks helper SVGs responsive (Wave 2)', () => {
    const customStyle: React.CSSProperties = {
      borderRadius: 14,
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.25)',
    };

    const html = renderToStaticMarkup(
      <StaticFrameProvider frame={45} fps={30}>
        <VideoThemeProvider theme={DARK_THEME}>
          <BarChart data={[{label: 'A', value: 10}]} style={customStyle} />
          <PieDonutChart slices={[{label: 'A', value: 10, color: '#38bdf8'}]} style={customStyle} />
          <CoordinatePlane xDomain={[-2, 2]} yDomain={[-2, 2]} style={customStyle} />
          <VennDiagram sets={[{id: 'A', label: 'A'}, {id: 'B', label: 'B'}]} style={customStyle} />
          <PhysicsStage style={customStyle} />
          <KeplerOrbit style={customStyle} />
          <BeakerVessel style={customStyle} />
          <BohrAtom symbol="C" shells={[2, 4]} style={customStyle} />
          <TermGrouping groups={[{id: 'g1', latex: 'a + b', annotation: 'Sum'}]} />
          <ReactionEquation reactants={[{latex: 'H_2'}]} products={[{latex: 'H_2O'}]} arrowType="reversible" />
          <ComparisonMatrix headers={['A', 'B']} items={[{feature: 'Ok', values: [true, false]}]} />
          <CodeWindow filename="sample.ts" languageLabel="TS">
            <CodeReveal lines={['const x = 1;', 'const y = 2;']} />
            <CodeAnnotation targetLine={1} text="var x" />
          </CodeWindow>
        </VideoThemeProvider>
      </StaticFrameProvider>
    );

    const borderRadiusMatches = html.match(/border-radius:14px/g) ?? [];
    expect(borderRadiusMatches.length).toBeGreaterThanOrEqual(8);
    expect(html).toContain('aria-hidden="true"');
    expect(html).toContain('max-width:100%');
  });

  it('ensures zero raw useId calls remain in src/libs and all SVG defs IDs are colon-free (Wave 2)', () => {
    const walkTsx = (dir: string): string[] => {
      const entries = fs.readdirSync(dir, {withFileTypes: true});
      const files: string[] = [];
      for (const entry of entries) {
        if (entry.name === 'dist' || entry.name === 'node_modules' || entry.name === '__tests__') {
          continue;
        }
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) {
          files.push(...walkTsx(full));
        } else if (entry.name.endsWith('.tsx') || entry.name.endsWith('.ts')) {
          files.push(full);
        }
      }
      return files;
    };

    const libFiles = walkTsx(LIBS_ROOT);
    for (const filePath of libFiles) {
      if (filePath.endsWith(`${path.sep}useSvgId.ts`)) continue;
      const content = fs.readFileSync(filePath, 'utf8');
      expect(content).not.toMatch(/\buseId\s*\(/);
    }

    const svgDefsHtml = renderToStaticMarkup(
      <StaticFrameProvider frame={30} fps={30}>
        <VideoThemeProvider theme={DARK_THEME}>
          <CoordinatePlane xDomain={[-2, 2]} yDomain={[-2, 2]} />
          <VennDiagram sets={[{id: 'A', label: 'A'}, {id: 'B', label: 'B'}]} highlightRegion="A_AND_B" />
          <NumberLine domain={[0, 4]} ticks={[{value: 1, latex: '1'}]} intervals={[{from: 1, to: 3, leftBracket: '(', mode: 'keep'}]} />
          <PhysicsStage />
          <KeplerOrbit />
          <PulleySystem variant="atwood" />
          <BeakerVessel />
          <TitrationBench />
          <SpectrumAnalyzer mode="ir" peaks={[{position: 1710, intensity: 80}]} />
          <CrystalLattice3D latticeType="fcc" />
          <KpiStatCard label="Revenue" value={120} sparkline={[10, 20, 30]} />
          <SpotlightMask targets={[{atFrame: 0, x: 500, y: 300, width: 200, height: 100}]} />
          <DotGridBackdrop variant="pattern" />
          <FilmGrainOverlay quality="balanced" />
        </VideoThemeProvider>
      </StaticFrameProvider>
    );

    const defsIds = [...svgDefsHtml.matchAll(/<(?:clipPath|mask|filter|pattern|linearGradient|radialGradient|marker)[^>]*\bid="([^"]+)"/g)].map((m) => m[1]);
    expect(defsIds.length).toBeGreaterThanOrEqual(10);
    for (const id of defsIds) {
      expect(id).not.toContain(':');
      expect(id).toMatch(/^[a-zA-Z0-9_-]+$/);
    }
    expect(svgDefsHtml).not.toMatch(/url\(#[^)]*:[^)]*\)/);
  });
});

describe('Wave 3 Consistency Lock & Automated Source Hygiene Contracts', () => {
  const walkLibFiles = (dir: string, exts: string[]): string[] => {
    const entries = fs.readdirSync(dir, {withFileTypes: true});
    const out: string[] = [];
    for (const entry of entries) {
      if (entry.name === 'dist' || entry.name === 'node_modules' || entry.name === '__tests__') {
        continue;
      }
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        out.push(...walkLibFiles(full, exts));
      } else if (exts.some((ext) => entry.name.endsWith(ext)) && !entry.name.endsWith('.d.ts')) {
        out.push(full);
      }
    }
    return out;
  };

  it('requires every component file in src/libs/* (except *Context.tsx) to export <FileName>Props and React.FC<<FileName>Props>', () => {
    const componentFiles = walkLibFiles(LIBS_ROOT, ['.tsx']).filter(
      (f) => !f.endsWith('Context.tsx')
    );
    expect(componentFiles.length).toBeGreaterThanOrEqual(120);

    for (const filePath of componentFiles) {
      const name = path.basename(filePath, '.tsx');
      const content = fs.readFileSync(filePath, 'utf8');
      expect(content, `${filePath} must export ${name}Props`).toMatch(
        new RegExp(`export\\s+(interface|type)\\s+${name}Props\\b`)
      );
      expect(content, `${filePath} must export const ${name}: React.FC`).toMatch(
        new RegExp(`export\\s+const\\s+${name}\\s*:\\s*React\\.FC\\b`)
      );
    }
  });

  it('forbids wildcard barrel re-exports (export *) across all src/libs/**/index.ts files', () => {
    const indexFiles = walkLibFiles(LIBS_ROOT, ['index.ts']).filter(
      (f) => path.basename(f) === 'index.ts'
    );
    expect(indexFiles.length).toBeGreaterThanOrEqual(7);

    for (const filePath of indexFiles) {
      const content = fs.readFileSync(filePath, 'utf8');
      expect(content, `${filePath} must not use export *`).not.toMatch(/\bexport\s+\*/);
    }
  });

  it('requires all SVG <defs> elements across src/libs/* to use sanitized useSvgId() IDs with zero static IDs', () => {
    const tsxFiles = walkLibFiles(LIBS_ROOT, ['.tsx']);
    const svgDefTagPattern =
      /<(mask|clipPath|filter|pattern|linearGradient|radialGradient|marker)\b([^>]*)>/g;

    for (const filePath of tsxFiles) {
      const content = fs.readFileSync(filePath, 'utf8');
      const defMatches = [...content.matchAll(svgDefTagPattern)];
      if (defMatches.length === 0) continue;

      for (const match of defMatches) {
        const attrs = match[2];
        expect(attrs, `${filePath} has static SVG def id in ${match[0]}`).not.toMatch(
          /\bid\s*=\s*["']/
        );
        expect(attrs, `${filePath} SVG def tag missing dynamic id in ${match[0]}`).toMatch(
          /\bid\s*=\s*\{/
        );
      }

      expect(content, `${filePath} must use useSvgId() for SVG <defs>`).toMatch(/\buseSvgId\s*\(/);
      expect(content, `${filePath} must not call raw useId()`).not.toMatch(/\buseId\s*\(/);
    }
  });

  it('forbids hardcoded core UI surface/text hex colors outside tokens.ts and ThemeContext.tsx', () => {
    const sourceFiles = walkLibFiles(LIBS_ROOT, ['.ts', '.tsx']).filter(
      (f) =>
        !f.endsWith(`${path.sep}tokens.ts`) &&
        !f.endsWith(`${path.sep}ThemeContext.tsx`)
    );
    expect(sourceFiles.length).toBeGreaterThanOrEqual(130);

    for (const filePath of sourceFiles) {
      const content = fs.readFileSync(filePath, 'utf8');
      expect(
        content,
        `${filePath} contains hardcoded base UI hex color (#0f172a/#1e293b/#f8fafc/#ffffff)`
      ).not.toMatch(/#(0f172a|1e293b|f8fafc|ffffff)\b/i);
    }
  });

  it('supports canonical Sec aliases, Code style props, PhaseDiagramPT LaTeX note, and domain MotionTimingProps inheritance', () => {
    const domainFiles = walkLibFiles(LIBS_ROOT, ['.tsx']).filter(
      (f) =>
        !f.includes(`${path.sep}libs${path.sep}core${path.sep}`) &&
        !f.endsWith('Context.tsx')
    );
    let inheritedCount = 0;
    for (const filePath of domainFiles) {
      const content = fs.readFileSync(filePath, 'utf8');
      if (/extends\s+MotionTimingProps\b/.test(content)) {
        inheritedCount += 1;
      } else {
        const hasDelay = /\bdelayFrames\??\s*:/.test(content);
        const hasDur = /\bdurationFrames\??\s*:/.test(content);
        expect(
          hasDelay && hasDur,
          `${filePath} defines both delayFrames and durationFrames without extending MotionTimingProps`
        ).toBe(false);
      }
    }
    expect(inheritedCount).toBeGreaterThanOrEqual(27);

    const html = renderToStaticMarkup(
      <StaticFrameProvider frame={45} fps={30}>
        <VideoThemeProvider theme={DARK_THEME}>
          <PhysicsStage>
            <TrajectoryMotion positionAt={(t) => [t * 2, t * (4 - t)]} maxTimeSec={2.5} />
          </PhysicsStage>
          <ThermoCycleDiagram
            cyclePeriodSec={3}
            states={[
              {id: '1', label: '1', x: 1, y: 4},
              {id: '2', label: '2', x: 3, y: 4},
              {id: '3', label: '3', x: 3, y: 1},
            ]}
            processes={[
              {from: '1', to: '2', kind: 'isobaric'},
              {from: '2', to: '3', kind: 'isochoric'},
              {from: '3', to: '1', kind: 'linear'},
            ]}
          />
          <PhaseDiagramPT
            substance="CO2"
            cyclePeriodSec={3}
            stateTrajectory={[
              {t: 200, p: 1, label: 'A'},
              {t: 280, p: 20, label: 'B'},
            ]}
          />
          <CodeReveal lines={['const a = 1;']} style={{letterSpacing: '0.02em'}} />
          <LineHighlighter lines={['const b = 2;']} focusRange={[1, 1]} style={{letterSpacing: '0.03em'}} />
          <CodeDiff rows={[{type: 'added', text: 'const c = 3;'}]} style={{letterSpacing: '0.04em'}} />
        </VideoThemeProvider>
      </StaticFrameProvider>
    );

    expect(html).not.toContain('CO₂');
    expect(html).toContain('letter-spacing:0.02em');
    expect(html).toContain('letter-spacing:0.03em');
    expect(html).toContain('letter-spacing:0.04em');
  });
});

describe('Phase F1: Dual-Unit Timing, Remotion Bridge Isolation, RenderCapabilities & WCAG Color', () => {
  it('isolates all remotion.Internals usage strictly inside src/libs/core/timeline/remotionBridge.ts', () => {
    const walkSrc = (dir: string): string[] => {
      const entries = fs.readdirSync(dir, {withFileTypes: true});
      const files: string[] = [];
      for (const entry of entries) {
        if (entry.name === 'dist' || entry.name === 'node_modules' || entry.name === '__tests__') {
          continue;
        }
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) {
          files.push(...walkSrc(full));
        } else if ((entry.name.endsWith('.ts') || entry.name.endsWith('.tsx')) && !entry.name.endsWith('.d.ts')) {
          files.push(full);
        }
      }
      return files;
    };

    const libFiles = walkSrc(LIBS_ROOT);
    const internalsConsumers = libFiles.filter((filePath) =>
      /\bInternals\b/.test(fs.readFileSync(filePath, 'utf8'))
    );
    expect(internalsConsumers.length).toBe(1);
    expect(internalsConsumers[0].replace(/\\/g, '/')).toMatch(
      /src\/libs\/core\/timeline\/remotionBridge\.ts$/
    );
  });

  it('resolves FPS-independent *Sec timing consistently between 30fps and 60fps', () => {
    expect(resolveTimingFrames({seconds: 1, fps: 30})).toBe(30);
    expect(resolveTimingFrames({seconds: 1, fps: 60})).toBe(60);
    expect(resolveTimingFrames({frames: 12, seconds: 1, fps: 60})).toBe(12);
    expect(resolveTimingFrames({fps: 60, fallbackFrames: 24})).toBe(24);

    let result30: ReturnType<typeof useMotionProgress> | null = null;
    let result60: ReturnType<typeof useMotionProgress> | null = null;
    let time60: ReturnType<typeof useSafeTime> | null = null;

    // Delay 0.5s (15@30fps, 30@60fps) + elapsed 0.5s into 1.0s duration => t = 1.0s
    const ProbeAligned: React.FC<{target: '30' | '60'}> = ({target}) => {
      const m = useMotionProgress({
        delaySec: 0.5,
        durationSec: 1.0,
        easing: 'easeOutCubic',
      });
      const t = useSafeTime();
      if (target === '30') {
        result30 = m;
      } else {
        result60 = m;
        time60 = t;
      }
      return <span>{m.progress.toFixed(4)}</span>;
    };

    renderToStaticMarkup(
      <StaticFrameProvider frame={30} fps={30} durationInFrames={90}>
        <ProbeAligned target="30" />
      </StaticFrameProvider>
    );
    renderToStaticMarkup(
      <StaticFrameProvider frame={60} fps={60} durationInFrames={180}>
        <ProbeAligned target="60" />
      </StaticFrameProvider>
    );

    expect(result30).not.toBeNull();
    expect(result60).not.toBeNull();
    expect(result30!.delayFrames).toBe(15);
    expect(result30!.durationFrames).toBe(30);
    expect(result60!.delayFrames).toBe(30);
    expect(result60!.durationFrames).toBe(60);
    expect(result30!.rawProgress).toBeCloseTo(0.5, 5);
    expect(result60!.rawProgress).toBeCloseTo(0.5, 5);
    expect(result30!.progress).toBeCloseTo(result60!.progress, 5);
    expect(time60!.seconds).toBeCloseTo(1.0, 5);
    expect(time60!.durationSec).toBeCloseTo(3.0, 5);
  });

  it('propagates RenderCapabilitiesProvider quality, staticBehavior, environment, and reducedMotion down to primitives and effects', () => {
    let innerCaps: ReturnType<typeof useRenderCapabilities> | null = null;
    let settledMotion: ReturnType<typeof useMotionProgress> | null = null;

    const CapProbe: React.FC = () => {
      innerCaps = useRenderCapabilities();
      settledMotion = useMotionProgress({delayFrames: 0, durationSec: 2});
      return <div>{innerCaps.environment}</div>;
    };

    const html = renderToStaticMarkup(
      <StaticFrameProvider frame={6} fps={30}>
        <VideoThemeProvider theme={DARK_THEME}>
          <RenderCapabilitiesProvider reducedMotion environment="player" quality="high">
            <RenderCapabilitiesProvider quality="fast">
              <CapProbe />
              <Fade inFrames={30}>
                <span>fade-content</span>
              </Fade>
              <SpringSlide fromX={48} fromY={32}>
                <span>slide-content</span>
              </SpringSlide>
              <ClipWipe durationFrames={30}>
                <span>wipe-content</span>
              </ClipWipe>
              <MotionBlurTrail ghostCount={6}>
                <span>trail-content</span>
              </MotionBlurTrail>
              <TiltCard3D mode="float" maxRotateX={12} maxRotateY={15}>
                <span>tilt-content</span>
              </TiltCard3D>
              <FilmGrainOverlay animated />
              <DotGridBackdrop variant="radar" />
            </RenderCapabilitiesProvider>
          </RenderCapabilitiesProvider>
        </VideoThemeProvider>
      </StaticFrameProvider>
    );

    expect(innerCaps!.quality).toBe('fast');
    expect(innerCaps!.reducedMotion).toBe(true);
    expect(innerCaps!.environment).toBe('player');
    expect(settledMotion!.progress).toBe(1);
    expect(settledMotion!.isSettled).toBe(true);

    // Fade snaps to opacity:1 cleanly under reducedMotion
    expect(html).toContain('opacity:1');
    // SpringSlide removes spatial translation under reducedMotion
    expect(html).toContain('translate3d(0.00px, 0.00px, 0)');
    // ClipWipe reveals fully immediately when active under reducedMotion
    expect(html).toContain('clip-path:inset(0% 0.00% 0% 0%)');
    // MotionBlurTrail suppresses ghost duplicates (trail-content rendered only once)
    expect(html.match(/trail-content/g)?.length).toBe(1);
    // TiltCard3D removes kinetic tilt wobble under reducedMotion
    expect(html).toContain('rotateX(0.00deg) rotateY(0.00deg)');
    // FilmGrainOverlay returns null when inherited quality === 'fast'
    expect(html).not.toContain('feTurbulence');
    // DotGridBackdrop falls back to <pattern> when quality === 'fast' or reducedMotion
    expect(html).toContain('<pattern');
  });

  it('computes WCAG 2.1 luminance, contrast ratios, and readable text color accurately', () => {
    expect(parseRgbColor('#38bdf8')).toEqual([56, 189, 248]);
    expect(parseRgbColor('rgba(15, 23, 42, 0.9)')).toEqual([15, 23, 42]);
    expect(getRelativeLuminance('#000000')).toBeCloseTo(0, 6);
    expect(getRelativeLuminance('#ffffff')).toBeCloseTo(1, 6);
    expect(getContrastRatio('#ffffff', '#000000')).toBeCloseTo(21, 3);
    expect(getContrastRatio('#38bdf8', '#0f172a')).toBeCloseTo(
      getContrastRatio('#0f172a', '#38bdf8'),
      5
    );
    expect(pickReadableTextColor(DARK_THEME.colors.background)).toBe(
      DARK_THEME.colors.textPrimary
    );
    expect(pickReadableTextColor(LIGHT_THEME.colors.background)).toBe(
      LIGHT_THEME.colors.textPrimary
    );
    expect(pickReadableTextColor('#fbbf24')).toBe(LIGHT_THEME.colors.textPrimary);
  });
});

describe('Phase F2: Multi-Aspect StageContext, Safe Zones, Layout Tokens, Presets & SeedContext', () => {
  it('computes StageContext orientation, scaleFrom1080p, safeInsets, and adapts SplitFrame on 9:16 portrait canvases', () => {
    let landscapeStage: ReturnType<typeof useStageContext> | null = null;
    let portraitStage: ReturnType<typeof useStageContext> | null = null;

    const StageProbe: React.FC<{mode: 'landscape' | 'portrait'}> = ({mode}) => {
      const ctx = useStageContext();
      if (mode === 'landscape') {
        landscapeStage = ctx;
      } else {
        portraitStage = ctx;
      }
      return <span>{ctx.orientation}</span>;
    };

    const landscapeHtml = renderToStaticMarkup(
      <StaticFrameProvider frame={60} width={1920} height={1080} fps={30}>
        <StageLayout safeArea="broadcast-title" showSafeGuides>
          <StageProbe mode="landscape" />
          <SafeAreaBox>
            <SplitFrame left={<span>L</span>} right={<span>R</span>} />
          </SafeAreaBox>
        </StageLayout>
      </StaticFrameProvider>
    );

    const portraitHtml = renderToStaticMarkup(
      <StaticFrameProvider frame={60} width={1080} height={1920} fps={30}>
        <StageLayout safeArea="social-vertical" showSafeGuides>
          <StageProbe mode="portrait" />
          <SafeAreaBox>
            <SplitFrame left={<span>L</span>} right={<span>R</span>} />
          </SafeAreaBox>
        </StageLayout>
      </StaticFrameProvider>
    );

    expect(landscapeStage!.orientation).toBe('landscape');
    expect(landscapeStage!.scaleFrom1080p).toBeCloseTo(1, 5);
    expect(landscapeStage!.safeInsets).toEqual(
      computeStageSafeInsets(1920, 1080, 'broadcast-title')
    );
    expect(landscapeStage!.zLayers).toEqual(STAGE_Z_LAYERS);

    expect(portraitStage!.orientation).toBe('portrait');
    expect(portraitStage!.isPortrait).toBe(true);
    expect(portraitStage!.scaleFrom1080p).toBeCloseTo(1080 / 1920, 5);
    expect(portraitStage!.safeInsets.bottom).toBeGreaterThan(portraitStage!.safeInsets.top);

    expect(landscapeHtml).toContain('flex-direction:row');
    expect(landscapeHtml).toContain('data-stage-safe-guides="broadcast-title"');
    expect(landscapeHtml).toContain('data-safe-area-box="broadcast-title"');
    expect(landscapeHtml).toContain('data-safe-area-content=""');
    expect(portraitHtml).toContain('flex-direction:column');
    expect(portraitHtml).toContain('data-stage-safe-guides="social-vertical"');

    let squareStage: ReturnType<typeof useStageContext> | null = null;
    const SquareProbe: React.FC = () => {
      squareStage = useStageContext();
      return null;
    };
    const squareHtml = renderToStaticMarkup(
      <StaticFrameProvider frame={60} width={1080} height={1080} fps={30}>
        <StageLayout safeArea="broadcast-action">
          <SquareProbe />
          <SplitFrame direction="column" respectSafeArea left={<span>A</span>} right={<span>B</span>} />
        </StageLayout>
      </StaticFrameProvider>
    );
    expect(squareStage!.orientation).toBe('square');
    expect(squareStage!.isSquare).toBe(true);
    expect(squareStage!.safeInsets).toEqual(
      computeStageSafeInsets(1080, 1080, 'broadcast-action')
    );
    expect(squareHtml).toContain('flex-direction:column');
  });

  it('provides VideoTheme.layout tokens, deep partial merging, and WCAG AA contrast across all 4 theme presets', () => {
    const presets = [
      DARK_THEME,
      LIGHT_THEME,
      ACADEMIC_PAPER_THEME,
      HIGH_CONTRAST_THEME,
    ];

    for (const preset of presets) {
      expect(preset.layout.radiusSm).toBeGreaterThan(0);
      expect(preset.layout.strokeBold).toBeGreaterThan(preset.layout.strokeThin);
      expect(preset.typography.subtitleSize).toBeGreaterThan(preset.typography.bodySize);
      expect(preset.typography.captionSize).toBeLessThan(preset.typography.bodySize);

      // Verify WCAG AA (>= 4.5:1) for text tokens on both background and surface
      for (const fg of [
        preset.colors.textPrimary,
        preset.colors.textSecondary,
        preset.colors.textMuted,
      ]) {
        expect(getContrastRatio(fg, preset.colors.background)).toBeGreaterThanOrEqual(4.5);
        expect(getContrastRatio(fg, preset.colors.surface)).toBeGreaterThanOrEqual(4.5);
      }
    }

    // Verify ACADEMIC_PAPER_THEME & HIGH_CONTRAST_THEME accent badges meet WCAG AA too
    expect(
      getContrastRatio(ACADEMIC_PAPER_THEME.colors.textOnAccent, ACADEMIC_PAPER_THEME.colors.accent)
    ).toBeGreaterThanOrEqual(4.5);
    expect(
      getContrastRatio(HIGH_CONTRAST_THEME.colors.textOnAccent, HIGH_CONTRAST_THEME.colors.accent)
    ).toBeGreaterThanOrEqual(4.5);

    const calloutHtml = renderToStaticMarkup(
      <StaticFrameProvider frame={60} fps={30}>
        <VideoThemeProvider theme={ACADEMIC_PAPER_THEME}>
          <VideoThemeProvider theme={{layout: {radiusMd: 4, strokeBold: 5}}}>
            <CalloutBox label="Proof">
              <span>Merged layout override</span>
            </CalloutBox>
            <SpotlightMask targets={[{atFrame: 0, x: 400, y: 300, width: 220, height: 120}]} />
            <HighlighterSweep variant="underline">
              <span>Layout token stroke</span>
            </HighlighterSweep>
          </VideoThemeProvider>
        </VideoThemeProvider>
      </StaticFrameProvider>
    );
    expect(calloutHtml).toContain('border-radius:4px');
    expect(calloutHtml).toContain('border-left:5px solid');
    // SpotlightMask inherits ACADEMIC_PAPER_THEME.layout.radiusLg (10) & strokeBase (2.2)
    expect(calloutHtml).toContain('rx="10"');
    expect(calloutHtml).toContain('stroke-width="2.2"');
    // HighlighterSweep honors merged layout.strokeBold (5)
    expect(calloutHtml).toContain('stroke-width="5"');
  });

  it('produces distinct yet reproducible seeds for sibling SeedProvider / ParticleField / HighlighterSweep instances', () => {
    let siblingSeeds: string[] = [];
    const SeedProbe: React.FC = () => {
      const s = useDeterministicSeed(undefined, 'test');
      siblingSeeds.push(s);
      return <span>{s}</span>;
    };

    const renderTree = () => {
      siblingSeeds = [];
      return renderToStaticMarkup(
        <StaticFrameProvider frame={30} fps={30}>
          <SeedProvider seed="scene-1">
            <SeedProbe />
            <SeedProbe />
            <ParticleField count={6} />
            <ParticleField count={6} />
            <HighlighterSweep variant="underline">
              <span>First formula</span>
            </HighlighterSweep>
            <HighlighterSweep variant="underline">
              <span>Second formula</span>
            </HighlighterSweep>
          </SeedProvider>
        </StaticFrameProvider>
      );
    };

    const firstHtml = renderTree();
    const firstSeeds = [...siblingSeeds];
    const secondHtml = renderTree();
    const secondSeeds = [...siblingSeeds];

    const highlightPaths = Array.from(firstHtml.matchAll(/<path d="([^"]+)"/g)).map((m) => m[1]);
    expect(highlightPaths.length).toBe(2);
    expect(highlightPaths[0]).not.toBe(highlightPaths[1]);

    expect(firstSeeds.length).toBe(2);
    expect(firstSeeds[0]).not.toBe(firstSeeds[1]);
    expect(firstSeeds[0]).toContain('scene-1:');
    expect(firstSeeds).toEqual(secondSeeds);
    expect(firstHtml).toBe(secondHtml);
  });
});

describe('Phase F3: Scientific Math Backend, Colorized LaTeX, Headless Font Guard & Sub-Timeline', () => {
  it('colorizes LaTeX safely with theme seriesPalette/semantic keys without clobbering commands or unsafe colors', () => {
    const out = colorizeLatex(
      '\\text{max} + \\exp(x) + x^2 + \\textcolor{#111}{y} + x',
      {
        'x^2': 0,
        x: 'accent',
        y: 'danger',
        '\\text{max}': 'red; background:url(javascript:alert(1))',
      },
      DARK_THEME
    );

    expect(out).toContain(`\\textcolor{${DARK_THEME.colors.seriesPalette[0]}}{x^2}`);
    expect(out).toContain(`\\textcolor{${DARK_THEME.colors.accent}}{x}`);
    // Existing \textcolor must stay intact and not be re-wrapped
    expect(out).toContain('\\textcolor{#111}{y}');
    // Command names like \text{max} and \exp must remain intact
    expect(out).toContain('\\text{max}');
    expect(out).toContain('\\exp(');
    expect(out).not.toContain('javascript:');

    const seriesIndexed = colorizeLatex('a + b', {a: 'series:1', b: 'success'}, LIGHT_THEME);
    expect(seriesIndexed).toBe(
      `\\textcolor{${LIGHT_THEME.colors.seriesPalette[1]}}{a} + \\textcolor{${LIGHT_THEME.colors.success}}{b}`
    );

    const html = renderToStaticMarkup(
      <VideoThemeProvider theme={DARK_THEME}>
        <Latex
          latex="\int_0^2 x^2 \, dx"
          colorMap={{'x^2': 0, dx: 'success'}}
          spokenLabel="Integral of x squared from 0 to 2"
        />
      </VideoThemeProvider>
    );
    expect(html).toContain('role="math"');
    expect(html).toContain('aria-label="Integral of x squared from 0 to 2"');
    expect(html).toContain('data-math-backend="katex-dom"');
    expect(html).toContain(`color:${DARK_THEME.colors.seriesPalette[0]}`);
    expect(html).toContain(`color:${DARK_THEME.colors.success}`);
  });

  it('supports pluggable pure-SVG MathRenderBackend via MathBackendProvider without <foreignObject>', () => {
    const pureSvgBackend: MathRenderBackend = {
      id: 'mock-mathjax-svg',
      supportsPureSvg: true,
      render: ({latex, color}) => ({
        kind: 'svg',
        viewBox: '0 0 200 48',
        widthPx: 200,
        heightPx: 48,
        svgMarkup: `<path data-latex="${latex}" fill="${color}" d="M0 0 L10 10" />`,
      }),
    };

    const defaultSvgHtml = renderToStaticMarkup(
      <VideoThemeProvider theme={DARK_THEME}>
        <svg viewBox="0 0 400 120">
          <SvgLatex latex="E = mc^2" x={200} y={60} spokenLabel="E equals m c squared" />
        </svg>
      </VideoThemeProvider>
    );
    expect(defaultSvgHtml).toContain('<foreignObject');
    expect(defaultSvgHtml).toContain(`data-math-backend="${KATEX_DOM_BACKEND.id}"`);
    expect(defaultSvgHtml).toContain('aria-label="E equals m c squared"');

    const pureSvgHtml = renderToStaticMarkup(
      <VideoThemeProvider theme={DARK_THEME}>
        <MathBackendProvider backend={pureSvgBackend}>
          <svg viewBox="0 0 400 120">
            <SvgLatex latex="E = mc^2" x={200} y={60} spokenLabel="E equals m c squared" />
          </svg>
        </MathBackendProvider>
      </VideoThemeProvider>
    );
    expect(pureSvgHtml).not.toContain('<foreignObject');
    expect(pureSvgHtml).toContain('role="img"');
    expect(pureSvgHtml).toContain('aria-label="E equals m c squared"');
    expect(pureSvgHtml).toContain('data-math-backend="mock-mathjax-svg"');
    expect(pureSvgHtml).toContain('viewBox="0 0 200 48"');
    expect(pureSvgHtml).toContain('data-latex="E = mc^2"');
  });

  it('provides headless font readiness helpers safely across SSR, ready, missing, and timeout scenarios', async () => {
    expect(extractPrimaryFontFamily("'Plus Jakarta Sans', 'DM Sans', sans-serif")).toBe(
      'Plus Jakarta Sans'
    );
    expect(extractPrimaryFontFamily('system-ui, sans-serif')).toBeNull();

    const fullSpecs = getThemeFontSpecs(DARK_THEME, true);
    const noKatexSpecs = getThemeFontSpecs(DARK_THEME, false);
    expect(fullSpecs.length).toBe(noKatexSpecs.length + DEFAULT_KATEX_FONT_SPECS.length);
    expect(fullSpecs.some((s) => s.family === 'KaTeX_Main')).toBe(true);
    expect(noKatexSpecs.some((s) => s.family === 'KaTeX_Main')).toBe(false);

    // SSR/Node safe immediate resolution
    const ssrRes = await waitForCoreFonts({fontSet: null});
    expect(ssrRes).toEqual({
      ready: true,
      environment: 'ssr',
      loaded: [],
      missing: [],
      timedOut: false,
    });

    // Mock browser FontFaceSet where every font loads
    const readyFontSet: FontFaceSetLike = {
      ready: Promise.resolve(),
      load: async () => [],
      check: () => true,
    };
    const readyRes = await waitForCoreFonts({theme: DARK_THEME, fontSet: readyFontSet});
    expect(readyRes.ready).toBe(true);
    expect(readyRes.environment).toBe('browser');
    expect(readyRes.missing).toEqual([]);
    expect(readyRes.loaded).toContain('KaTeX_Main');

    // Mock FontFaceSet with missing KaTeX face
    const partialFontSet: FontFaceSetLike = {
      ready: Promise.resolve(),
      load: async () => [],
      check: (descriptor) => !descriptor.includes('KaTeX_Math'),
    };
    const partialRes = await waitForCoreFonts({theme: DARK_THEME, fontSet: partialFontSet});
    expect(partialRes.ready).toBe(false);
    expect(partialRes.missing).toContain('KaTeX_Math');

    // Mock hanging FontFaceSet guarded by timeoutMs
    const hangingFontSet: FontFaceSetLike = {
      ready: new Promise(() => {}),
      load: () => new Promise(() => {}),
      check: () => false,
    };
    const timedOutRes = await waitForCoreFonts({
      theme: DARK_THEME,
      fontSet: hangingFontSet,
      timeoutMs: 25,
    });
    expect(timedOutRes.timedOut).toBe(true);
    expect(timedOutRes.ready).toBe(false);
  });

  it('transforms sub-timelines via offsetFrames, playbackRate, and loopFrames without double-transforming pinned frames', () => {
    expect(computeSubTimelineFrame(40, {offsetFrames: 10})).toBe(30);
    expect(computeSubTimelineFrame(40, {offsetFrames: 10, playbackRate: 0.5})).toBe(15);
    expect(computeSubTimelineFrame(60, {offsetFrames: 10, loopFrames: 30})).toBe(20);
    expect(computeSubTimelineFrame(5, {offsetFrames: 10, loopFrames: 30})).toBe(25);

    const readings: Record<string, {frame: number; isStatic: boolean}> = {};
    const FrameProbe: React.FC<{id: string}> = ({id}) => {
      const frame = useSafeFrame();
      const {isStatic} = useSafeVideoConfig();
      readings[id] = {frame, isStatic};
      return <span>{`${id}:${frame}`}</span>;
    };

    renderToStaticMarkup(
      <StaticFrameProvider frame={60} fps={30}>
        <FrameProbe id="root" />
        <StaticFrameProvider offsetFrames={10} playbackRate={0.5}>
          <FrameProbe id="slow" />
          <StaticFrameProvider loopFrames={20}>
            <FrameProbe id="nested-loop" />
          </StaticFrameProvider>
          {/* Explicit pinned frame (e.g. MotionBlurTrail ghost) must NOT be double-transformed */}
          <StaticFrameProvider frame={12}>
            <FrameProbe id="pinned-inner" />
          </StaticFrameProvider>
        </StaticFrameProvider>
      </StaticFrameProvider>
    );

    expect(readings['root']).toEqual({frame: 60, isStatic: true});
    expect(readings['slow']).toEqual({frame: 25, isStatic: true}); // (60 - 10) * 0.5
    expect(readings['nested-loop']).toEqual({frame: 5, isStatic: true}); // 25 % 20
    expect(readings['pinned-inner']).toEqual({frame: 12, isStatic: true});

    // Inside a real Remotion <Thumbnail>, sub-timeline preserves isStatic: false while transforming frame
    const RemotionSubScene: React.FC = () => (
      <StaticFrameProvider offsetFrames={10} playbackRate={0.5}>
        <FrameProbe id="remotion-sub" />
      </StaticFrameProvider>
    );
    renderToStaticMarkup(
      <Thumbnail
        component={RemotionSubScene}
        compositionWidth={640}
        compositionHeight={360}
        durationInFrames={120}
        fps={30}
        frameToDisplay={50}
      />
    );
    expect(readings['remotion-sub']).toEqual({frame: 20, isStatic: false}); // (50 - 10) * 0.5
  });
});

