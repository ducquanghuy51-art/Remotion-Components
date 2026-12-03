import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {describe, expect, it} from 'vitest';
import {
  buildSpringCoilPath,
  clipLineToBox,
  clipPolygonHalfPlane,
  ClipWipe,
  DARK_THEME,
  Fade,
  generatePolygonVertices,
  Latex,
  LIGHT_THEME,
  niceTickValues,
  piTickValues,
  projectCavalier3D,
  projectOrbit3D,
  sampleCurveSegments,
  sampleSpectralCurve,
  solveOdeRK4,
  SpringSlide,
  StageLayout,
  StaticFrameProvider,
  traceStreamline2D,
  VideoThemeProvider,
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
  CodeToken,
  CodeWindow,
  LineHighlighter,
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

