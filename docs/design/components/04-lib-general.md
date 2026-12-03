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
- **Props**: `title: string`, `subtitle?: string`, `align?: 'center' | 'left'`, `fadeOutEndFrames?: number`.
- **Cơ chế**: Dùng `Fade` + `SpringSlide` từ `@lib/core`. Tự scale cỡ chữ theo `width` từ `useVideoConfig()` (ví dụ `titleSize = Math.round(width * 0.05)`).

### 2. `SplitFrame`
- **Props**: `left: React.ReactNode`, `right: React.ReactNode`, `ratio?: [number, number]` (mặc định `[1.3, 1]`), `gap?: number`, `padding?: number`.
- **Cơ chế**:
  - Dùng `flexDirection: width >= height ? 'row' : 'column'` để tự chuyển từ bố cục ngang (`1920×1080`) sang dọc (`1080×1920`) mà không cần sửa code scene.

### 3. `CalloutBox`
- **Props**: `label?: string`, `children: React.ReactNode`, `accentColor?: string`, `delayFrames?: number`.
- **Cơ chế**: Khung inline style với viền trái nổi bật (`borderLeft: 4px solid ...`), nền bán trong suốt tĩnh, xuất hiện bằng `ClipWipe` hoặc `Fade`.

### 4. `LowerThird`
- **Props**: `heading: string`, `subheading?: string`, `position?: 'bottom-left' | 'bottom-right'`.
- **Cơ chế**: Đặt cố định ở góc dưới an toàn (`bottom: height * 0.08`, `left: width * 0.05`), trượt ngang nhẹ vào rồi giữ nguyên hoặc fade out cuối `<Sequence>`.
