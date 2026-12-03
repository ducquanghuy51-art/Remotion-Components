export type ShowcaseLibraryId =
  | 'core'
  | 'general'
  | 'math'
  | 'physics'
  | 'chemistry'
  | 'charts'
  | 'code'
  | 'examples';

export interface LibrarySubgroup {
  id: string;
  libraryId: ShowcaseLibraryId;
  label: string;
}

export const LIBRARY_SUBGROUPS: LibrarySubgroup[] = [
  // Examples
  {id: 'examples-presentations', libraryId: 'examples', label: 'Bài giảng & Thuyết trình'},
  {id: 'examples-concepts', libraryId: 'examples', label: 'Minh họa Khái niệm Ngắn'},

  // Core Primitives
  {id: 'core-foundation', libraryId: 'core', label: 'Nền tảng & Ngữ cảnh'},
  {id: 'core-motion', libraryId: 'core', label: 'Chuyển động Cơ bản'},
  {id: 'core-effects', libraryId: 'core', label: 'Hiệu ứng Nhấn & Chiều sâu'},
  {id: 'core-backdrops', libraryId: 'core', label: 'Phông nền Sinh động'},

  // General Presentation
  {id: 'general-layouts', libraryId: 'general', label: 'Khung Bố cục'},
  {id: 'general-annotations', libraryId: 'general', label: 'Chú thích & Nhấn mạnh'},

  // Math & Coordinates
  {id: 'math-calculus', libraryId: 'math', label: 'Hệ tọa độ & Giải tích'},
  {id: 'math-geometry-2d', libraryId: 'math', label: 'Hình học Phẳng 2D'},
  {id: 'math-space-3d', libraryId: 'math', label: 'Hình học Không gian 3D'},
  {id: 'math-algebra-analysis', libraryId: 'math', label: 'Đại số, Lượng giác & Bảng xét dấu'},
  {id: 'math-probability', libraryId: 'math', label: 'Xác suất & Tổ hợp'},

  // Physics Simulation
  {id: 'physics-stage-vectors', libraryId: 'physics', label: 'Sân khấu & Vector Lực'},
  {id: 'physics-mechanics', libraryId: 'physics', label: 'Cơ học & Chuyển động'},
  {id: 'physics-waves', libraryId: 'physics', label: 'Dao động & Sóng'},
  {id: 'physics-em-optics', libraryId: 'physics', label: 'Điện, Từ & Quang học'},
  {id: 'physics-thermo-modern', libraryId: 'physics', label: 'Nhiệt học & Vật lý Hiện đại'},

  // Chemistry
  {id: 'chemistry-structure', libraryId: 'chemistry', label: 'Nguyên tử, Liên kết & Cấu trúc'},
  {id: 'chemistry-reactions', libraryId: 'chemistry', label: 'Phản ứng & Nhiệt – Động hóa học'},
  {id: 'chemistry-lab-analysis', libraryId: 'chemistry', label: 'Thí nghiệm, Điện hóa & Quang phổ'},

  // Charts & Tables
  {id: 'charts-comparison', libraryId: 'charts', label: 'So sánh & Phân phối'},
  {id: 'charts-trends', libraryId: 'charts', label: 'Xu hướng & Tương quan'},
  {id: 'charts-composition', libraryId: 'charts', label: 'Tỷ trọng & Ma trận'},
  {id: 'charts-tables', libraryId: 'charts', label: 'KPI & Dữ liệu Dạng bảng'},

  // Code Walkthrough
  {id: 'code-containers', libraryId: 'code', label: 'Khung Mã & Điều phối'},
  {id: 'code-walkthrough', libraryId: 'code', label: 'Trình diễn & Giải thích Mã'},
  {id: 'code-runtime', libraryId: 'code', label: 'Hệ thống, Trạng thái & API'},
];

export const ITEM_SUBGROUP_ID_MAP: Record<string, string> = {
  // Examples (2)
  'example-probability-statistics': 'examples-presentations',
  'example-definite-integral': 'examples-concepts',

  // Core Primitives (23)
  'core-theme-provider': 'core-foundation',
  'core-static-frame-provider': 'core-foundation',
  'core-render-capabilities-provider': 'core-foundation',
  'core-seed-provider': 'core-foundation',
  'core-stage-layout': 'core-foundation',
  'core-safe-area-box': 'core-foundation',
  'core-latex': 'core-foundation',
  'core-math-backend-provider': 'core-foundation',
  'core-use-motion-progress': 'core-foundation',
  'core-fade': 'core-motion',
  'core-spring-slide': 'core-motion',
  'core-clip-wipe': 'core-motion',
  'core-scale-pop': 'core-motion',
  'core-stagger-group': 'core-motion',
  'core-spotlight-mask': 'core-effects',
  'core-highlighter-sweep': 'core-effects',
  'core-pulse-wave': 'core-effects',
  'core-tilt-card-3d': 'core-effects',
  'core-motion-blur-trail': 'core-effects',
  'core-aurora-mesh-backdrop': 'core-backdrops',
  'core-dot-grid-backdrop': 'core-backdrops',
  'core-particle-field': 'core-backdrops',
  'core-film-grain-overlay': 'core-backdrops',

  // General Presentation (5)
  'general-title-card': 'general-layouts',
  'general-split-frame': 'general-layouts',
  'general-callout-box': 'general-annotations',
  'general-lower-third': 'general-annotations',
  'general-step-badge': 'general-annotations',

  // Math & Coordinates (35)
  'math-coordinate-plane': 'math-calculus',
  'math-animated-curve': 'math-calculus',
  'math-asymptote-line': 'math-calculus',
  'math-shaded-area': 'math-calculus',
  'math-riemann-sum': 'math-calculus',
  'math-tangent-line': 'math-calculus',
  'math-point-marker': 'math-calculus',
  'math-half-plane-region': 'math-calculus',
  'math-cobweb-plot': 'math-calculus',
  'math-geometry-canvas': 'math-geometry-2d',
  'math-geo-point': 'math-geometry-2d',
  'math-geo-segment': 'math-geometry-2d',
  'math-geo-line': 'math-geometry-2d',
  'math-geo-circle': 'math-geometry-2d',
  'math-geo-polygon': 'math-geometry-2d',
  'math-geo-angle': 'math-geometry-2d',
  'math-vector-arrow': 'math-geometry-2d',
  'math-space-3d-canvas': 'math-space-3d',
  'math-oxyz-axes': 'math-space-3d',
  'math-polyhedron-3d': 'math-space-3d',
  'math-space-segment': 'math-space-3d',
  'math-space-plane-slice': 'math-space-3d',
  'math-dihedral-angle-marker': 'math-space-3d',
  'math-solid-of-revolution': 'math-space-3d',
  'math-formula-reveal': 'math-algebra-analysis',
  'math-step-derivation': 'math-algebra-analysis',
  'math-term-grouping': 'math-algebra-analysis',
  'math-unit-circle': 'math-algebra-analysis',
  'math-number-line': 'math-algebra-analysis',
  'math-variation-table': 'math-algebra-analysis',
  'math-sign-table': 'math-algebra-analysis',
  'math-modular-circle': 'math-algebra-analysis',
  'math-venn-diagram': 'math-probability',
  'math-combinatorial-grid': 'math-probability',
  'math-probability-tree': 'math-probability',

  // Physics Simulation (27)
  'physics-stage': 'physics-stage-vectors',
  'physics-force-vector': 'physics-stage-vectors',
  'physics-vector-sum-diagram': 'physics-stage-vectors',
  'physics-trajectory-motion': 'physics-mechanics',
  'physics-inclined-plane-rig': 'physics-mechanics',
  'physics-pulley-system': 'physics-mechanics',
  'physics-collision-track': 'physics-mechanics',
  'physics-circular-motion-rig': 'physics-mechanics',
  'physics-rigid-body-pivot': 'physics-mechanics',
  'physics-kepler-orbit': 'physics-mechanics',
  'physics-spring-oscillator': 'physics-waves',
  'physics-pendulum-rig': 'physics-waves',
  'physics-wave-visualizer': 'physics-waves',
  'physics-standing-wave': 'physics-waves',
  'physics-wave-interference-2d': 'physics-waves',
  'physics-young-slit-pattern': 'physics-waves',
  'physics-phasor-diagram': 'physics-waves',
  'physics-electric-circuit': 'physics-em-optics',
  'physics-field-lines-2d': 'physics-em-optics',
  'physics-electromagnetic-induction': 'physics-em-optics',
  'physics-rlc-phasor': 'physics-em-optics',
  'physics-ray-optics-bench': 'physics-em-optics',
  'physics-gas-piston-chamber': 'physics-thermo-modern',
  'physics-thermo-cycle-diagram': 'physics-thermo-modern',
  'physics-energy-bar-gauge': 'physics-thermo-modern',
  'physics-energy-level-diagram': 'physics-thermo-modern',
  'physics-nuclear-decay-view': 'physics-thermo-modern',

  // Chemistry (17)
  'chemistry-bohr-atom': 'chemistry-structure',
  'chemistry-orbital-diagram': 'chemistry-structure',
  'chemistry-periodic-table-highlight': 'chemistry-structure',
  'chemistry-molecule-diagram': 'chemistry-structure',
  'chemistry-organic-structure-builder': 'chemistry-structure',
  'chemistry-crystal-lattice-3d': 'chemistry-structure',
  'chemistry-reaction-equation': 'chemistry-reactions',
  'chemistry-energy-profile': 'chemistry-reactions',
  'chemistry-hess-cycle-diagram': 'chemistry-reactions',
  'chemistry-reaction-kinetics-view': 'chemistry-reactions',
  'chemistry-equilibrium-shift-lab': 'chemistry-reactions',
  'chemistry-beaker-vessel': 'chemistry-lab-analysis',
  'chemistry-lab-apparatus': 'chemistry-lab-analysis',
  'chemistry-titration-bench': 'chemistry-lab-analysis',
  'chemistry-electrochemical-cell': 'chemistry-lab-analysis',
  'chemistry-phase-diagram-pt': 'chemistry-lab-analysis',
  'chemistry-spectrum-analyzer': 'chemistry-lab-analysis',

  // Charts & Tables (15)
  'charts-bar-chart': 'charts-comparison',
  'charts-combo-chart': 'charts-comparison',
  'charts-histogram': 'charts-comparison',
  'charts-box-plot': 'charts-comparison',
  'charts-waterfall': 'charts-comparison',
  'charts-line-chart': 'charts-trends',
  'charts-scatter-regression': 'charts-trends',
  'charts-radar-chart': 'charts-trends',
  'charts-pie-donut': 'charts-composition',
  'charts-funnel': 'charts-composition',
  'charts-heatmap-matrix': 'charts-composition',
  'charts-kpi-stat-card': 'charts-tables',
  'charts-data-table': 'charts-tables',
  'charts-comparison-matrix': 'charts-tables',
  'charts-trace-truth-table': 'charts-tables',

  // Code Walkthrough (12)
  'code-window': 'code-containers',
  'code-step-player': 'code-containers',
  'code-notebook-cell': 'code-containers',
  'code-reveal': 'code-walkthrough',
  'code-line-highlighter': 'code-walkthrough',
  'code-diff': 'code-walkthrough',
  'code-annotation': 'code-walkthrough',
  'code-pseudocode-block': 'code-walkthrough',
  'code-file-tree': 'code-runtime',
  'code-execution-watch': 'code-runtime',
  'code-terminal-console': 'code-runtime',
  'code-http-api-playground': 'code-runtime',
};

const SUBGROUP_BY_ID = new Map<string, LibrarySubgroup>(
  LIBRARY_SUBGROUPS.map((subgroup) => [subgroup.id, subgroup])
);

export function resolveItemSubgroup(
  itemId: string,
  libraryId: ShowcaseLibraryId
): {subgroupId: string; subgroupLabel: string} {
  const subgroupId = ITEM_SUBGROUP_ID_MAP[itemId];
  const subgroup = subgroupId ? SUBGROUP_BY_ID.get(subgroupId) : undefined;
  if (!subgroup || subgroup.libraryId !== libraryId) {
    throw new Error(
      `Showcase item "${itemId}" (${libraryId}) is missing a matching functional subgroup in src/showcase/subgroups.ts`
    );
  }
  return {
    subgroupId: subgroup.id,
    subgroupLabel: subgroup.label,
  };
}
