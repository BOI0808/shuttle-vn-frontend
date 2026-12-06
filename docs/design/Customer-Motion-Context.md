# Chuyển động cho Khách hàng và Xác thực ShuttleVN

Đợt này hoàn thiện phản hồi khi thao tác cho khách vãng lai, thành viên và người dùng các trang xác thực. Giao diện tĩnh đã nghiệm thu có điều kiện ngày 06/12/2026 là mốc đối chiếu màu, chữ, bố cục và nhận diện. Luồng nghiệp vụ, hợp đồng API, quyền truy cập và dữ liệu thuộc phạm vi bảo vệ. [Bối cảnh UI refactor](UI-Refactor-Context.md) · [Tiến độ UI refactor](UI-Refactor-Progress.md) · [Figma](https://www.figma.com/design/oKgloxLTqAdsZG599iDolt/Nh%E1%BA%ADt-Kh%C3%B4i-s-team-library--Copy-?node-id=0-1)

| Khu vực | Luồng cần giữ | Thành phần và trạng thái |
| --- | --- | --- |
| Khung Guest và Customer | `/` chuyển đến `/courts`, đăng nhập, đăng xuất, hồ sơ, lịch sử, hotline | Customer Layout, CustomerNav, UserMenu, LoginButton, HotlineLink, footer, menu mobile, focus, active route, lỗi chung |
| Đặt sân | `/courts`, `/booking`, `/booking/guest` | Lịch, date picker, trạng thái slot, SlotPopup, thời lượng, giá và đổi giá, OTP vãng lai, pending, lỗi, thử lại và kết quả |
| Quản lý đơn | `/my-bookings`, `/lookup` | Tìm, lọc, phân trang, tải/rỗng/lỗi, chi tiết, hóa đơn, hủy, đổi lịch, giá mới và xác minh liên hệ |
| Hồ sơ và trợ lý | `/profile`, trình chat ở header khách | Tab, chỉnh sửa, hủy/lưu, avatar cục bộ, đổi mật khẩu, portal, quản lý focus, SSE và lỗi/thử lại |
| Xác thực | `/login`, `/register`, `/set-password` | AuthLayout, AuthPage, AuthField, hiện mật khẩu, lỗi trường và lỗi API, submit, OTP, gửi lại link, link thiếu/hết hạn, thành công và redirect theo vai trò |

Tham chiếu motion ở HEAD frontend `912bbee808b45d5cf0687b9aadf01044302a7e66` là `.admin-shell` trong `src/app/globals.css`. Các mốc feedback/action/rail là 150/200/300 ms, Standard `cubic-bezier(0.4, 0, 0.2, 1)`, Arrive `cubic-bezier(0.22, 1, 0.36, 1)`, Leave `cubic-bezier(0.55, 0, 1, 0.45)`. Shell nội bộ còn có timing riêng cho Search, drawer, popover và calendar. Tiêu chí cho khách và xác thực sử dụng timing phù hợp hành động, tránh chạy lại khi dữ liệu cập nhật. [Inventory HEAD](../../../Plan/customer-motion/CM-00/motion-inventory.md)

Đề xuất đặt token và selector tại shell Customer và CSS Module Auth, dùng lớp riêng trên node portal của trợ lý. Hiệu ứng shared chỉ áp dụng qua scope hoặc biến thể rõ ràng. Phản hồi focus, bàn phím, lời nhắc trạng thái, disabled và phản hồi nghiệp vụ có hiệu lực ngay ở cả chế độ thường và reduced motion. Bảo vệ Admin/Employee bằng đối chiếu diff và Playwright cùng browser, font, dữ liệu, viewport, trạng thái. [Kế hoạch CM-01–CM-06](../../../Plan/customer-motion/CM-00/implementation-plan.md) · [Phạm vi bảo vệ](../../../Plan/customer-motion/CM-00/protected-scope.md)

Nguồn khảo sát gồm route tree và source ở HEAD, [User Flows](User-Flows.md), [Frontend Conventions](../standards/Frontend-Conventions.md), [Frontend Architecture](../architecture/Frontend-Architecture.md), [Design System](../ui-redesign/DESIGN_SYSTEM.md), [Dashboard Reference](../ui-redesign/dashboard-reference/DESIGN_SYSTEM.md) và [hồ sơ Phase 07](../../../Plan/phase-07-2026-12-05/README.md). Các mô tả lịch sử về layout, guard hoặc endpoint được kiểm tra lại với source trước khi dùng làm tiêu chí.

## Bản cập nhật CM-00-R1 · 06/12/2026

Admin/Employee HEAD và Figma static tiếp tục làm mốc. Khi kiểm parity, dùng dữ liệu Quick Lookup có hai trang, mở detail từ kết quả thật của fixture và kiểm focus, top layer, scroll lock, refetch và đổi route. Kết quả R1 xác nhận fixture CM-00 thiếu `createdAt` trong detail. Rail và các surface Admin còn chuyển động ở reduced. Hover nút “Xóa lọc” có thể mất hit-test ở mép. [Hồ sơ CM-00-R1](../../../Plan/customer-motion/CM-00-R1/README.md) · [Bản Context khớp manifest CM-00](../../../Plan/customer-motion/CM-00-R1/cm-00-documents/Customer-Motion-Context.md)

## CM-01 · 06/12/2026

Đinh Nhật Khôi phê duyệt CM-00 và CM-00-R1, chấp nhận R1-B01–B03 và R1-L01–L06, và cho phép triển khai CM-01. Customer shell dùng token motion qua CSS Module, feedback giữ nguyên vùng bấm và disclosure đóng tức thì. Reduced motion áp dụng riêng cho primitive Customer trong phase. Build và Playwright đã kiểm Customer/Guest, hồi quy Admin/Employee và Auth. **CM-01 APPROVED** sau audit độc lập của Đinh Nhật Khôi. [Hồ sơ CM-01](../../../Plan/customer-motion/CM-01/README.md) · [Bản Context khớp manifest R1](../../../Plan/customer-motion/CM-01/cm-00-r1-documents/Customer-Motion-Context.md)

## CM-02 · 06/12/2026

**APPROVED.** Đinh Nhật Khôi duyệt CM-02 sau audit độc lập 819 mục manifest, tám tệp source tái dựng từ diff và 1.369 artifact CM-00–CM-01. Chấp nhận visual parity 132/154 cặp trùng pixel, native dialog mở bằng fade và đóng tức thì, cùng giới hạn probe calendar và mô phỏng reflow 200%. [Hồ sơ CM-02](../../../Plan/customer-motion/CM-02/README.md) · [Bản Context khớp manifest CM-01](../../../Plan/customer-motion/CM-02/cm-01-documents/Customer-Motion-Context.md)

## CM-03 · 06/12/2026

**BLOCKED.** Motion cho `/my-bookings`, `/lookup` và các dialog Customer nằm trong candidate production `yf85-x0sUM68uD_PIGFep`. Playwright xác nhận parity nghiệp vụ và reduced motion trên fixture. Một probe tái hiện lỗi native Escape trong luồng đổi lịch chưa xác định kết quả trên cả baseline CM-02 lẫn CM-03. Gate giữ BLOCKED vì đường thử lại có thể biến mất. **CM-04 chưa bắt đầu.** [Hồ sơ CM-03](../../../Plan/customer-motion/CM-03/README.md) · [Bản Context khớp manifest CM-02](../../../Plan/customer-motion/CM-03/cm-02-documents/Customer-Motion-Context.md)

## CM-03-R1 · 06/12/2026

**READY FOR REVIEW.** `ModalDialog` cho phép Customer opt-in chặn native close trong pending và uncertain. `closedby="none"` ngăn close request ở browser hỗ trợ. Fallback giới hạn Escape vào dialog protected và xử lý trường hợp focus về `body` khi dialog đó là modal duy nhất. R1 giữ đường retry với cùng payload và idempotency key. CM-03 chờ Đinh Nhật Khôi nghiệm thu. CM-04 chưa bắt đầu. [Hồ sơ CM-03-R1](../../../Plan/customer-motion/CM-03-R1/README.md) · [Bản Context khớp manifest CM-03](../../../Plan/customer-motion/CM-03-R1/cm-03-documents/Customer-Motion-Context.md)
