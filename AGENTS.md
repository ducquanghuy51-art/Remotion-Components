# AGENTS.md — Quy tắc phát triển Thư viện Component Remotion & Web App Showcase

Tài liệu này quy định các nguyên tắc bắt buộc khi xây dựng, mở rộng và bảo trì hệ thống thư viện component Remotion và ứng dụng web trình diễn (Showcase App) trong repository này.

---

## 1. Tổ chức thư mục bắt buộc

- **Mã nguồn các thư viện để trong một thư mục riêng**: `src/libs/`.
- **Mỗi thư viện nằm trong một thư mục con riêng biệt** kèm file `index.ts` export public API.
- **Mọi ví dụ hoàn chỉnh (bài thuyết trình, video mẫu, composition minh họa — bao gồm cả `DefiniteIntegral` ban đầu) bắt buộc đặt trong thư mục riêng `src/examples/`** kèm `src/examples/index.ts` export công khai:

```text
src/
├── libs/                    # Thư mục riêng chứa toàn bộ các thư viện component Remotion
│   ├── core/                # @lib/core — tokens, geometry helpers, motion & layout primitives
│   ├── general/             # @lib/general — TitleCard, SplitFrame, CalloutBox, LowerThird...
│   ├── math/                # @lib/math — CoordinatePlane, AnimatedCurve, ShadedArea...
│   ├── physics/             # @lib/physics — PhysicsStage, ForceVector, TrajectoryMotion...
│   ├── chemistry/           # @lib/chemistry — MoleculeDiagram, BohrAtom, ReactionEquation...
│   ├── charts/              # @lib/charts — DataTable, BarChart, LineChart, PieDonutChart...
│   └── code/                # @lib/code — CodeWindow, CodeReveal, LineHighlighter, CodeDiff...
├── examples/                # Thư mục riêng chứa mọi ví dụ hoàn chỉnh (DefiniteIntegral, bài thuyết trình...)
│   ├── DefiniteIntegral.tsx
│   ├── ProbabilityStatisticsPresentation.tsx
│   └── index.ts
├── showcase/                # Dữ liệu demo, ví dụ cách dùng & UI phụ trợ cho Web App
├── App.tsx                  # Web App Showcase hiển thị các thư viện, component, ví dụ và cách sử dụng
├── Root.tsx                 # Remotion Root đăng ký các Composition từ src/examples/
└── index.ts                 # Remotion entry point (registerRoot)
```

### Quy tắc phụ thuộc giữa các thư viện
- Các thư viện chuyên biệt (`general`, `math`, `physics`, `chemistry`, `charts`, `code`, ...) **chỉ được import từ `@lib/core`** (qua workspace package / alias `@lib/*`, kèm `package.json` riêng trong mỗi `src/libs/<library>/`).
- **Tuyệt đối không import chéo** giữa các thư viện domain (ví dụ `physics` không import từ `math`). Nếu có logic toán/SVG dùng chung, đưa xuống `src/libs/core/geometry.ts`.
- **Các ví dụ trong `src/examples/`** chỉ được lắp ghép từ các thư viện nội bộ (`@lib/core`, `@lib/general`, `@lib/math`, `@lib/physics`, `@lib/chemistry`, `@lib/charts`, `@lib/code`) và `remotion`, không phụ thuộc thư viện UI/đồ họa bên ngoài.

---

## 2. Quy tắc Web App Showcase & Cập nhật liên tục

Web App (`src/App.tsx` + `src/showcase/`) là giao diện chính để **trình diễn trực quan từng component và từng ví dụ hoàn chỉnh (`src/examples/`) bằng `@remotion/player` kèm hướng dẫn cách sử dụng**.

### Quy tắc điều hướng Sidebar (UX)
- **Thanh trái (sidebar) cuộn độc lập**: Trên màn hình desktop, sidebar có chiều cao cố định theo viewport (`h-screen sticky top-0`) và vùng danh sách có thể cuộn mượt (`overflow-y-auto`) độc lập với khung preview bên phải.
- **Mặc định các mục của sidebar trái đóng**: Khi khởi tạo giao diện Showcase, tất cả các mục lớn (nhóm thư viện, `Examples`) và các mục con bên trong **bắt buộc ở trạng thái đóng mặc định** (`false`, `aria-expanded={false}`) để giữ danh sách điều hướng gọn nhẹ. Khi người dùng nhập từ khóa tìm kiếm, các mục lớn và mục con có kết quả khớp tự động mở ra.
- **Tách mục lớn thành các mục con theo chức năng, nhiệm vụ**: Mỗi mục lớn (thư viện hoặc nhóm `Examples`) có nút đóng/mở riêng kèm `aria-expanded`, đồng thời **bắt buộc phân tách bên trong thành các mục con theo chức năng, nhiệm vụ chuyên môn** (cũng có thể đóng/mở độc lập hoặc gom nhóm rõ ràng; ví dụ `core` tách thành *Runtime, Theme & Điều khiển Timeline*, *Sân khấu, Safe-Zone & Vật liệu Kính*, *Văn bản Khoa học, Chữ Động & Số liệu*, *Chuyển động Bộc lộ & Nhấn tại chỗ*, *Điều phối Chuỗi, Morph & Vector SVG*, *Điều hướng Chú ý & Chú thích*, *Camera Không gian 2.5D & Thời gian*, *Phông nền Sinh động & Khí quyển Khung*; `math` tách thành *Giải tích & Hàm số*, *Hình học 2D*, *Không gian Oxyz & 3D*, *Đại số, Tổ hợp & Bảng xét dấu*, tương tự với `physics`, `chemistry`, `charts`, `code` và `examples`).

### Quy tắc thư mục `examples` & Cập nhật liên tục (Continuous Update Rule)
- **Mọi ví dụ nằm ở thư mục `src/examples/`**: Bất kỳ video mẫu hoặc bài thuyết trình hoàn chỉnh nào (kể cả `DefiniteIntegral` ban đầu) đều được tính là ví dụ và phải đặt trong `src/examples/`.
- **Example luôn được cập nhật và hiển thị ở Web App ứng dụng**: Ngay sau khi thêm mới hoặc chỉnh sửa bất kỳ component trong `src/libs/*` hay ví dụ trong `src/examples/*`, **BẮT BUỘC phải cập nhật đồng bộ Web App trước khi kết thúc tác vụ**:

1. **Đăng ký vào Showcase**: Thêm/cập nhật component vào đúng nhóm thư viện (`core`, `math`, `physics`, ...) hoặc thêm/cập nhật ví dụ vào nhóm `Examples` (`libraryId: 'examples'`, `packageName: 'src/examples'`), đồng thời đăng ký `<Composition>` tương ứng trong `src/Root.tsx`.
2. **Demo chạy trực tiếp**: Tạo scene minh họa cho component hoặc gắn trực tiếp composition ví dụ chạy trong `@remotion/player` (đúng `durationInFrames`, `fps`, `compositionWidth`, `compositionHeight`).
3. **Hướng dẫn cách sử dụng**: Hiển thị rõ:
   - Tên component / ví dụ, mô tả ngắn gọn và đường dẫn tệp chứa nó (`src/libs/...` hoặc `src/examples/...`).
   - Bảng/danh sách props chính (hoặc cấu trúc cảnh / thông số composition đối với ví dụ).
   - Đoạn code mẫu (usage snippet) có thể copy và chạy trực tiếp.

---

## 3. Quy chuẩn kỹ thuật cho Component trong `src/libs/*`

Mọi component nằm trong `src/libs/*` phải tuân thủ đầy đủ thiết kế trong `docs/design/components/`:

- **Inline style & Inline SVG thuần**: Sử dụng `React.CSSProperties` tĩnh và inline `<svg>`. Không tự viết file `.css` ngoài hay class Tailwind bên trong `src/libs/*` (stylesheet KaTeX được tách riêng tại `@lib/core/katex.css` để ứng dụng tiêu thụ chủ động import một lần ở entry root thay vì side-effect trong `Latex.tsx`; Tailwind chỉ dùng cho vỏ UI của Web App Showcase ở `src/App.tsx` và `src/showcase/*`).
- **Theming động qua `useVideoTheme()`**: Mọi màu sắc, surface, border và font chữ mặc định phải đọc từ `useVideoTheme()` (cung cấp bởi `<VideoThemeProvider>` với preset `DARK_THEME` / `LIGHT_THEME`), không hardcode màu tĩnh bên trong component.
- **Chuẩn hiển thị ký hiệu Toán/Lý/Hóa bằng LaTeX**: Mọi biểu thức, ký hiệu, công thức, biến số, chỉ số trên/dưới, phân số, tích phân, vector hay đơn vị khoa học **bắt buộc viết dưới dạng chuỗi LaTeX chuẩn** (ví dụ `\int_0^2 x^2 \, dx = \frac{8}{3}`, `f(x) = x^2`, `\vec{u} = (3, 1)`) và render qua component `<Latex />` của `src/libs/core/` (dùng `katex` với `trust: false`). Tuyệt đối không dùng ký tự Unicode chắp vá như `∫₀²`, `x²`, `8/3` để thay thế công thức toán học. Với nhãn nằm trong `<svg>`, bọc `<Latex />` trong `<foreignObject>` để đồng bộ font LaTeX.
- **Frame tương đối (`0`-based) & Tương thích Web tĩnh**: Mọi component trong `src/libs/*` bắt buộc dùng `useSafeFrame()` và `useSafeVideoConfig()` từ `@lib/core` thay vì gọi trực tiếp `useCurrentFrame()` / `useVideoConfig()` của `remotion`. Khi chạy trong `<Composition>`/`<Player>`, hook theo dõi timeline Remotion chuẩn; khi nhúng vào ứng dụng React thông thường (Next.js/Vite/MDX) ngoài Remotion, hook tự fallback an toàn sang `<StaticFrameProvider>` hoặc trạng thái tĩnh mặc định (`frame = 120`, `1920×1080`, `30fps`).
- **Deterministic tuyệt đối**: Cấm `Math.random()`, `Date.now()`, CSS animation/transition. Nếu cần ngẫu nhiên, dùng `random(seed)` của Remotion.
- **Tách riêng mỗi file**: Mỗi component là một file `.tsx` riêng với interface props được export rõ ràng.

---

## 4. Nguyên lý, Quy tắc Cú pháp & Chuẩn Code Thống nhất cho Component

Mọi component mới và mọi đợt chuẩn hóa component hiện có trong `src/libs/*` phải tuân thủ đồng bộ các nguyên lý và quy ước cú pháp dưới đây:

### 4.1. Nguyên lý Kiến trúc Cốt lõi
1. **Pure Function of Frame (`f(frame, props)`) — Seek-Safe tuyệt đối:** Mọi trạng thái chuyển động hoặc vật lý phải tính bằng công thức đóng từ `frame` hiện tại (tương đối `0`-based). Cấm tích lũy state qua `useRef`/`useState` theo từng frame; cấm `Math.random()`, `Date.now()`, `requestAnimationFrame`, CSS `@keyframes` và CSS `transition`.
2. **Tương thích kép Remotion & Static React:** Luôn dùng `useSafeFrame()`, `useSafeVideoConfig()` hoặc `useMotionProgress()` từ `@lib/core`. Mọi animation phải xử lý an toàn chế độ nhúng tĩnh ngoài Remotion (`isStatic && !hasExplicitFrame` thông qua `staticBehavior`: `'final' | 'rest' | 'disabled'`).
3. **Theme-First (Không hardcode màu UI):** Màu nền, chữ, viền, lưới, trục, bóng kính và bảng màu series mặc định phải đọc từ `useVideoTheme()` (kể cả `theme.effects` cho hiệu ứng). Chỉ cho phép mã màu cố định khi biểu diễn đại lượng khoa học chuẩn (quang phổ bước sóng, vạch phát xạ nguyên tử, chất chỉ thị pH) và vẫn phải cho phép override qua props.
4. **Tính mở rộng & Kết hợp (Composable & Overridable):** Component cấp container/SVG gốc luôn cho phép người dùng ghi đè `style?: React.CSSProperties` (merge sau cùng `...style`) và nhãn trợ năng (`ariaLabel?: string` cho SVG thông tin, `aria-hidden="true"` cho SVG trang trí).

### 4.2. Quy tắc Cú pháp TypeScript & Export
1. **Tên file & Định nghĩa Component:**
   - Tên file `.tsx` trùng khớp chính xác với tên component export chính (`<ComponentName>.tsx`).
   - Khai báo chuẩn: `export const <ComponentName>: React.FC<<ComponentName>Props> = ({ ... }) => { ... };`.
2. **Định nghĩa & Kế thừa Props Interface:**
   - Bắt buộc export `export interface <ComponentName>Props`.
   - Component chuyển động/hiệu ứng nên kế thừa `MotionTimingProps` hoặc `BaseEffectProps` từ `@lib/core` thay vì khai báo lặp rời rạc.
   - Bổ sung JSDoc ngắn (`/** ... */`) cho các prop chính hoặc prop có đơn vị đặc thù.
3. **Barrel Export (`index.ts`) tường minh:**
   - Mọi thư viện `src/libs/<lib>/index.ts` bắt buộc dùng **named exports tường minh** cho cả runtime symbol và TypeScript types (`export {Foo} from './Foo'; export type {FooProps, ...} from './Foo';`). Tuyệt đối tránh `export * from ...` để bảo toàn tree-shaking và kiểm soát public API.

### 4.3. Quy ước Đặt tên Props Thống nhất (Canonical Naming)
- **Thời gian theo khung hình (luôn kèm hậu tố `Frames`):** `delayFrames`, `durationFrames`, `staggerFrames`, `inFrames`, `outFrames`, `totalFrames`, `stepFrames`, `transitionFrames`, `periodFrames`, `holdFrames`. Tránh đặt tên thiếu đơn vị như `drawDuration`, `overlayDuration`, `regressionDuration`; nếu nâng cấp component cũ, giữ alias cũ kèm `@deprecated` và ưu tiên `durationFrames ?? legacyProp`.
- **Thời gian vật lý thực (luôn kèm hậu tố `Sec`):** dùng thống nhất `...Sec` (ví dụ `periodSec`, `maxTimeSec`), tránh trộn lẫn `...Seconds` / không hậu tố.
- **Mốc kích hoạt (Keyframe / Timeline Step):** dùng `startFrame` cho mảng bước tuần tự (`walkthroughSteps`, `terminalLines`, `activeSteps`), `atFrame` cho điểm keyframe hiệu ứng (`SpotlightTarget`), `delayFrames` cho độ trễ cấp component.
- **Màu sắc & Nét vẽ:** dùng `color` (màu chính), `accentColor` (màu nhấn), `backgroundColor` (nền), `stroke` / `fill` / `strokeWidth` (primitive hình học SVG).
- **Biểu thức Toán/Lý/Hóa:** dùng `latex` cho prop chính và hậu tố `...Latex` cho nhãn phụ (`labelLatex`, `outputLatex`, `nameLatex`).
- **Tài nguyên SVG & Responsive:**
  - Mọi SVG `<mask>`, `<clipPath>`, `<filter>`, `<pattern>`, `<linearGradient>`, `<marker>` bắt buộc tạo ID bằng `useId().replace(/:/g, '')` (hoặc helper chuẩn hóa ID của `@lib/core`), tuyệt đối không dùng ID tĩnh hay ID thô chứa dấu `:`.
  - Mọi `<svg>` độc lập (không phải lớp overlay `inset: 0`) cần khai báo `viewBox` chuẩn và `style={{display: 'block', maxWidth: '100%', height: 'auto', ...style}}`.
  - Mọi phép gọi `interpolate(localFrame, [0, duration], ...)` phải bảo vệ `duration > 0` (hoặc dùng `useMotionProgress()`), và ẩn nét SVG khi `progress <= 0.002` để tránh đọng chấm `strokeLinecap="round"` tại frame 0.

---

## 5. Quy trình chuẩn khi thêm hoặc sửa Component / Example (Checklist)

1. Đọc spec tương ứng trong `docs/design/components/` (cập nhật file `.md` trước nếu bổ sung component hoặc thư viện mới).
2. Viết component tại `src/libs/<library>/<ComponentName>.tsx` tuân thủ Mục 3 & Mục 4 và export tường minh qua `src/libs/<library>/index.ts`; hoặc viết ví dụ hoàn chỉnh tại `src/examples/<ExampleName>.tsx`, export qua `src/examples/index.ts` và đăng ký trong `src/Root.tsx`.
3. Cập nhật ngay Web App Showcase (`src/showcase/registry.tsx` và `src/App.tsx`) với preview `@remotion/player`, mô tả thông số/props và code mẫu sử dụng.
4. Chạy kiểm tra contract (`npm test`), biên dịch thư viện (`npm run build:libs`), TypeScript (`npm run lint`) và build (`npm run build`) thành công trước khi hoàn tất.
