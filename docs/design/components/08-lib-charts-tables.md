# 08. Thư viện Bảng biểu & Biểu đồ — `@lib/charts`

Thư viện trực quan hóa dữ liệu gồm **bảng số liệu (tables)** và **biểu đồ (charts)** với **inline style + inline SVG thuần**, ưu tiên rõ ràng ở độ phân giải video (`1920×1080` và `1080×1920`).

## Danh sách file đề xuất trong code

```text
src/libs/charts/
├── DataTable.tsx          # Bảng dữ liệu stagger từng dòng + highlight hàng/cột
├── BarChart.tsx           # Biểu đồ cột dọc/ngang SVG animate bằng spring()
├── LineChart.tsx          # Biểu đồ đường nhiều chuỗi dữ liệu SVG
├── PieDonutChart.tsx      # Biểu đồ tròn/donut tính cung bằng strokeDasharray
└── ComparisonMatrix.tsx   # Bảng so sánh tính năng / phương án (tick/cross SVG)
```

## Đặc tả Component chính

### 1. `DataTable`
- **Props**:
  - `columns: Array<{key: string; label: string; align?: 'left' | 'center' | 'right'; width?: number | string}>`
  - `rows: Array<Record<string, string | number>>`
  - `highlightRow?: number`, `highlightCol?: string`
  - `rowStaggerFrames?: number` (mặc định `4`)
- **Cơ chế**:
  - Header xuất hiện trước, từng dòng trượt nhẹ + fade vào theo `delayFrames = rowIndex * rowStaggerFrames`.
  - Dùng `fontVariantNumeric: 'tabular-nums'` để cột số không bị rung ngang khi thay đổi giá trị.

### 2. `BarChart`
- **Props**:
  - `data: Array<{label: string; value: number; color?: string}>`
  - `orientation?: 'vertical' | 'horizontal'`
  - `maxValue?: number`, `width`, `height`, `staggerFrames?: number`, `showValues?: boolean`
- **Cơ chế**:
  - Quy đổi giá trị sang kích thước pixel qua `mapDomainToSvg` từ `@lib/core/geometry`.
  - Mỗi cột animate độc lập bằng `spring({frame: Math.max(0, frame - idx * staggerFrames), fps})`.
  - Số hiển thị trên đầu cột nội suy `Math.round(value * progress)` (hoặc định dạng cố định chữ số thập phân).

### 3. `LineChart`
- **Props**:
  - `series: Array<{id: string; label: string; points: Array<{x: number; y: number}>; color: string}>`
  - `xDomain?: [number, number]`, `yDomain?: [number, number]`, `width`, `height`, `drawDuration?: number`
- **Cơ chế**:
  - Dùng chung `computePolylineLength` từ `@lib/core/geometry` để vẽ từng chuỗi bằng `strokeDashoffset`.
  - Các điểm marker `<circle>` bật lên khi đường vẽ đi ngang qua ngưỡng `x` tương ứng.

### 4. `PieDonutChart`
- **Props**: `slices: Array<{label: string; value: number; color: string}>`, `radius: number`, `innerRadius?: number`, `durationFrames?: number`.
- **Cơ chế**:
  - Tính tổng và góc tích lũy deterministic.
  - Với donut chart: dùng các `<circle>` đồng tâm có `strokeWidth = radius - innerRadius`, kiểm soát độ dài cung bằng `strokeDasharray` và góc xoay `transform="rotate(...)"` — gọn hơn và ít sai số hơn tính path `A`.

### 5. `ComparisonMatrix`
- **Props**: `headers: string[]`, `items: Array<{feature: string; values: Array<boolean | string>}>`.
- **Cơ chế**: Render icon dấu tick/cross bằng `<svg>` inline đơn giản, stagger từng dòng.

## Checklist debug riêng cho `@lib/charts`
- **Biểu đồ cột bị tràn đỉnh**: Kiểm tra `maxValue` có chừa khoảng trống (`paddingTop`) cho nhãn số trên đầu cột chưa.
- **Giá trị bảng bị nhảy cột**: Đảm bảo mọi ô số đều dùng `fontVariantNumeric: 'tabular-nums'`.
- **Pie/Donut lệch điểm bắt đầu**: Xoay gốc SVG `-90deg` quanh tâm `(cx, cy)` để phần đầu tiên bắt đầu đúng hướng 12 giờ.
