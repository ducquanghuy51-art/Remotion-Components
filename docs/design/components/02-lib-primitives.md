# 02. Thư viện Lõi — `@lib/core` (Primitives & Effects)

Thư viện này chứa các khối nền tảng (tokens, theming, timeline adapter, geometry kernel), motion primitives và hệ thống visual effects nguyên tử cho toàn bộ 6 thư viện domain.

## Cấu trúc thư mục hiện tại

```text
src/libs/core/
├── tokens.ts                         # DARK_THEME, LIGHT_THEME, ACADEMIC_PAPER_THEME, HIGH_CONTRAST_THEME, layout & MotionTimingProps
├── ThemeContext.tsx                   # VideoThemeProvider, useVideoTheme
├── TimelineContext.tsx                # StaticFrameProvider, useSafeFrame, useSafeTime, useSafeVideoConfig, resolveTimingFrames
├── RenderCapabilitiesContext.tsx      # RenderCapabilitiesProvider, useRenderCapabilities (quality, reducedMotion, staticBehavior, environment)
├── SeedContext.tsx                    # SeedProvider, useDeterministicSeed (tree-order deterministic SVG/effect seeds)
├── geometry.ts                        # Pure math/3D/physics/chemistry/statistics helpers
├── colorUtils.ts                      # parseHexRgb, parseRgbColor, toRgba, lerpRgbColor, isBrightColor, getRelativeLuminance, getContrastRatio, pickReadableTextColor
├── useSvgId.ts                        # Selector-safe SVG <defs> ID hook
├── katex.css                          # Explicit stylesheet entry (@lib/core/katex.css)
├── MathBackendContext.tsx             # MathBackendProvider, useMathBackend, KATEX_DOM_BACKEND, MathRenderBackend
├── Latex.tsx                          # Render công thức chuẩn LaTeX (<Latex>, <SvgLatex>, colorizeLatex, spokenLabel, pure-SVG backend)
├── fonts.ts                           # waitForCoreFonts, getThemeFontSpecs, useWaitForCoreFonts (headless FOUT guard)
├── Fade.tsx                           # Hiệu ứng mờ dần vào/ra theo frame hoặc giây tương đối
├── SpringSlide.tsx                    # Trượt + nảy bằng spring(), tôn trọng reducedMotion
├── ClipWipe.tsx                       # Quét hiện nội dung theo hướng (ltr/rtl/ttb/btt)
├── StageLayout.tsx                    # StageContext, STAGE_Z_LAYERS, useStageContext, showSafeGuides & AbsoluteFill wrapper
├── SafeAreaBox.tsx                    # Container tự co đệm theo broadcast/social safeInsets từ StageContext
├── timeline/
│   ├── remotionBridge.ts              # Adapter cô lập truy cập remotion.Internals an toàn theo phiên bản
│   ├── useMotionProgress.ts           # Hook tiến độ thống nhất (*Frames/*Sec + RenderCapabilities + static fallback)
│   └── index.ts
├── motion/
│   ├── ScalePop.tsx                   # Phóng to + mờ dần theo spring/easing
│   ├── StaggerGroup.tsx               # Điều phối cascade (forward/reverse/center-out) cho column/row/grid
│   └── index.ts
└── effects/
    ├── attention/
    │   ├── SpotlightMask.tsx          # Lớp phủ SVG <mask> soi sáng đa điểm trượt theo keyframes
    │   ├── HighlighterSweep.tsx       # Bút dạ quang & nét vẽ tay SVG (underline, double-underline, circle, bracket)
    │   └── PulseWave.tsx              # Sóng xung kích đồng tâm (PulseWave DOM & SvgPulseWave cho SVG)
    ├── backdrops/
    │   ├── AuroraMeshBackdrop.tsx     # Nền cực quang radial-gradient đa lớp theo quỹ đạo Lissajous
    │   ├── DotGridBackdrop.tsx        # Lưới chấm/dấu cộng SVG (<pattern>, ripple, radar sweep)
    │   ├── ParticleField.tsx          # Hệ hạt công thức đóng O(1) (dust, sparks, confetti, electrons)
    │   └── FilmGrainOverlay.tsx       # Lớp nhiễu phim SVG feTurbulence nhẹ, mặc định tĩnh
    ├── depth/
    │   └── TiltCard3D.tsx             # Thẻ nghiêng 2.5D với mặt kính glassmorphism & specular sheen động
    ├── temporal/
    │   └── MotionBlurTrail.tsx        # Dư ảnh chuyển động đa khung thời gian nhờ StaticFrameProvider lồng nhau
    └── index.ts
```

> **`geometry.ts`**: Cung cấp các hàm thuần `mapDomainToSvg(val, domain, range)`, `computePolylineLength(points)`, thống kê, giải ODE và phép chiếu 3D để `@lib/math`, `@lib/physics`, `@lib/chemistry` và `@lib/charts` dùng chung mà không import chéo lẫn nhau.

## Đặc tả từng Primitive & Effect (Gồm bổ sung P0 & P2)

### 1. `Fade`, `SpringSlide`, `ClipWipe`, `ScalePop`, `StaggerGroup` (Nhóm Motion)
- **`Fade`**: Mờ dần vào/ra có clamp `opacity` trong `[0, 1]`.
- **`SpringSlide`**: Chỉ tác động `transform: translate3d(...)`, không thay đổi layout box.
- **`ClipWipe`**: Quét hiện bằng CSS `clipPath: inset(...)` (`ltr | rtl | ttb | btt`).
- **`ScalePop`**: Kết hợp `scale(...)` + `opacity`, hỗ trợ `easing: 'spring' | 'easeOutExpo' | ...` thông qua `useMotionProgress()`.
- **`StaggerGroup`**: Bọc `React.Children` theo bố cục `column | row | grid` với thứ tự trễ `forward | reverse | center-out`.

### 2. `useMotionProgress`, `useSafeTime` & `RenderCapabilitiesProvider` (Nhóm Timeline & Ngữ cảnh Thực thi)
- **`remotionBridge.ts`**: Cô lập toàn bộ truy cập `remotion.Internals` khỏi `TimelineContext.tsx` và các component người dùng.
- **`useSafeTime()` & `resolveTimingFrames()`**: Trả về đồng thời `{ frame, seconds, fps, durationFrames, durationSec, isStatic, hasExplicitFrame }` và quy đổi thống nhất đơn vị giây (`delaySec`, `durationSec`) theo `fps` thực tế.
- **`RenderCapabilitiesProvider` & `useRenderCapabilities()`**: Điều phối tập trung `{ quality, reducedMotion, staticBehavior, environment }` (hỗ trợ override lồng nhau). Khi `reducedMotion === true`, các transition/impulse tự settle sạch và tắt dao động nền, rung lắc, motion blur ghost hoặc nhiễu hạt động.
- **`useMotionProgress()`**: Hợp nhất `useSafeFrame()`, `useSafeVideoConfig()`, `useVideoTheme()`, `useRenderCapabilities()` và các hàm easing chuẩn (`linear`, `easeInOut`, `easeOutCubic`, `easeOutExpo`, `spring`). Khi chạy ngoài Remotion mà không truyền frame tường minh qua `<StaticFrameProvider frame={...}>`, tự động tuân theo `staticBehavior` (`'final' | 'rest' | 'disabled'`).

### 3. `SpotlightMask`, `HighlighterSweep`, `PulseWave` / `SvgPulseWave` (Nhóm Attention Effects)
- **`SpotlightMask`**: Tạo ID `<mask>` và `<filter>` duy nhất bằng `useId()`, làm tối nền theo `theme.effects.spotlightBackdrop` và nội suy trượt giữa các `targets` (`px` hoặc `percent`).
- **`HighlighterSweep`**: Hỗ trợ 5 biến thể (`marker`, `underline`, `double-underline`, `circle`, `bracket`) với nét cong deterministic từ `random(seed)` của Remotion, tương thích tốt với `<Latex />`.
- **`PulseWave` & `SvgPulseWave`**: Phát sóng vòng tròn đồng tâm ở chế độ `loop` hoặc `impulse`, có thể đặt trên thẻ DOM hoặc nhúng trực tiếp vào `<CoordinatePlane>` / `<PhysicsStage>`.

### 4. `AuroraMeshBackdrop`, `DotGridBackdrop`, `ParticleField`, `FilmGrainOverlay` (Nhóm Generative Backdrops)
- **`AuroraMeshBackdrop`**: Quầng sáng radial-gradient chuyển động Lissajous, tự điều chỉnh độ đục phù hợp cả `DARK_THEME` và `LIGHT_THEME`, không dùng CSS blur nặng.
- **`DotGridBackdrop`**: Chế độ `pattern` (1 `<pattern>` duy nhất), `ripple` (sóng lan tỏa từ tâm) và `radar` (dải quét ngang).
- **`ParticleField`**: Quỹ đạo công thức đóng seek-safe hoàn toàn theo `frame` cho 4 preset (`dust`, `sparks`, `confetti`, `electrons`), có giới hạn hạt theo `quality`.
- **`FilmGrainOverlay`**: Lớp texture hạt phim qua `<feTurbulence>` dùng `useId()`, mặc định `animated={false}` để tối ưu bitrate nén video.

### 5. `TiltCard3D` & `MotionBlurTrail` (Nhóm Depth & Temporal Echo)
- **`TiltCard3D`**: Thẻ 2.5D (`perspective`, `rotateX`, `rotateY`) với chế độ `float` / `entrance`, nền kính `glassBg` và vệt phản chiếu ánh sáng đồng bộ theo góc nghiêng.
- **`MotionBlurTrail`**: Nhân bản các khung hình quá khứ `currentFrame - k * stepFrames` qua `<StaticFrameProvider>` lồng nhau để tạo dư ảnh hoạt nghiệm cho bất kỳ animation `@lib/*` nào.

### 6. `StageLayout`, `useStageContext`, `SafeAreaBox` & `SeedProvider` (`Giai đoạn F2`)
- **`StageLayout` & `useStageContext()`**: Cung cấp ngữ cảnh kích thước, `orientation` (`landscape | portrait | square`), `scaleFrom1080p`, chuẩn tầng `STAGE_Z_LAYERS`, và `safeInsets` cho `'none' | 'broadcast-action' | 'broadcast-title' | 'social-vertical'` kèm `showSafeGuides`.
- **`SafeAreaBox`**: Bọc nội dung tiền cảnh để tránh mép cắt TV/giao diện Shorts/TikTok/Reels.
- **`SeedProvider` & `useDeterministicSeed()`**: Phân tách seed tự động theo phân cấp cây React khi nhiều `ParticleField`, `AuroraMeshBackdrop`, `FilmGrainOverlay`, hoặc `HighlighterSweep` dùng chung trang.

### 7. `MathBackendProvider`, `colorizeLatex`, `waitForCoreFonts` & Sub-Timeline (`Giai đoạn F3`)
- **`colorizeLatex(latex, tokenColors, theme)` & `colorMap`**: Tô màu từng hạng tử trong công thức đồng bộ với `theme.colors.seriesPalette` qua `\textcolor` (an toàn `trust: false`).
- **`MathBackendProvider` & `MathRenderBackend`**: Giao diện trừu tượng mặc định dùng `KATEX_DOM_BACKEND` và hỗ trợ backend vector thuần (`supportsPureSvg: true`) giúp `<SvgLatex>` xuất SVG không cần `<foreignObject>`.
- **`waitForCoreFonts()` & `useWaitForCoreFonts()`**: Đảm bảo sẵn sàng font KaTeX + tiếng Việt trên Linux headless / Lambda để không xảy ra FOUT ở frame đầu tiên.
- **`StaticFrameProvider` Sub-Timeline (`offsetFrames`, `playbackRate`, `loopFrames`)**: Hỗ trợ dịch thời gian, tua chậm/nhanh và lặp vòng cục bộ trong cả React tĩnh lẫn Remotion `<Player>`.


