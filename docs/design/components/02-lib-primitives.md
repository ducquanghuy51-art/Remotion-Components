# 02. Thư viện Lõi — `@lib/core` (Primitives)

Thư viện này chỉ chứa các khối chuyển động và bố cục nguyên tử, không chứa nghiệp vụ Toán học hay UI phức tạp.

## Danh sách file đề xuất trong code

```text
src/libs/core/
├── tokens.ts           # VideoTheme mặc định + spring presets
├── geometry.ts         # Pure SVG helpers: mapDomainToSvg, computePolylineLength
├── Latex.tsx           # Render công thức & ký hiệu chuẩn LaTeX qua KaTeX (hỗ trợ cả SVG foreignObject)
├── Fade.tsx            # Hiệu ứng mờ dần vào/ra theo frame tương đối
├── SpringSlide.tsx     # Trượt + nảy bằng spring()
├── ClipWipe.tsx        # Quét hiện nội dung theo hướng (left-to-right, top-to-bottom)
└── StageLayout.tsx     # Wrapper AbsoluteFill chuẩn hóa padding & nền
```

> **`geometry.ts`**: Cung cấp các hàm thuần `mapDomainToSvg(val, domain, range)` và `computePolylineLength(points)` để `@lib/math`, `@lib/physics` và `@lib/charts` dùng chung mà không import chéo lẫn nhau.

## Đặc tả từng Primitive

### 1. `Fade`
Bọc bất kỳ element nào để fade-in (và tùy chọn fade-out ở cuối `Sequence`).

```ts
export interface FadeProps {
  children: React.ReactNode;
  inFrames?: number;          // Mặc định: 15
  outFrames?: number;         // Nếu > 0 và có totalFrames thì tự fade out cuối đoạn
  totalFrames?: number;
  delayFrames?: number;
  style?: React.CSSProperties;
}
```

- **Lưu ý debug**: Dùng `extrapolateLeft: 'clamp'` và `extrapolateRight: 'clamp'` để `opacity` không bao giờ vượt ngoài `[0, 1]`.

### 2. `SpringSlide`
Chuyển động tịnh tiến mượt bằng `spring()` của Remotion.

```ts
export interface SpringSlideProps {
  children: React.ReactNode;
  fromX?: number;
  fromY?: number;
  delayFrames?: number;
  damping?: number;
  stiffness?: number;
  style?: React.CSSProperties;
}
```

- **Nguyên tắc**: Chỉ tác động `transform: translate3d(...)`, không thay đổi `width`/`height` hay `margin` để tránh giật layout.

### 3. `ClipWipe`
Quét hiện nội dung bằng CSS `clipPath: inset(...)` (cho HTML) hoặc SVG `<clipPath>` (cho SVG).

```ts
export interface ClipWipeProps {
  children: React.ReactNode;
  direction?: 'ltr' | 'rtl' | 'ttb' | 'btt';
  durationFrames?: number;    // Mặc định: 30
  delayFrames?: number;
}
```

### 4. `StageLayout`
Đảm bảo nền, font chữ mặc định và vùng an toàn (safe-area) đồng bộ cho mọi scene.

```ts
export interface StageLayoutProps {
  children: React.ReactNode;
  backgroundColor?: string;
  padding?: number;
  align?: 'center' | 'start';
}
```
