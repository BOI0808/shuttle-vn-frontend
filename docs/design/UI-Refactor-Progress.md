# Tiến độ refactor giao diện ShuttleVN

03/12/2026 · **Phase 00 được Đinh Nhật Khôi phê duyệt có điều kiện.** Chủ dự án cho phép thực hiện riêng Phase 01 và chấp nhận bốn giới hạn baseline được ghi bên dưới. [Bối cảnh, inventory và tiêu chí](UI-Refactor-Context.md)

| Phase | Trạng thái | Thay đổi trong repo frontend |
| --- | --- | --- |
| 00 · Discovery, Design Analysis & Baseline | Phê duyệt có điều kiện | `docs/design/UI-Refactor-Context.md`, `docs/design/UI-Refactor-Progress.md` |
| 01 · Customer UI Foundation | Chờ Đinh Nhật Khôi phê duyệt | Layout khách, điều hướng, tài khoản, hotline, khung `/courts`, landmark đặt sân và tài liệu |
| 02 · Authentication | Chưa bắt đầu | — |
| 03 · Court Discovery & Selection | Chưa bắt đầu | — |
| 04 · Booking Experience | Chưa bắt đầu | — |
| 05 · Booking Management & Lookup | Chưa bắt đầu | — |
| 06 · Profile & AI Assistant | Chưa bắt đầu | — |
| 07 · Final Audit & Regression | Chưa bắt đầu | — |

## Git lúc bắt đầu

| Repo | Branch và HEAD | Working tree và thay đổi có sẵn |
| --- | --- | --- |
| Frontend | `refactor/ui-refactor` · `a8e0a7674121aca98da902f79d55d74792cc6f83` | Sạch ban đầu, hơn upstream 1 commit. |
| Backend | `main` · `a0b38fc270249679bef9e5e796437497de802b1b` | Kém upstream 19 commit. Đã có thay đổi chưa stage `D ShuttleVNBackend.Api/Logs/log-20260917.txt`. |

## Kiểm tra kỹ thuật

| Kiểm tra | Kết quả baseline |
| --- | --- |
| `npm run type-check` | Pass. |
| `npm run check:api-error` | Pass 17 trường hợp. |
| `npm run build` | Pass với Next.js 16.3.8 khi truy cập được Google Fonts. Lần đầu trong sandbox lỗi tải Inter và Be Vietnam Pro, một giới hạn môi trường đã tái kiểm tra. |
| `npm run lint` | Lỗi có sẵn. Script gọi `next lint`, khiến Next coi `lint` là thư mục và báo `Invalid project directory provided`. |
| `npm run dev -- --hostname 127.0.0.1 --port 3017` | Chạy được. Playwright dùng phiên bản đã cache và Edge có sẵn. |
| Backend local | Lúc bắt đầu, `127.0.0.1:5062` từ chối kết nối và Docker Desktop Linux engine chưa chạy. Sau đó một tiến trình API local xuất hiện, `GET /openapi/v1.json` trả 200. Cấu hình mặc định backend trỏ tới DB ngoài loopback và chưa xác minh được kho dữ liệu của tiến trình đang chạy. |
| Design tools | Figma OAuth thành công, MCP đọc đúng file và trả metadata, design context, variables và ảnh. UI/UX Pro Max chạy `--design-system` và truy vấn UX về vùng chạm/lỗi form. Impeccable context 0.1.32 lỗi quyền tạo cache. Detector 0.1.27 có sẵn quét source và trả một advisory về motion của trợ lý. |

## Bằng chứng và vấn đề đã có

- [28 ảnh Playwright cục bộ](../../../Plan/phase-00-2026-12-03/playwright/) gồm Guest, Auth, Customer, Admin và Employee. Dùng desktop 1440×900, tablet 768×1024 và mobile 390×844 cho các mẫu đã chọn. [Manifest ảnh và route](../../../Plan/phase-00-2026-12-03/playwright/manifest.json)
- Guest truy cập trực tiếp các route công khai. Đường dẫn `/` và truy cập Guest vào `/dashboard`, `/my-bookings` đều kết thúc ở `/courts`. Ảnh `guest-*-api-offline.png` ghi nhận lỗi lúc API chưa chạy.
- Ảnh Customer/Admin/Employee dùng phản hồi API và cookie fixture chỉ trên loopback. Nhóm ảnh Auth dùng form thật và phản hồi 401 giả lập cho truy vấn phiên. Không có dữ liệu hoặc tài khoản production. Baseline ảnh chỉ chứng minh frontend render với đầu vào đã ghi, còn đăng nhập thật, kiểm soát quyền backend, ghi đặt sân, gửi OTP/email và SSE AI chưa được kiểm tra tích hợp.
- Ở 390 px, `/my-bookings` đo được 484 px và `/profile` 523 px chiều rộng tài liệu. Login hiện lỗi trường khi submit trống. Menu khách đóng bằng Escape, còn dialog chi tiết lịch sử vẫn mở sau Escape. [Kết quả tương tác](../../../Plan/phase-00-2026-12-03/playwright/interaction-manifest.json) · [Kết quả dialog](../../../Plan/phase-00-2026-12-03/playwright/dialog-manifest.json)
- [Bốn ảnh Figma nội bộ](../../../Plan/phase-00-2026-12-03/figma/) dùng cho đối chiếu trực quan. Giữ mặc định shared components và shell nội bộ, dùng biến hoặc variant có phạm vi khi triển khai phía khách. Baseline lấy Figma và thiết kế nội bộ đã duyệt làm chuẩn.

Phase 00 chỉ thêm hai tài liệu vào frontend. Backend giữ nguyên thay đổi có sẵn. Bốn giới hạn được chấp nhận khi duyệt gồm `next lint`, kiểm thử tích hợp backend thật, dữ liệu fixture dùng cho ảnh xác thực và Impeccable context trong sandbox.

## Phase 01 · Customer UI Foundation · 03/12/2026

Phase 01 triển khai trên `refactor/ui-refactor`, HEAD `a8e0a7674121aca98da902f79d55d74792cc6f83`. Lúc bắt đầu, working tree có hai tài liệu Phase 00 chưa được theo dõi. Backend vẫn ở `a0b38fc270249679bef9e5e796437497de802b1b`, cùng mục log đã bị xóa trước phiên này. Phạm vi diff frontend nằm trong nhóm route khách, các thành phần chỉ phục vụ khách và hai tài liệu. Root Layout, CSS toàn cục, Tailwind, package, auth, API và mã Admin/Employee giữ nguyên. Chưa commit, push hoặc merge.

### Thay đổi và công cụ thiết kế

| Tệp | Thay đổi |
| --- | --- |
| `src/app/(customer)/layout.tsx` | Khung khách, footer, liên kết bỏ qua header và một landmark nội dung. |
| `src/components/layout/customer.module.css` | Container tối đa 1440 px, lề 16/24/40 px. Điều khiển 44 px, focus theo nền, trạng thái hover/active/disabled và panel bo 12 px từ hệ token sẵn có. |
| `src/components/layout/CustomerNav.tsx` | Wordmark, điều hướng theo trạng thái đăng nhập, điểm gãy 768 px, vị trí hiện tại và menu mobile dạng disclosure. |
| `src/components/ui/UserMenu.tsx`, `LoginButton.tsx`, `HotlineLink.tsx` | Tuỳ chọn hồ sơ/lịch sử/đăng xuất, tên tài khoản co theo viewport, CTA đăng nhập và biến thể trình bày hotline. Tra cứu và trợ lý tiếp tục dùng mặc định của `HotlineLink`. |
| `src/app/(customer)/courts/CourtsClient.tsx` | Áp dụng container dùng chung cho phần chứa lưới hiện có. |
| `src/app/(customer)/booking/member-booking-client.tsx`, `booking/guest/guest-booking-client.tsx` | Đổi wrapper bên trong từ `main` sang `div` để dùng landmark của layout. |
| `docs/design/UI-Refactor-Context.md`, `docs/design/UI-Refactor-Progress.md` | Ghi duyệt có điều kiện, quyết định Phase 01, giới hạn và bằng chứng. |

- **Figma MCP** mở phiên OAuth đọc đúng file, lấy design context kèm ảnh `3325:442` và biến của `3325:442`, `3325:425`. Dùng footer `3325:432` trong context. Giữ thanh navy 64 px, wordmark Be Vietnam Pro, điều hướng Inter, CTA xanh và footer trắng. Ảnh Admin `3314:28` và Employee `3325:2585` từ Phase 00 là tham chiếu phụ cho nhận diện. [Node lịch sân](https://www.figma.com/design/oKgloxLTqAdsZG599iDolt/Nh%E1%BA%ADt-Kh%C3%B4i-s-team-library--Copy-?node-id=3325-442) · [Ảnh Figma Phase 00](../../../Plan/phase-00-2026-12-03/figma/)
- **UI/UX Pro Max** chạy `--design-system` cho `sports court booking reservation`, truy vấn `--domain ux` về thứ tự bàn phím, focus và vùng chạm, cùng `--stack nextjs` về điều hướng. Áp dụng thứ tự Tab theo bố cục, focus nhìn thấy, vùng chạm 44 px, khoảng cách 8 px giữa điều khiển chính và `next/link`. Bảng màu, font và cấu trúc lấy từ Figma vì kết quả thiết kế tổng hợp hướng đến landing page thể thao.
- **Impeccable** chạy launcher Windows. Engine 0.1.32 vẫn không tạo được cache trong sandbox. Một lần thử qua `IMPECCABLE_BIN` chạy được engine 0.1.27 và xác định đúng tệp layout, nhưng loader tìm ở gốc dự án nên không nhận `PRODUCT.md` và `DESIGN.md` trong `docs/ui-redesign`. Đọc trực tiếp hai tài liệu và áp dụng `operate`, `adapt`, `craft-floor` và rubric critique để rà thứ bậc, bố cục, độ tương phản, focus và độ dài tên. Detector 0.1.27 quét `src`, exit 0 và chỉ báo advisory `animate-bounce` đã có trong `ChatMessageItem.tsx`. [Kết quả detector](../../../Plan/phase-01-2026-12-03/impeccable-detect.json)

### Playwright và đối chiếu bảo vệ

Edge headless dùng cùng fixture sân, đơn, hồ sơ, cookie loopback, locale `vi-VN`, múi giờ `Asia/Ho_Chi_Minh`, giảm chuyển động và viewport 390×844, 768×1024, 1440×900. Chụp 25 ảnh route và 6 ảnh tương tác. Kiểm tra `/courts` cho cả Guest/Customer, `/lookup`, `/booking/guest`, `/booking`, `/my-bookings`, `/profile` và bốn ảnh bảo vệ. [Ảnh và trình chạy](../../../Plan/phase-01-2026-12-03/playwright/) · [Manifest](../../../Plan/phase-01-2026-12-03/playwright/manifest.json) · [Tổng quan trực quan](../../../Plan/phase-01-2026-12-03/playwright/customer-review.png)

| Kiểm tra | Kết quả |
| --- | --- |
| Guest desktop và mobile | Qua. Route bảo vệ chuyển về `/courts`. Liên kết lịch sân, tra cứu và đăng nhập đi đúng đích. Mobile menu mở bằng Enter, đóng bằng Escape, nhấp ngoài hoặc Tab ra khỏi menu. Focus trả về nút mở sau Escape. |
| Tài khoản Customer và tablet | Qua. Link hồ sơ, lịch sử và trạng thái active đúng route. Tab vào tùy chọn, Escape trả focus và mở menu tài khoản đóng điều hướng mobile. Tên rất dài vừa trong khung ở 320, 390, 480, 768, 1024 và 1440 px. |
| Hotline, footer và tiếp cận | Qua trong phạm vi shell. Hotline dùng `tel:19001234`. Liên kết bỏ qua điều hướng chuyển focus đến `main`. Kiểm tra outline 2 px qua bàn phím. Các cặp chữ chính đạt 13,55:1 (trắng/navy), 6,99:1 (trắng/CTA) và 7,69:1 (chữ phụ/footer). |
| Đăng xuất fixture | Qua. Kiểm tra nút chờ vô hiệu hóa, một POST `/api/auth/logout` và header CSRF từ cookie fixture. Phản hồi giả lập xóa cookie, đưa về `/courts` và hiển thị đăng nhập. Lần đầu nút mất focus làm panel đóng sớm, đã sửa và chạy lại. |
| Reflow và landmarks | Khung header/footer không tăng chiều rộng trang. `/booking` và `/booking/guest` còn một `main` ở ba viewport. Tại 390 px, `/my-bookings` vẫn rộng 484 px và `/profile` 523 px như Phase 00. |
| Admin Dashboard và Employee Schedule | Bốn ảnh desktop/mobile có **0 pixel khác** khi so với Phase 00. Ảnh lịch nhân viên cố định thời gian fixture để tái tạo khung giờ đang hiển thị. Lần chụp đầu có lỗi tải Material Symbols ở ảnh Employee. Đã chụp lại với font tải hoàn tất. [Đối chiếu pixel](../../../Plan/phase-01-2026-12-03/playwright/protected-comparison.json) |
| Console và mạng | Không có exception JavaScript hoặc HTTP lỗi ngoài `401 /api/auth/me` của Guest fixture. Manifest ghi một lỗi tải font QUIC đã phục hồi khi thử lại và một request chunk bị hủy trong lượt chạy. |

### Kiểm tra kỹ thuật

| Lệnh | Kết quả |
| --- | --- |
| `npm run type-check` | Qua. |
| `npm run check:api-error` | Qua 17 trường hợp. |
| `npm run build` | Qua với Next.js 16.3.8. |
| `npm run lint` | Lỗi baseline `Invalid project directory provided` do script gọi `next lint`. |
| `git diff --check` | Qua. Không có thay đổi dependency, cấu hình build hoặc dữ liệu fixture trong mã ứng dụng. |

### Giới hạn và phần chuyển tiếp

- **Phase 02** xử lý các `h1` thiếu ở trang xác thực. Kiểm tra auth trong Phase 01 chỉ đi theo link đăng nhập và truy vấn phiên bằng fixture.
- **Phase 04** xử lý ngữ nghĩa riêng của form đặt sân, gồm nhãn và lỗi trường. Phase 01 đã gỡ `main` lồng ở wrapper. Chưa chạy giao dịch đặt sân, xác nhận giá mới hoặc OTP thật.
- **Phase 05** xử lý tab lịch sử làm tràn ngang, `h1` và Escape trong chi tiết đơn. Lỗi Escape và timeout locator ở Phase 00 giữ nguyên trạng thái đã ghi vì Phase 01 chỉ kiểm tra đường vào lịch sử. Tra cứu thật, hủy/đổi đơn và hóa đơn chưa được chạy.
- **Phase 06** xử lý lưới `280px 1fr` làm hồ sơ tràn ngang, `h1` hồ sơ và advisory animation trợ lý. Chỉnh sửa hồ sơ, đổi mật khẩu và SSE chưa được kiểm chứng tích hợp.
- Backend thật, phiên xác thực thật và bảo vệ CSRF phía máy chủ vẫn chưa được xác minh. Bốn giới hạn Phase 00 còn được ghi nhận, gồm `next lint`, backend thật, ảnh xác thực dùng fixture và engine Impeccable được launcher yêu cầu trong sandbox.

**Phase 01 chờ phê duyệt. Phase 02 chưa bắt đầu.**
