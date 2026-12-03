# 01. Core Contract — Quy ước chung cho mọi thư viện

Mọi thư viện component dù thuộc miền Toán/Khoa học hay Đa mục đích đều phải tuân thủ cùng một bộ hợp đồng (contract) dưới đây để ghép nối mượt mà và debug nhanh.

## 1. Timeline Contract (Frame tương đối)

Component **không được biết mình đứng ở giây thứ mấy của video tổng**.

- Bên trong component chỉ đọc `const frame = useCurrentFrame();` và xem `frame === 0` là thời điểm component bắt đầu xuất hiện.
- Việc đặt component tại frame nào trên timeline do Composition cha quyết định bằng `<Sequence from={...} durationInFrames={...}>` hoặc `<Series>`.
- Nếu cần trì hoãn nhẹ bên trong component, chỉ dùng prop `delayFrames = 0` và tính `const localFrame = Math.max(0, frame - delayFrames);`.

```tsx
// Chuẩn: tự chạy từ frame 0
export interface MotionTimingProps {
  delayFrames?: number;
  durationFrames?: number;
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

Mọi thư viện dùng chung một bộ token chuẩn (có thể override qua prop `theme` hoặc `ThemeContext`):

```ts
export interface VideoTheme {
  colors: {
    background: string;
    surface: string;
    textPrimary: string;
    textMuted: string;
    accent: string;
    accentSoft: string;
    grid: string;
    axis: string;
  };
  typography: {
    fontFamily: string;
    titleSize: number;
    headingSize: number;
    bodySize: number;
  };
  motion: {
    defaultDamping: number;
    defaultStiffness: number;
  };
}
```

## 5. Responsive Contract (`useVideoConfig`)

- Component cấp layout (như `TitleCard`, `SplitFrame`) phải đọc `width` và `height` từ `useVideoConfig()` thay vì hardcode `1920` / `1080`, giúp chạy được cả `16:9` lẫn `9:16`.
- Component đồ họa vector (`@lib/math`) dùng `viewBox` chuẩn cố định bên trong `<svg>` và scale theo prop `width`/`height` hoặc tỉ lệ khung hình.
