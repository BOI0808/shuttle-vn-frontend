# Bối cảnh refactor giao diện ShuttleVN

Phase 00 được phê duyệt có điều kiện ngày 03/12/2026. Phạm vi được ủy quyền tiếp theo là Phase 01. [Tiến độ và bằng chứng](UI-Refactor-Progress.md)

ShuttleVN phục vụ một cơ sở cầu lông. Khách vãng lai xem lịch, đặt sân qua mã xác minh email và tra cứu đơn. Thành viên có thêm lịch sử, thao tác trên đơn đủ điều kiện và hồ sơ. Admin và Employee dùng chung giao diện vận hành đã duyệt.

Frontend dùng Next.js App Router, React, Tailwind, TanStack Query, Zustand, React Hook Form và Zod. Route group `(customer)` phục vụ Guest và Customer. `src/proxy.ts` kiểm tra sự hiện diện của cookie để chuyển hướng, `AuthProvider` lấy phiên qua `/auth/me`, còn `RoleGuard` xử lý quyền hiển thị. Backend ASP.NET Core thực thi quyền và nghiệp vụ tại API/Application, dùng EF Core và PostgreSQL. [Kiến trúc frontend](../architecture/Frontend-Architecture.md) · [OpenAPI trong repo](../api/swagger.json) · [Quy tắc backend](../../../ShuttleVNBackend/AGENTS.md)

## Figma và giao diện đã duyệt

Figma MCP đọc canvas `0:1`, lấy design context cho lịch sân khách, ảnh Dashboard, lịch vận hành, lịch sân khách và đăng nhập, cùng biến của Dashboard và nhóm thành phần khách. [File Figma](https://www.figma.com/design/oKgloxLTqAdsZG599iDolt/Nh%E1%BA%ADt-Kh%C3%B4i-s-team-library--Copy-?node-id=0-1) · [Ảnh tham chiếu nội bộ](../../../Plan/phase-00-2026-12-03/figma/)

| Phạm vi | Node kiểm chứng qua MCP |
| --- | --- |
| Nền tảng | Thư viện `3314:39` · Điều hướng khách `3325:425` · Footer `3325:432` · Thông báo `3325:435` · Ô lịch chưa rõ `3325:438` |
| Xác thực | Section `3325:112` · Đăng nhập `3325:118`, `3325:119` · Đăng ký `3325:121`, `3325:122` · Đặt mật khẩu `3325:124`, `3325:125` · Input `3325:126` |
| Khách | Section `3325:113` · Lịch sân `3325:442` · Đặt thành viên `3325:454` · Đặt khách `3325:466` · Lịch sử `3325:478` · Tra cứu `3325:490` · Hồ sơ `3325:502` · Chọn/giá/OTP `3325:514` · Thành công/hủy/đổi `3325:516` · Trợ lý `3325:518` · Trạng thái route `3325:520` |
| Nội bộ | Dashboard `3314:28` · Vận hành `3325:114`, lịch `3325:2585` · Quản trị `3325:115` · Phản hồi vận hành `3325:116`, bộ lọc `3325:2755` |

Dashboard hiện tại giữ cấu trúc KPI ba màu, đơn cần xử lý, doanh thu/giờ sử dụng và bảng sân. Lịch vận hành giữ chọn ngày, Hôm nay, 34 khung giờ và chế độ chỉ xem. Shell đã duyệt dùng sidebar 270 px, thanh thu gọn 76 px, khung bo 24 px, nền trung tính và Tra cứu nhanh ở giữa. Figma Dashboard dùng sidebar 240 px, nền ấm và Tra cứu nhanh bên phải. Đây là khác biệt đã quan sát ở baseline. [Tài liệu shell hiện hành](../ui-redesign/dashboard-reference/DESIGN_SYSTEM.md)

## Hướng thiết kế cho khách

Ưu tiên chọn ngày, tìm giờ trống và xác nhận tổng tiền. Duy trì nhận diện ShuttleVN, thanh điều hướng ngang và giọng tiếng Việt tự nhiên. Figma lịch sân đưa ngày và lịch lên đầu trang, có hướng dẫn cuộn ngang và đặt sân. Figma auth desktop có phần giới thiệu và form riêng. Trên mobile, đưa điều khiển vào vùng dễ thấy, giữ ngữ cảnh sân/ngày/giờ/giá và đặt lỗi, cách khôi phục cạnh thao tác.

UI/UX Pro Max trả về Flat Design và gợi ý giữ dữ liệu form sau lỗi, tăng vùng chạm và tách nút kề nhau. Áp dụng cách phân cấp phẳng và vùng chạm rộng, giữ bảng màu và font Figma. Mục tiêu thiết kế là 44 px cho điều khiển chính trên mobile. Khi nghiệm thu WCAG 2.2 AA, kiểm tra 24 CSS px hoặc ngoại lệ hợp lệ, reflow ở 320 CSS px, tương phản 4,5:1 cho chữ thường và 3:1 cho thành phần cần phân biệt, bàn phím, focus không bị che, nhãn/lỗi, status message và hỗ trợ dán thông tin xác thực. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)

| Token dùng lại | Giá trị |
| --- | --- |
| Brand, CTA, nền nhấn | `#087F5B`, `#066649`, `#E8F6EF` |
| Nền, thẻ, nền phụ, viền | `#FDF8F8`, `#FFFFFF`, `#EDF2F6`, `#DCE5ED` · viền input trong CSS `#B9C8D6` |
| Chữ | `#172F4D`, phụ `#40556B`, mờ `#596D80` · Be Vietnam Pro 24/32–600 và 18/26–500 cho heading · Inter 14/20 body và số, 12/16 chú thích |
| Trạng thái | Thành công `#066649/#E8F6EF` · cảnh báo `#A45A0B/#FFF4E2` · thông tin `#245B99/#EBF2FA` · lỗi `#B42332/#FFF0F1` trong CSS · kèm nhãn hoặc biểu tượng có ngữ nghĩa |
| Hình học | Bo 8 px điều khiển, 12 px thẻ/hộp thoại · bước 4/8/12/16/24 px từ hệ hiện hành |

## Nền tảng khách hàng trong Phase 01

Figma MCP lấy lại design context và ảnh của lịch sân desktop `3325:442`, cùng biến của `3325:442` và `3325:425`. Header `3325:425` dùng nền navy `#172F4D`, cao 64 px và wordmark Be Vietnam Pro 18/26–500. Điều hướng và tài khoản dùng Inter 14/20, nhãn đang chọn dùng weight 600. Footer `3325:432` dùng nền trắng, chữ phụ `#40556B` 12/16 và đưa giờ Việt Nam, hotline về cuối hàng. Mẫu xác nhận canvas `#FDF8F8`, CTA `#066649`, viền `#DCE5ED`, điều khiển 44 px bo 8 px và panel bo 12 px. Tham chiếu phụ là Dashboard `3314:28` và lịch nhân viên `3325:2585` đã được duyệt ở Phase 00. [Figma lịch sân desktop](https://www.figma.com/design/oKgloxLTqAdsZG599iDolt/Nh%E1%BA%ADt-Kh%C3%B4i-s-team-library--Copy-?node-id=3325-442)

- `customer.module.css` lấy màu, font, bán kính và trạng thái ngữ nghĩa từ hệ token ShuttleVN hiện có. Giới hạn container 1440 px, dùng lề 16/24/40 px cho header, footer và khung lưới `/courts`. Các trang hẹp giữ container riêng hiện hành. `Button` và `Input` tiếp tục cung cấp điều khiển 44 px, radius 8 px và trạng thái mặc định cho các form hiện có.
- Dưới 768 px, điều hướng thu vào nút mở và bung trực tiếp dưới header. Tài khoản dùng chữ cái đại diện dưới 480 px, có tên truy cập đầy đủ và cho phép cắt tên dài khi thiếu chỗ ở tablet. Dùng liên kết thật, `aria-current`, tab theo thứ tự hiển thị và Escape trả focus về đúng nút mở. Liên kết bỏ qua header đưa focus tới landmark nội dung duy nhất.
- Giữ CTA đăng nhập màu xanh đậm, hotline `tel:` lấy từ `APP_CONFIG` và hiển thị theo vị trí header, menu hoặc footer. Các consumer hiện tại trong tra cứu và trợ lý tiếp tục dùng giao diện mặc định của `HotlineLink`.
- Chỉ đổi wrapper đặt sân thành `div` vì layout đã cung cấp `main`. Heading riêng, bảng lịch sử, lưới hồ sơ, form đặt sân, hộp thoại chi tiết và giao diện trợ lý được xử lý ở các phase tương ứng.

## Inventory theo route và trạng thái

| Route | Bề mặt, thành phần và trạng thái cần giữ hoặc kiểm thử |
| --- | --- |
| `/` · shell Guest/Customer | Chuyển `/courts`. `CustomerNav`, `LoginButton`, `UserMenu`, `HotlineLink`, footer, menu mobile mở/đóng/Escape, liên kết active, Guest/Customer, đang đăng xuất và lỗi chung `app/error.tsx` có nút thử lại. |
| `/courts` · cả hai | `CourtsClient`, `CustomDatePicker`, `CourtGrid`, `CourtSlotCell`, `SlotPopup`, `OperationsState`. Ngày/tháng, tự làm mới, cuộn ngang, tải/rỗng/lỗi/thử lại, giờ trống/đã đặt/đơn của bạn/đóng/quá giờ, popup chọn thời lượng, báo giá/lỗi và chuyển đúng luồng. |
| `/booking/guest` · công khai | `GuestBookingClient` và `ReservationForm guest`. Query thiếu hoặc sai, tóm tắt, đang tính giá/lỗi, liên hệ, yêu cầu và nhập mã email, đang gửi/lỗi, 409 và xác nhận giá mới, thành công có mã và chuyển tra cứu. |
| `/booking` · thành viên | `MemberBookingClient` và `ReservationForm`. Cùng vòng đời báo giá và gửi, không có bước OTP khách, thành công về lịch sử. Guest được chuyển về lịch sân. |
| `/my-bookings` · Customer | `BookingHistoryList`, `BookingListToolbar`, `BookingCard`, `RescheduleBookingModal`, hộp thoại inline Chi tiết/Hóa đơn và xác nhận hủy bằng `window.confirm`. Tìm mã, tab bốn trạng thái, phân trang, tải/rỗng/lỗi, hủy/đổi theo điều kiện, hóa đơn, báo giá đổi lịch/xung đột/thử lại. |
| `/lookup` · cả hai | `LookupClient`, `BookingLookupForm`, `BookingLookupResult`. Mã và thông tin xác minh, validate, đang tìm, tìm thấy, không tìm thấy và lỗi, hướng dẫn liên hệ/đặt lại. Tra cứu nhanh của staff thuộc giao diện nội bộ. |
| `/profile` · Customer | `ProfileClient`, `ProfileSidebar`, `ProfileInfoForm`, `ChangePasswordForm`. Xem/sửa/hủy sửa/lưu, ảnh preview cục bộ, tab hồ sơ/bảo mật, độ mạnh mật khẩu, gửi/thành công/lỗi, hộp thoại hướng dẫn liên hệ khi muốn vô hiệu hóa. |
| Trợ lý · shell khách | `ChatWidget`, `ChatPanel`, `ChatQuickPrompts`, `ChatMessageItem`. Guest/Customer, mở/thu gọn/đóng/xóa hội thoại, nhập/gợi ý, streaming/đang tra cứu, lỗi/thử lại/giới hạn tần suất, reset khi đổi phiên. |
| `/login` · công khai | `LoginForm`, hiện/ẩn mật khẩu, lỗi trường/sai thông tin/chưa kích hoạt, gửi lại liên kết và cooldown. Điều hướng Customer `/courts`, Employee `/schedule`, Admin `/dashboard`. Quên mật khẩu hiện là liên kết `#`. |
| `/register` · công khai | `RegisterForm`, thông tin liên hệ/mật khẩu/xác nhận, cấp mã và cooldown, lỗi/trùng email/mã sai hoặc hết hạn, đang gửi, thành công về đăng nhập. |
| `/set-password` · công khai | `SetPasswordForm`, `ResendSetupLinkButton`. Email/token, bỏ token khỏi thanh địa chỉ sau khi đọc, mật khẩu/xác nhận, đang gửi, lỗi/link hết hạn hoặc thiếu, gửi lại và cooldown, thành công về đăng nhập. |

## Phần được bảo vệ và phụ thuộc

Toàn bộ `src/app/(admin)`, `AdminSidebar`, `AdminHeader`, thành phần quản trị/thanh toán và luồng nội bộ thuộc phạm vi đã duyệt. Staff dùng `/schedule`, `/booking-requests`, `/payments`, `/customers`, `/customers/[id]` và `/account` theo guard hiện có. Admin có thêm `/dashboard`, `/statistics`, `/manage-courts`, `/all-bookings`, `/employees` và `/audits`. Chi tiết đơn nội bộ mở bằng modal. Node Figma `3325:2423` có nhãn route riêng nhưng route đó chưa có trong App Router.

| Phụ thuộc | Điểm cần bảo vệ |
| --- | --- |
| `CourtGrid → CourtSlotCell → SlotPopup` | `/courts` và `/schedule` chia sẻ lưới/ô. Giữ mặc định grid, chế độ chỉ xem và xử lý ô đã đặt trong nội bộ, cùng luồng lựa chọn của khách. |
| `CustomDatePicker` | Khách dùng để xem sân và đổi lịch. Staff dùng trên lịch, xác nhận đơn, đặt toàn hệ thống, báo cáo và audit. Giữ ngày mặc định, focus và API component. |
| `RescheduleBookingModal` | Consumer hiện là `BookingHistoryList`. Có nhánh `isStaff` cho hoàn tiền/xác nhận cần bảo toàn. Phụ thuộc date picker, Select, Button và các hook báo giá/đổi lịch. |
| `BookingDetailModal → BookingDetailView → ModalDialog` | Dùng ở Dashboard, yêu cầu, tất cả đơn, trang khách hàng nội bộ và Quick Lookup. `/my-bookings` có chi tiết inline riêng, `/lookup` dùng `BookingLookupResult`. |
| `Button`, `Input`, `Label`, `Badge`, `Card` | Primitive của auth, khách và vận hành. Giữ variant mặc định, kích thước, focus/error/disabled/loading. Dùng variant rõ ràng hoặc style cục bộ cho khác biệt của khách. |
| `ConfirmDialog`, `Pagination` | Bảo vệ xác nhận khóa/xóa tài khoản và nhân viên, danh sách/bảng nội bộ, invoice và Quick Lookup. Lịch sử khách hiện dùng xác nhận và phân trang riêng. |
| Root Layout, `globals.css`, `tailwind.config.mts`, Providers | Chung font, ngôn ngữ, nền, Tailwind và query/auth/toast. Giữ `--admin-*`, hiệu ứng và selector nội bộ. Giới hạn mở rộng vào `(customer)` hoặc `(auth)`. |

## Hợp đồng và ràng buộc

- Giữ rewrite `/api`, cookie `shuttlevn.auth`, CSRF `X-CSRF-TOKEN`, API envelope, validation, role/ownership và cách ánh xạ lỗi. Nhóm API chính gồm `auth/*`, `GET courts/grid`, `GET bookings/price-preview`, `POST bookings` và `bookings/quick`, `GET bookings/me` và `bookings/code/{code}`, detail/invoice/reschedule-preview, `PATCH .../cancel` và `.../reschedule`, `PUT profile` và `profile/change-password`, `POST assistant/chat/stream`.
- Giữ giờ Việt Nam, lưới 05:00–22:00 theo bước 30 phút, lịch và trạng thái sân, kiểm tra trùng, giá phân đoạn theo phút và giá snapshot. Giữ `quoteFingerprint`, `expectedState`, `Idempotency-Key`, xác nhận giá mới khi 409, OTP khách và giới hạn backend.
- Khách tự hủy/đổi đơn Pending hoặc Confirmed chưa thanh toán trước ít nhất một giờ. Đơn đã trả cần nhân viên. Giữ trạng thái, hóa đơn phát sinh tự động và quyền tra cứu. Trợ lý tư vấn qua SSE trong phạm vi dữ liệu được phép.
- Backend chỉ đọc. Giữ route, state, chức năng, mặc định dùng chung và toàn bộ UI Admin/Employee. Các phase sau theo Figma và giao diện nội bộ đã duyệt, dùng tiếng Việt tự nhiên, responsive và WCAG 2.2 AA áp dụng. Ưu tiên giải pháp đơn giản, tránh phát sinh tính năng, trang trí và phụ thuộc thừa. Dùng dữ liệu test, giữ công việc hiện có, commit/push khi được ủy quyền và dừng để duyệt từng phase.

## Critique và tiêu chí theo phase

Critique dùng rubric Impeccable trên source và ảnh Playwright. Engine context 0.1.32 không khởi tạo được trong sandbox. Detector 0.1.27 có sẵn của repo quét `src` và báo một khuyến nghị về `animate-bounce` ở chỉ báo đang phản hồi của trợ lý. Đánh giá thiết kế thực hiện một lượt, chưa có đánh giá độc lập. Các điểm tốt gồm chú giải bằng chữ, màu nhận diện của thao tác chính và mã tra cứu sau khi đặt. [Kết quả detector](../../../Plan/phase-00-2026-12-03/impeccable-detect.json)

| Phase | Phạm vi và tiêu chí nghiệm thu |
| --- | --- |
| 00 · Discovery | Chốt inventory, node Figma, phạm vi bảo vệ, giới hạn baseline và trạng thái duyệt của chủ dự án. |
| 01 · Customer UI Foundation | Shell khách, menu/footer và token scoped. Menu mở/đóng và điều hướng bằng bàn phím, giữ luồng Guest/Customer. Lịch sử ở 390 px cho thấy header tài khoản dài và dãy tab có thể tràn ngang. Kiểm tra tên dài, nhãn active, CTA/hotline và reflow. |
| 02 · Authentication | Dùng header và bố cục xác thực riêng cho ba route. Nghiệm thu một H1 và một `main` mỗi trang, chuyển hướng ba vai trò, OTP, gửi lại liên kết, loại token khỏi URL, autofill, hiện mật khẩu bằng bàn phím và lỗi được liên kết với trường. |
| 03 · Court Discovery & Selection | Header ảnh hiện đẩy lịch xuống trên mobile. Ưu tiên ngày và giờ trống, tải/lỗi/rỗng, hướng dẫn cuộn, focus và tên ô. Giữ trạng thái, giá/giờ, nhịp làm mới và chế độ `/schedule`. |
| 04 · Booking Experience | Booking hiện hiển thị ngày ISO, thiếu tên sân trong phần tóm tắt, lồng hai landmark `main` và input Guest chỉ có placeholder. Rõ sân/ngày/giờ/giá, nhãn và lỗi truy cập được. Giữ OTP khách, 409 giá mới, query thiếu, retry/idempotency, thành công và mã đơn. |
| 05 · Booking Management & Lookup | Escape không đóng chi tiết inline trong fixture. Kiểm tra Escape, focus ban đầu/trả focus, cuộn/zoom và lỗi chi tiết. Giữ tìm/lọc/phân trang, trạng thái và hóa đơn, hủy/đổi đúng điều kiện, giá mới khi đổi và thông tin xác minh tra cứu. |
| 06 · Profile & AI Assistant | Hồ sơ fixture có chiều rộng nội dung 523 px ở viewport 390 px. Giữ sửa hồ sơ, ảnh preview cục bộ, đổi mật khẩu và hỗ trợ vô hiệu hóa. Kiểm tra CTA trợ lý, trạng thái đang phản hồi khi giảm chuyển động, bàn phím, thông báo SSE, retry/rate limit và reset theo phiên. |
| 07 · Final Audit & Regression | Rà desktop/tablet/mobile và 320 CSS px, keyboard/focus, contrast, reduced motion và WCAG. Đối chiếu Admin/Employee cùng fixtures, xác minh với backend test và phiên thật, đối soát package checks với lỗi baseline. |

Kết quả kiểm tra, giới hạn và đường dẫn ảnh được ghi tại [UI-Refactor-Progress.md](UI-Refactor-Progress.md).

## Giao diện xác thực trong Phase 02

Phase 01 được chủ dự án phê duyệt có điều kiện ngày 03/12/2026. Phase 02 dùng đúng section Figma `3325:112`. Login `3325:118`, Register `3325:121` và Set Password `3325:124` đều là frame mặc định desktop 1440 × 1024. Các node `3325:119`, `3325:122` và `3325:125` là bảng trạng thái nghiệp vụ 1440 × 920. Node `3325:126` là bảng biến thể input. Bố cục tablet và mobile được suy ra từ frame desktop, giữ hướng dẫn kích hoạt và OTP trong vùng biểu mẫu ở màn hình hẹp. [Ảnh và biến Figma](../../../Plan/phase-02-2026-12-03/figma/)

- Header trắng sử dụng SVG vợt thật 28 × 28 từ Figma và wordmark Be Vietnam Pro. Desktop có panel xanh nhạt tối đa 600 px, thẻ form trắng tối đa 568 px và CTA xanh đậm. Dưới 1024 px, form còn một cột và cuộn theo chiều cao nội dung. Inter dùng cho nhãn, nội dung, input và nút. Viền input phối từ hai token hiện có để tăng tương phản.
- Mỗi trang có một `main` và một `h1`. Trường có nhãn HTML, tự điền phù hợp, `aria-invalid` khi lỗi và `aria-describedby` cho hướng dẫn/lỗi. Nút hiện mật khẩu giữ vùng chạm 44 px theo chiều cao và nhận focus bằng Tab. OTP dùng input văn bản, bàn phím số với `inputMode`, `one-time-code` và giữ số 0 ở đầu khi dán.
- Login giữ chuyển hướng Customer → `/courts`, Employee → `/schedule` và Admin → `/dashboard`. Gỡ liên kết giả `href="#"` “Quên mật khẩu?” khỏi form. Tài khoản chưa kích hoạt tiếp tục yêu cầu gửi lại trong cảnh báo trên form.
- Register giữ trường xác nhận mật khẩu và giới hạn tối thiểu 6 ký tự của schema hiện có. Backend phát OTP sáu chữ số, hiệu lực 5 phút và trả 409 nếu mã trước còn hiệu lực. Nút gửi mã phản hồi trạng thái chờ và hiển thị hướng dẫn dùng mã còn hiệu lực từ lỗi hiện có của API. Tài khoản đăng ký thành công vẫn về `/login`.
- Set Password giữ email từ liên kết, cách đọc và xóa token bằng `replaceState`, referrer `no-referrer`, giới hạn 8–128 ký tự, xác nhận mật khẩu và chuyển về `/login` khi thành công. Gửi lại liên kết giữ bộ đếm 60 giây sau phản hồi thành công và thời gian `Retry-After` của HTTP 429.
- Màn hình xác thực dùng chiều cao khả dụng để giảm cuộn. Trên màn hình đủ rộng, Register đặt họ tên và số điện thoại cùng hàng, rồi đặt hai trường mật khẩu cùng hàng. Trên mobile, các trường trở về một cột và nút gửi OTP nằm cạnh email. Các điều khiển vẫn cao tối thiểu 44 px. Trang cuộn tự nhiên khi viewport thấp hoặc thông báo lỗi làm form dài hơn. [Số đo Playwright](../../../Plan/phase-02-2026-12-03/viewport-fit/measurements.json)
