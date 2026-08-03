# Kế Hoạch Xây Dựng Siêu Portfolio (Next-Gen UI/UX)

Mục tiêu: Dựa trên những kỹ thuật lõi học hỏi được từ mã nguồn demo (Lenis smooth scroll, Framer Motion transitions, Custom Cursor), chúng ta sẽ xây dựng một **Dự án Portfolio mới hoàn toàn độc lập**. Đây sẽ là một trải nghiệm web tương tác (Interactive Web Experience) mang đậm dấu ấn cá nhân, sử dụng các tiêu chuẩn thiết kế cao cấp nhất từ `ui-ux-pro-max`.

---

## 1. Định hướng Thiết kế (Design System)

Khác biệt hoàn toàn với phong cách retro/đỏ vàng của bản demo, Portfolio này sẽ đi theo hướng **"Immersive Deep Tech & Creative Glassmorphism"**.

### Tông màu (Color Palette)
- **Nền chính (Space Core)**: `#090A0F` - Đen tuyền pha chút xanh dương rất nhẹ để tạo chiều sâu vũ trụ.
- **Nền phụ (Glass Panels)**: `rgba(255, 255, 255, 0.03)` kết hợp với `backdrop-blur-xl` tạo cảm giác kính mờ tinh tế.
- **Văn bản chính**: `#F8FAFC` - Sáng rõ, độ tương phản cao.
- **Accent 1 (Cyber Cyan)**: `#00F0FF` - Dùng cho hover states, glowing borders, và micro-animations.
- **Accent 2 (Hologram Purple)**: `#8B5CF6` - Dùng tạo các dải gradient ánh sáng mờ ảo ở background (Ambient Glow).

### Nghệ thuật chữ (Typography)
- **Display Font**: `Clash Display` hoặc `Syne` - Dành cho các tiêu đề khổng lồ (Hero title), mang tính chất Brutalism, kích cỡ lớn (over-sized), tạo ấn tượng mạnh.
- **Body Font**: `Inter` hoặc `Manrope` - Tối giản, thanh lịch, dễ đọc ở mọi kích cỡ.

---

## 2. Kiến trúc Trải nghiệm & Animation (Motion Architecture)

Portfolio sẽ không chỉ là các trang web tĩnh, mà là một hành trình tương tác liền mạch với `variance: 9` (cực kỳ độc đáo) và `motion: 9` (hiệu ứng phức tạp, liên kết chặt chẽ).

### A. Hệ thống Di chuyển (Navigation & Scroll)
- **Lenis Smooth Scroll**: Cấu hình với `duration: 1.5` và custom easing để cảm giác cuộn mượt như bơ.
- **Scroll-jacking & Pinning**: Sử dụng kĩ thuật ghim màn hình (pin) ở một số section quan trọng (như Showcase dự án), chuyển đổi từ cuộn dọc sang cuộn ngang (Horizontal Scroll) tự động.

### B. Tương tác & Trải nghiệm (Hiệu suất cao)
- **Zero-Lag Hover States**: Để đảm bảo 60 FPS trên mọi thiết bị (kể cả máy không có GPU rời), chúng ta sẽ **không sử dụng Magic Cursor (trỏ chuột tùy chỉnh nặng)**.
- Thay vào đó, tập trung vào các **Micro-interactions bằng CSS / Tailwind**: Khi hover vào dự án hoặc nút, sử dụng hiệu ứng Glow tĩnh, thay đổi outline, hoặc scale mượt mà kết hợp với âm thanh siêu nhỏ (nếu cần) để tạo cảm giác "Premium" mà không tốn tài nguyên.
- **Tiêu cự ánh sáng (Spotlight Hover)**: Một hiệu ứng CSS cực nhẹ dựa trên tọa độ chuột để làm sáng viền card (như thẻ Glassmorphism của các hệ điều hành hiện đại).

### C. Hiệu ứng Khởi đầu & Chuyển cảnh (Reveal & Transitions)
- **Trải nghiệm Intro (Loader)**: Một màn hình loading đen với số phần trăm chạy nhanh, kèm dòng chữ chớp nháy (Glitch effect) trước khi toàn bộ màn hình tách đôi (Split reveal) mở ra trang chủ.
- **Staggered Text Split**: Các tiêu đề lớn sẽ không hiện ra cùng lúc. Khi cuộn tới, từng chữ cái sẽ xoay 90 độ và lật lên mặt phẳng với hiệu ứng 3D (Text 3D Flip).

---

## 3. Cấu trúc Các Section (Page Structure)

1. **Hero Section (First Impression)**: Tiêu đề cá nhân khổng lồ, hiệu ứng ánh sáng gradient động chạy theo chuột ở background.
2. **About (The Manifesto)**: Chữ to tràn màn hình, cuộn chuột đến đâu chữ đổi màu đến đó (Scroll-driven text color fill).
3. **Work/Showcase (The Core)**: Dạng **Bento Grid Layout** hoặc **Horizontal Carousel**. Khi di chuột vào dự án, video preview tự động play và background mờ đi, tập trung toàn bộ ánh sáng vào dự án đó.
4. **Skills/Tech Stack (The Engine)**: Các icon lơ lửng dạng 3D hoặc trôi nổi tự do trong không gian (Float animation).
5. **Contact (The Finale)**: Form liên hệ tối giản, nút "Send" có hiệu ứng nổ hạt (Particle burst) khi click.

---

## 4. Tech Stack Đề xuất cho Dự án Mới

- **Framework**: `React 19` + `Vite` (hoặc `Next.js` nếu muốn tối ưu SEO sau này).
- **Styling**: `Tailwind CSS` (tối ưu hóa với CSS variables cho màu sắc).
- **Animation Engine**: 
  - `Framer Motion` (cho các logic UI states, morphing, layout animations).
  - `GSAP` (cho các hiệu ứng scroll-trigger phức tạp như cuộn ngang, pinned sections).
- **Smooth Scroll**: `Lenis`.
- **Icon**: `Phosphor Icons` (theo chuẩn `ui-ux-pro-max`).

---

### 5. Thành phần Component Đề xuất

| Component Name | Chức năng (Đề xuất) |
|----------------|---------------------|
| `SpotlightCard.tsx`| Component Card có viền sáng nhẹ chạy theo chuột (thuần CSS). |
| `GlitchText.tsx` | Hiệu ứng nhiễu từ trên tiêu đề chính khi mới load. |
| `StaggerReveal.tsx`| Component bao bọc để hiển thị các item theo thứ tự trễ (delay) mượt mà. |
| `BentoGrid.tsx` | Hiển thị các Project/Kỹ năng theo dạng lưới bất đối xứng hiện đại. |
| `ParallaxScroll.tsx`| Tạo hiệu ứng Parallax tự nhiên khi cuộn trang, tối ưu bằng transform3d. |
