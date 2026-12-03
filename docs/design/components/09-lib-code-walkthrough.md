# 09. Thư viện Code Walkthrough — `@lib/code`

Thư viện phục vụ video giải thích mã nguồn, tutorial kỹ thuật và so sánh refactor với **inline style + inline SVG thuần**, đảm bảo tính nhất quán tuyệt đối từng pixel giữa các frame.

## Danh sách file đề xuất trong code

```text
src/libs/code/
├── CodeWindow.tsx         # Khung cửa sổ code, tiêu đề file, đánh số dòng cố định
├── CodeReveal.tsx         # Hiện code theo dòng hoặc gõ từng ký tự deterministic
├── LineHighlighter.tsx    # Dim dòng nền + trượt thanh focus đến dải dòng mục tiêu
├── CodeAnnotation.tsx     # Mũi tên SVG + ghi chú trỏ chính xác vào dòng code
└── CodeDiff.tsx           # Chuyển cảnh thêm/xóa dòng giữa phiên bản cũ và mới
```

## Nguyên tắc thiết kế riêng cho Code Video

- **Chiều cao dòng cố định (`LINE_HEIGHT`)**: Mọi tính toán vị trí thanh highlight và mũi tên chú thích đều dựa trên công thức:
  `y = paddingTop + (lineNumber - 1) * lineHeight`
  Nhờ đó không cần đo DOM (`getBoundingClientRect`), render deterministic 100%.
- **Pre-tokenized data (tùy chọn)**: Để tránh phụ thuộc CSS ngoài của highlighter, nhận mảng dòng đã tách token `Array<{tokens: Array<{text: string; color: string}>}>` hoặc chuỗi thuần với màu token tĩnh từ `@lib/core/tokens`.
- **Không giật chiều cao khung**: Render sẵn chiều cao khung theo tổng số dòng mục tiêu (hoặc cố định `height`) ngay cả khi đang gõ từng dòng.

## Đặc tả Component chính

### 1. `CodeWindow`
- **Props**: `filename?: string`, `children: React.ReactNode`, `width`, `fontSize?: number` (mặc định `24`), `lineHeight?: number` (mặc định `38`), `showLineNumbers?: boolean`.
- **Cơ chế**: Khung inline style gồm thanh tiêu đề tối giản (tên file) + vùng nội dung dùng font monospace (`"JetBrains Mono", "Fira Code", monospace`).

### 2. `CodeReveal`
- **Props**: `lines: string[]`, `mode?: 'line' | 'typewriter'`, `framesPerStep?: number`, `delayFrames?: number`.
- **Cơ chế**:
  - `mode = 'line'`: Tính số dòng hiện ra `visibleLines = Math.floor(localFrame / framesPerStep)`.
  - `mode = 'typewriter'`: Tính tổng số ký tự `charCount = Math.floor(localFrame * charsPerFrame)` rồi cắt chuỗi deterministic theo `charCount`.

### 3. `LineHighlighter`
- **Props**:
  - `lines: string[]`
  - `focusRange: [number, number]` (ví dụ `[4, 7]`)
  - `prevFocusRange?: [number, number]`
  - `transitionFrames?: number`
  - `dimOpacity?: number` (mặc định `0.32`)
- **Cơ chế**:
  - Trượt khung nền highlight bằng `spring()` từ `prevFocusRange` sang `focusRange` dựa trên `lineHeight`.
  - Các dòng nằm ngoài `focusRange` giảm `opacity` xuống `dimOpacity`.

### 4. `CodeAnnotation`
- **Props**: `targetLine: number`, `side?: 'right' | 'bottom'`, `text: string`, `lineHeight: number`, `paddingTop: number`, `accentColor?: string`.
- **Cơ chế**: Vẽ đường cong dẫn + đầu mũi tên bằng `<svg>` inline trỏ thẳng vào tâm dòng `targetLine`, kết hợp `CalloutBox` hoặc badge nhãn.

### 5. `CodeDiff`
- **Props**: `rows: Array<{type: 'unchanged' | 'removed' | 'added'; text: string}>`, `revealAddFrames?: number`.
- **Cơ chế**: Tô nền đỏ nhạt tĩnh cho `removed`, quét trái-phải hoặc trượt vào màu xanh lá nhạt cho `added`.

## Checklist debug riêng cho `@lib/code`
- **Thanh highlight lệch nửa dòng**: Kiểm tra `lineHeight` truyền vào `LineHighlighter` có khớp chính xác với `lineHeight` CSS của từng dòng `<div>` không.
- **Chữ bị xuống dòng (wrap) làm hỏng tính toán `y`**: Luôn đặt `whiteSpace: 'pre'` và chỉnh `fontSize` vừa với chiều rộng khung (đặc biệt ở khung dọc `1080×1920`).
- **Số dòng bị xê dịch khi qua dòng 10**: Đặt `minWidth` cố định và `textAlign: 'right'` cho cột số dòng.
