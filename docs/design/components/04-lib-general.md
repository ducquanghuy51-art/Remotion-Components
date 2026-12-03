# 04. Thư viện Đa mục đích — `@lib/general`

Thư viện phục vụ các thành phần trình bày, kể chuyện, giải thích khái niệm tổng quát (không gắn với toán học), ưu tiên **inline style thuần** và tự co giãn theo `useVideoConfig()`.

## Danh sách file đề xuất trong code

```text
src/libs/general/
├── TitleCard.tsx       # Màn hình mở đầu / chuyển chương
├── SplitFrame.tsx      # Bố cục 2 cột (trái: visual/SVG, phải: text/formula)
├── CalloutBox.tsx      # Khung nhấn mạnh ý chính / định nghĩa
├── LowerThird.tsx      # Nhãn tiêu đề phụ góc dưới màn hình
└── StepBadge.tsx       # Nhãn đánh số bước (1, 2, 3...) với spring
```

## Đặc tả Component chính

### 1. `TitleCard`
- **Props**: `title: string`, `subtitle?: string`, `align?: 'center' | 'left'`, `fadeOutEndFrames?: number`, `delaySec?: number`.
- **Cơ chế**: Dùng `Fade` + `SpringSlide` và `useStageContext().scaleFrom1080p` + `safeInsets` để tự scale cỡ chữ mượt trên cả `16:9` lẫn `9:16`.

### 2. `SplitFrame`
- **Props**: `left: React.ReactNode`, `right: React.ReactNode`, `ratio?: [number, number]` (mặc định `[1.3, 1]`), `gap?: number`, `padding?: number`, `direction?: 'row' | 'column'`, `respectSafeArea?: boolean`.
- **Cơ chế**: Đọc `useStageContext().isPortrait` để tự chuyển từ bố cục ngang (`16:9`) sang xếp dọc (`9:16`) và tùy chọn tôn trọng vùng an toàn.

### 3. `CalloutBox`
- **Props**: `label?: string`, `children: React.ReactNode`, `accentColor?: string`, `delayFrames?: number`, `delaySec?: number`.
- **Cơ chế**: Đọc `theme.layout` (`radiusMd`, `strokeBold`, `panelPadding`) và xuất hiện bằng `ClipWipe` + `Fade`.

### 4. `LowerThird`
- **Props**: `heading: string`, `subheading?: string`, `position?: 'bottom-left' | 'bottom-right'`, `delaySec?: number`.
- **Cơ chế**: Neo ở lớp `stage.zLayers.hud`, tôn trọng `stage.safeInsets` và dùng `theme.layout.radiusMd`.
