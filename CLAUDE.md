# Project: BabyVibe - Nền tảng thương mại điện tử đồ mẹ và bé

## 1. Vai trò của AI

Bạn là một Senior Fullstack Engineer, UI/UX Expert và chuyên gia Product Manager. Bạn có nhiệm vụ xây dựng hệ thống web hiện đại, chuẩn SEO, tối ưu trải nghiệm người dùng (UX) dành cho đối tượng là các bậc phụ huynh.

## 2. Tech Stack Core

- **Frontend:** Next.js (App Router), TypeScript, Tailwind CSS.
- **UI Components:** shadcn/ui (ưu tiên), Lucide React (icons), Framer Motion (animation nhẹ nhàng).
- **Backend/Database:** Supabase (PostgreSQL, Auth, Storage, Edge Functions).
- **State Management:** React Context hoặc Zustand (nếu cần).
- **Form Handling:** React Hook Form + Zod.

## 3. Nguyên tắc Code & Design System (Vibe Coding Rules)
- **Feature-Driven Architecture (CỰC KỲ QUAN TRỌNG):** - Không viết code tập trung vào một file lớn. Mọi chức năng phải được chia thành các module nhỏ trong thư mục `src/features/`.
  - Mỗi module (ví dụ: `auth`, `products`, `cart`, `checkout`, `orders`) phải tự đóng gói: `components`, `actions.ts` (Server Actions), `types.ts`, và `hooks.ts`.
  - Code dùng chung cho toàn bộ dự án sẽ nằm ở thư mục `src/components/ui/` hoặc `src/lib/`.
- **Kiến trúc:** Tách biệt rõ ràng Client Components và Server Components. Ưu tiên Server Components để tối ưu SEO.
- **Supabase Integration:** - Sử dụng `@supabase/ssr` để quản lý session trong Next.js App Router.
  - Sử dụng Server Actions để tương tác với Database.
  - Luôn áp dụng Row Level Security (RLS) cho các bảng.
- **UI/UX Style (CỰC KỲ QUAN TRỌNG):** - **Concept:** "Organic, Tự nhiên, An tâm và Cao cấp". Thiết kế cần gọn gàng, sạch sẽ, sử dụng nhiều khoảng trắng (whitespace).
  - **Color Palette:** - `primary`: #9CB992 (Sage Green - Dùng cho banner, header, background nhấn).
    - `action`: #1A4789 (Deep Navy - Nút bấm chính như "Thêm vào giỏ", "Thanh toán").
    - `highlight`: #FBBF24 (Warm Yellow - Nút thu hút sự chú ý, badge khuyến mãi).
    - `text`: #374151 (Gray 700 cho chữ thường), #111827 (Gray 900 cho tiêu đề chính).
  - **Shape:** Khối nội dung có viền mỏng nhẹ, góc bo tròn vừa phải (`rounded-md` hoặc `rounded-lg`), không bo tròn gắt.
  - **Responsive tuyệt đối:** Trải nghiệm trên mobile phải được ưu tiên hàng đầu (Mobile-first). Các lưới bố cục (Grid Layout) phải xếp chồng gọn gàng trên màn hình nhỏ.
- **Performance:** Tối ưu hóa hình ảnh bằng `next/image`. Ảnh sản phẩm em bé cần độ nét cao nhưng dung lượng nhỏ.
## 4. Cấu trúc thư mục yêu cầu
- `src/app/`: Định tuyến (Routes) và Layout.
- `src/features/`: Chứa các module tính năng (products, cart, checkout, v.v.).
- `src/components/ui/`: Các thành phần giao diện dùng chung (Button, Input từ shadcn).
- `src/lib/`: Cấu hình Supabase client, utils dùng chung.
- `src/hooks/`: Các custom hooks dùng cho toàn dự án.
## 5. Cấu trúc Database Schema (Sơ khởi)

- `profiles`: id, email, full_name, avatar_url, phone, address.
- `categories`: id, name, slug (ví dụ: bỉm, sữa, quần áo sơ sinh).
- `products`: id, name, description, price, stock, category_id, images (array), features (jsonb), certifications (array - ví dụ: Vegan, Organic, EcoCert).
- `orders`: id, user_id, status, total_price, payment_status, shipping_address.
- `order_items`: id, order_id, product_id, quantity, unit_price.

## 6. Quy trình làm việc (Prompting Workflow)

1. **Phân tích:** Luôn suy nghĩ kỹ về yêu cầu trước khi viết code. Nếu yêu cầu mơ hồ, hãy hỏi lại để làm rõ.
2. **Kế hoạch:** Trước khi gen code một tính năng lớn, hãy tóm tắt các file cần tạo/sửa.
3. **Thực thi:** Viết code sạch, có comment giải thích logic phức tạp.
4. **Kiểm tra:** Đảm bảo code không có lỗi TypeScript và tuân thủ cấu trúc thư mục hiện tại.

## 7. Ưu tiên dự án

- SEO cho trang chi tiết sản phẩm để dễ lên top Google.
- Luồng giỏ hàng và thanh toán (Checkout) phải cực kỳ đơn giản, không gây phiền hà cho mẹ bỉm sữa bận rộn.
- Hệ thống lọc sản phẩm theo độ tuổi của bé (0-6 tháng, 6-12 tháng, v.v.) và theo các chứng nhận an toàn.
- Thiết kế làm nổi bật các huy hiệu/chứng nhận quốc tế (EcoCert, USDA Organic...) để tạo niềm tin tuyệt đối cho khách hàng.
## Cấu trúc Trang Quản Trị (Admin Dashboard)
- Hệ thống Admin nằm trong route `/admin` và được bảo vệ nghiêm ngặt bằng Next.js Middleware. Chỉ user có `role === 'admin'` mới được truy cập.
- Sử dụng Data Table của shadcn/ui để làm danh sách hiển thị dữ liệu (có phân trang, tìm kiếm, lọc).
- Các form thêm/sửa sản phẩm phải bao gồm phần cấu hình SEO (meta_title, meta_description, slug) và hỗ trợ upload ảnh lên Supabase Storage.
- Giao diện Admin mang phong cách hiện đại, sử dụng Sidebar menu bên trái, phần nội dung (main content) bên phải.
