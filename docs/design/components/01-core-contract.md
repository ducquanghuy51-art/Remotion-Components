# 01. Core Contract — Quy ước chung cho mọi thư viện

Mọi thư viện component dù thuộc miền Toán/Khoa học hay Đa mục đích đều phải tuân thủ cùng một bộ hợp đồng (contract) dưới đây để ghép nối mượt mà và debug nhanh.

## 1. Timeline Contract (Frame tương đối & Đơn vị kép FPS-Independent)

Component **không được biết mình đứng ở giây thứ mấy của video tổng**.

- Bên trong component dùng `useSafeFrame()`, `useSafeTime()`, và `useSafeVideoConfig()` từ `@lib/core` (được cô lập khỏi `remotion.Internals` thông qua `src/libs/core/timeline/remotionBridge.ts`) để tương thích cả `<Composition>` / `<Player>` lẫn Web App tĩnh (`<StaticFrameProvider>`).
- Việc đặt component tại frame nào trên timeline do Composition cha quyết định bằng `<Sequence from={...} durationInFrames={...}>` hoặc `<Series>`.
- Hỗ trợ **đơn vị kép (`*Frames` ưu tiên tường minh + `*Sec` độc lập FPS)** thông qua `resolveTimingFrames({ frames, seconds, fps, fallbackFrames })`: nếu composition chạy 30fps hoặc 60fps, cùng một `durationSec={1}` giữ nguyên thời lượng thực `1.0s`.

```tsx
// Chuẩn: hỗ trợ cả frame lẫn giây độc lập FPS
export interface MotionTimingProps {
  delayFrames?: number;
  durationFrames?: number;
  /** Delay in seconds (converted via active `fps` when `delayFrames` is omitted). */
  delaySec?: number;
  /** Duration in seconds (converted via active `fps` when `durationFrames` is omitted). */
  durationSec?: number;
}
```

## 2. Deterministic & Purity Contract

- **Cấm `Math.random()`**: Nếu cần ngẫu nhiên (hạt, nhiễu, vị trí), phải dùng `random(seed)` của Remotion với `seed` cố định truyền từ props.
- **Cấm `Date.now()` / timer / CSS animation**: Không dùng `@keyframes`, `transition`, hoặc `requestAnimationFrame`. Mọi giá trị biến thiên theo thời gian phải tính từ `interpolate()` hoặc `spring()`.
- **Precompute ngoài render hoặc trong `useMemo`**: Các tập điểm SVG tĩnh (như polyline đường cong) tính trước một lần theo props, không lặp tính thừa nếu props không đổi.

## 3. Inline Style, Inline SVG & LaTeX Contract

- **Static base styles**: Khai báo object `React.CSSProperties` tĩnh ở ngoài component cho các thuộc tính không đổi theo frame (màu nền, font, layout).
- **Dynamic styles tách riêng**: Chỉ merge các thuộc tính biến thiên theo frame (`opacity`, `transform`, `strokeDashoffset`, `width`) tại chỗ render.
- **Chuẩn hiển thị LaTeX (`<Latex />`)**: Mọi ký hiệu toán học, biến số, phân số, tích phân, vector, chỉ số và đơn vị khoa học phải dùng chuỗi LaTeX chuẩn render qua `<Latex />` (KaTeX `trust: false` + `katex/dist/katex.min.css`), không ghép Unicode thủ công (`∫₀²`, `x²`). Nhãn toán học trong SVG render bằng `<Latex />` bên trong `<foreignObject>`.
- **Mặc định an toàn cho `AbsoluteFill`**: Vì `AbsoluteFill` đặt `position: absolute; inset: 0; display: flex; flexDirection: column;`, mọi component gốc đặt trực tiếp trong `<Sequence>` nên ghi rõ `flexDirection`, `justifyContent`, `alignItems` nếu cần căn chỉnh.

```tsx
// Ví dụ tách static vs dynamic style
const baseTextStyle: React.CSSProperties = {
  fontSize: 72,
  fontWeight: 700,
  color: '#f8fafc',
  margin: 0,
};

// Trong render:
<h1 style={{...baseTextStyle, opacity, transform: `translateY(${y}px)`}} />
```

## 4. Theme & Token Contract (`@lib/core/tokens`)

Mọi thư viện dùng chung một bộ token chuẩn (có thể override qua prop `theme` hoặc `<VideoThemeProvider>`), đi kèm 4 preset sẵn có: `DARK_THEME`, `LIGHT_THEME`, `ACADEMIC_PAPER_THEME`, `HIGH_CONTRAST_THEME`.

```ts
export interface VideoTheme {
  mode: 'dark' | 'light';
  colors: {
    background: string;
    surface: string;
    textPrimary: string;
    textSecondary: string;
    textMuted: string;
    textOnAccent: string;
    accent: string;
    accentSoft: string;
    grid: string;
    axis: string;
    seriesPalette: string[];
  };
  typography: {
    fontFamily: string;
    monoFamily: string;
    titleSize: number;
    headingSize: number;
    subtitleSize: number;
    bodySize: number;
    labelSize: number;
    captionSize: number;
    codeSize: number;
    lineHeightRatio: number;
    mathScale?: number;
  };
  layout: {
    radiusSm: number;
    radiusMd: number;
    radiusLg: number;
    strokeThin: number;
    strokeBase: number;
    strokeBold: number;
    panelPadding: number;
  };
  motion: {
    defaultDamping: number;
    defaultStiffness: number;
  };
}
```

### Tùy biến & Tải Font Bất Kỳ (Không FOUT khi render Video / SSR)

- **Cân chỉnh tỷ lệ công thức toán (`inlineScale` & `mathScale`)**: Mặc định KaTeX nhân cỡ chữ lên `1.21em`. Component `<Latex>` tự động áp dụng `inlineScale = 0.85` khi `!displayMode` (và hỗ trợ `fontSize="inherit"`) để công thức inline khớp chiều cao văn bản xung quanh, đồng thời nhân theo `theme.typography.mathScale` (mặc định `1`).
- **Đồng bộ tiếng Việt trong `\text{...}`**: Biến CSS `--remotion-ui-font` do `<Latex>` gắn tự động giúp `@lib/core/katex.css` đồng bộ font chữ tiếng Việt bên trong `\text{...}` theo `theme.typography.fontFamily`. Tuy vậy, nên tách riêng văn bản giải thích tiếng Việt ra HTML/SVG `<text>` và chỉ dùng KaTeX cho ký hiệu toán học.
- **Tích hợp trong Remotion Video (tránh FOUT với `@remotion/google-fonts`)**:

```tsx
import {loadFont as loadBeVietnam} from '@remotion/google-fonts/BeVietnamPro';
import {loadFont as loadJetBrains} from '@remotion/google-fonts/JetBrainsMono';
import {VideoThemeProvider, DARK_THEME} from '@lib/core';
import '@lib/core/katex.css';

const {fontFamily: uiFont} = loadBeVietnam('normal', {weights: ['400', '500', '600', '700'], subsets: ['vietnamese']});
const {fontFamily: monoFont} = loadJetBrains('normal', {weights: ['400', '500', '600', '700'], subsets: ['vietnamese']});

export const AppVideo = () => (
  <VideoThemeProvider
    theme={{
      ...DARK_THEME,
      typography: {
        fontFamily: uiFont,
        monoFamily: monoFont,
        mathScale: 1,
      },
    }}
  >
    {/* Các Composition sử dụng @lib/* */}
  </VideoThemeProvider>
);
```

- **Tích hợp trong Next.js / Web (`next/font`)**:

```tsx
import {Be_Vietnam_Pro, JetBrains_Mono} from 'next/font/google';
import '@lib/core/katex.css';
import {LIGHT_THEME, StaticFrameProvider, VideoThemeProvider} from '@lib/core';

const uiFont = Be_Vietnam_Pro({subsets: ['vietnamese'], weight: ['400', '500', '600', '700']});
const monoFont = JetBrains_Mono({subsets: ['vietnamese'], weight: ['400', '500', '600', '700']});

export function MathWidget({children}: {children: React.ReactNode}) {
  return (
    <VideoThemeProvider
      theme={{
        ...LIGHT_THEME,
        typography: {
          fontFamily: uiFont.style.fontFamily,
          monoFamily: monoFont.style.fontFamily,
          bodySize: 24,
          mathScale: 0.95,
        },
      }}
    >
      <StaticFrameProvider frame={120}>{children}</StaticFrameProvider>
    </VideoThemeProvider>
  );
}
```

## 5. Responsive Stage, Safe Zones & Seed Contract (`StageContext` & `SeedContext`)

- **`useStageContext()` & `<StageLayout>`**: Cung cấp `{ width, height, aspectRatio, orientation: 'landscape' | 'portrait' | 'square', isPortrait, scaleFrom1080p, safeArea, safeInsets, zLayers }` (`STAGE_Z_LAYERS`). Hỗ trợ preset `'none' | 'broadcast-action' | 'broadcast-title' | 'social-vertical'` và tùy chọn `showSafeGuides` khi căn chỉnh bài giảng đa tỷ lệ (`16:9`, `9:16`, `1:1`).
- **`<SafeAreaBox>`**: Tự động áp dụng `safeInsets` từ `StageContext` (hoặc override `safeArea`) cho vùng nội dung tiền cảnh mà vẫn giữ các backdrop phía sau tràn viền.
- **Component bố cục (`SplitFrame`, `TitleCard`, `LowerThird`)**: Đọc `useStageContext()` để tự chuyển từ hàng ngang sang xếp dọc trên `9:16` (`isPortrait`) và tôn trọng vùng an toàn.
- **`<SeedProvider>` & `useDeterministicSeed()`**: Tạo hạt giống phân cấp kết hợp `useSvgId()`, đảm bảo hai `ParticleField` hoặc `HighlighterSweep` cùng cảnh luôn khác nhau nhưng hoàn toàn xác định 100%.

## 6. Render Capabilities & Color Contrast Contract (`Giai đoạn F1`)

- **Ngữ cảnh Năng lực Kết xuất (`RenderCapabilitiesProvider` & `useRenderCapabilities()`)**: Cho phép cấu hình tập trung `{ quality: 'fast' | 'balanced' | 'high', reducedMotion: boolean, staticBehavior: 'final' | 'rest' | 'disabled', environment: 'remotion' | 'player' | 'static' }` ở gốc hoặc lồng từng phân cảnh.
  - Khi `reducedMotion === true`, `useMotionProgress()`, các motion primitives (`Fade`, `SpringSlide`, `ClipWipe`, `ScalePop`, `StaggerGroup`) và hiệu ứng (`ParticleField`, `FilmGrainOverlay`, `MotionBlurTrail`, `TiltCard3D`, `PulseWave`, `AuroraMeshBackdrop`, `DotGridBackdrop`, `SpotlightMask`, `HighlighterSweep`) tự động bỏ qua dao động/blur/echo và settle rõ ràng ở trạng thái đọc.
- **Kiểm chuẩn Tương phản WCAG 2.1 (`colorUtils.ts`)**: Cung cấp `parseRgbColor(color)`, `getRelativeLuminance(color)`, `getContrastRatio(fg, bg)` và `pickReadableTextColor(bg, lightText, darkText)` theo chuẩn tuyến tính sRGB WCAG 2.1.

## 7. Scientific Math Backend, Headless Font Guard & Sub-Timeline Contract (`Giai đoạn F3`)

- **Tô màu hạng tử đồng bộ Theme (`colorizeLatex` & `colorMap`)**: Helper `colorizeLatex(latex, tokenColors, theme)` và prop `colorMap` trên `<Latex>` / `<SvgLatex>` cho phép tô màu từng biến số/hạng tử bằng `\textcolor{...}{...}` hoàn toàn an toàn với KaTeX `trust: false`, nhận trực tiếp mã màu hoặc chỉ số `seriesPalette` (`0`, `1`, `'series:2'`, `'accent'`, `'success'`, `'warning'`, `'danger'`).
- **Tiếp cận cho Công thức (`spokenLabel` & `aria-label`)**: Cả `<Latex>` (`role="math"`) lẫn `<SvgLatex>` (`role="img"`) đều hỗ trợ `spokenLabel?: string` và tự gắn `aria-label={spokenLabel ?? latex}` cho trình đọc màn hình.
- **Kiến trúc Đa Backend Toán học (`MathRenderBackend` & `<MathBackendProvider>`)**: Mặc định dùng `KATEX_DOM_BACKEND`, đồng thời cho phép ứng dụng tiêu thụ cắm plugin backend SVG thuần (`supportsPureSvg: true`, ví dụ MathJax SVG hoặc Typst WASM) để `<SvgLatex>` dựng vector thuần không chứa `<foreignObject>`.
- **Chống FOUT Headless (`waitForCoreFonts()` & `useWaitForCoreFonts()`)**: Xác nhận tải đủ font KaTeX + font tiếng Việt theo `VideoTheme` trước khi chụp frame 0 (tự kết nối `delayRender`/`continueRender` trong Remotion và an toàn tuyệt đối khi chạy SSR/Node).
- **Sub-Timeline độc lập (`offsetFrames`, `playbackRate`, `loopFrames`)**: `<StaticFrameProvider>` và hàm thuần `computeSubTimelineFrame()` hỗ trợ dịch mốc, tua chậm/nhanh và lặp vòng ngay cả ngoài `<Sequence>` của Remotion, vẫn bảo toàn ghost frames độc lập cho `<MotionBlurTrail>`.

