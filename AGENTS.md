# AGENTS.md — Quy tắc phát triển Thư viện Component Remotion & Web App Showcase

Tài liệu này quy định các nguyên tắc bắt buộc khi xây dựng, mở rộng và bảo trì hệ thống thư viện component Remotion và ứng dụng web trình diễn (Showcase App) trong repository này.

---

## 1. Tổ chức thư mục bắt buộc

- **Mã nguồn các thư viện để trong một thư mục riêng**: `src/libs/`.
- **Mỗi thư viện nằm trong một thư mục con riêng biệt** kèm file `index.ts` export public API:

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
├── showcase/                # Dữ liệu demo, ví dụ cách dùng & UI phụ trợ cho Web App
├── App.tsx                  # Web App Showcase hiển thị các thư viện, component và cách sử dụng
├── Root.tsx                 # Remotion Root đăng ký các Composition
└── index.ts                 # Remotion entry point (registerRoot)
```

### Quy tắc phụ thuộc giữa các thư viện
- Các thư viện chuyên biệt (`general`, `math`, `physics`, `chemistry`, `charts`, `code`, ...) **chỉ được import từ `@lib/core`** (qua workspace package / alias `@lib/*`, kèm `package.json` riêng trong mỗi `src/libs/<library>/`).
- **Tuyệt đối không import chéo** giữa các thư viện domain (ví dụ `physics` không import từ `math`). Nếu có logic toán/SVG dùng chung, đưa xuống `src/libs/core/geometry.ts`.

---

## 2. Quy tắc Web App Showcase & Cập nhật liên tục

Web App (`src/App.tsx` + `src/showcase/`) là giao diện chính để **trình diễn trực quan từng component bằng `@remotion/player` và hướng dẫn cách sử dụng**.

### Quy tắc điều hướng Sidebar (UX)
- **Thanh trái (sidebar) cuộn độc lập**: Trên màn hình desktop, sidebar có chiều cao cố định theo viewport (`h-screen sticky top-0`) và vùng danh sách có thể cuộn mượt (`overflow-y-auto`) độc lập với khung preview bên phải.
- **Đóng/mở danh sách component theo từng thư viện**: Mỗi nhóm thư viện trên sidebar phải có nút đóng/mở (expand/collapse toggle kèm `aria-expanded`) để ẩn hoặc hiện các component bên trong, giúp điều hướng gọn gàng khi số lượng thư viện tăng lên. Khi người dùng tìm kiếm, các nhóm có kết quả khớp tự động mở ra.

### Nguyên tắc cập nhật liên tục (Continuous Update Rule)
**Ngay sau khi xây dựng xong (hoặc thay đổi API của) một component bất kỳ, BẮT BUỘC phải cập nhật Web App trước khi kết thúc tác vụ:**

1. **Đăng ký vào Showcase**: Thêm/cập nhật component vào danh mục theo đúng thư viện (`core`, `math`, `physics`, ...).
2. **Demo chạy trực tiếp**: Tạo scene minh họa cho component chạy độc lập trong `@remotion/player` (đúng `durationInFrames`, `fps`, `compositionWidth`, `compositionHeight`).
3. **Hướng dẫn cách sử dụng**: Hiển thị rõ:
   - Tên component, mô tả ngắn gọn và thư mục thư viện chứa nó.
   - Bảng/danh sách props chính (tên, kiểu, giá trị mặc định).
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

## 4. Quy trình chuẩn khi thêm hoặc sửa một Component (Checklist)

1. Đọc spec tương ứng trong `docs/design/components/` (cập nhật file `.md` trước nếu bổ sung component hoặc thư viện mới).
2. Viết component tại `src/libs/<library>/<ComponentName>.tsx` và export qua `src/libs/<library>/index.ts`.
3. Cập nhật ngay Web App Showcase (`src/showcase/` và `src/App.tsx`) với preview `@remotion/player`, mô tả props và code mẫu sử dụng.
4. Chạy kiểm tra TypeScript (`npm run lint`) và build (`npm run build`) thành công trước khi hoàn tất.
