import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {describe, expect, it} from 'vitest';
import {
  ClipWipe,
  DARK_THEME,
  Fade,
  Latex,
  LIGHT_THEME,
  SpringSlide,
  StageLayout,
  StaticFrameProvider,
  VideoThemeProvider,
} from '@lib/core';
import {CalloutBox, LowerThird, SplitFrame, StepBadge, TitleCard} from '@lib/general';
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
        <AnimatedCurve fn={(x) => x * x} label="f(x)=x^2" />
        <ShadedArea fn={(x) => x * x} fromX={0} toX={2} />
        <VectorArrow from={[0, 0]} to={[1, 2]} label="\vec{v}" />
      </CoordinatePlane>

      <FormulaReveal latex="E = mc^2" />

      <PhysicsStage>
        <ForceVector origin={[0, 0]} fx={2} fy={1} showComponents />
        <TrajectoryMotion positionAt={(t) => [t, t]} maxTime={2} />
        <SpringOscillator anchor={[0, 0]} restLength={2} amplitude={0.4} omega={2} />
        <WaveVisualizer amplitude={0.8} wavelength={2} frequency={1} xRange={[0, 4]} />
        <PendulumRig pivot={[0, 2]} length={1.8} maxAngleRad={0.3} omega={2} />
      </PhysicsStage>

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
