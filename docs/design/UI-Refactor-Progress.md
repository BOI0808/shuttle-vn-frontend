# Tiến độ refactor giao diện ShuttleVN

03/12/2026 · **Phase 00 được Đinh Nhật Khôi phê duyệt có điều kiện.** Chủ dự án cho phép thực hiện riêng Phase 01 và chấp nhận bốn giới hạn baseline được ghi bên dưới. [Bối cảnh, inventory và tiêu chí](UI-Refactor-Context.md)

| Phase | Trạng thái | Thay đổi trong repo frontend |
| --- | --- | --- |
| 00 · Discovery, Design Analysis & Baseline | Phê duyệt có điều kiện | `docs/design/UI-Refactor-Context.md`, `docs/design/UI-Refactor-Progress.md` |
| 01 · Customer UI Foundation | Phê duyệt có điều kiện | Layout khách, điều hướng, tài khoản, hotline, khung `/courts`, landmark đặt sân và tài liệu |
| 02 · Authentication | Chờ Đinh Nhật Khôi phê duyệt | Layout xác thực, Login, Register, Set Password, gửi lại liên kết và tài liệu |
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

**Phase 01 được Đinh Nhật Khôi phê duyệt có điều kiện ngày 03/12/2026.** Chủ dự án cho phép thực hiện riêng Phase 02 và giữ các giới hạn đã chấp nhận.

## Phase 02 · Authentication UI Refactor · 03/12/2026

Frontend bắt đầu ở `refactor/ui-refactor`, HEAD `5b5766e9ae8c5dc16dd4dfcd6f1a9a7ea2d0ef02`, cây làm việc sạch. `customer.module.css` và hai tài liệu thiết kế đều đã được Git theo dõi ở HEAD đó. Backend chỉ đọc, vẫn ở `a0b38fc270249679bef9e5e796437497de802b1b` với mục xóa log có từ trước. Phase 02 không stage, commit, push, merge hay chỉnh UI Customer, Admin, Employee.

### Tệp và quyết định

| Tệp | Nội dung |
| --- | --- |
| `src/app/(auth)/layout.tsx`, `login/page.tsx`, `register/page.tsx`, `set-password/page.tsx` | Header xác thực, nội dung từng trang, một H1 và một landmark chính. |
| `src/app/(auth)/auth.module.css`, `racket.svg` | CSS chỉ áp dụng cho auth và SVG gốc từ Figma, đóng gói thành tài nguyên tĩnh của Next.js. |
| `src/components/auth/AuthPage.tsx`, `AuthField.tsx` | Khung dùng lại cho ba trang, input có labels, autofill, lỗi gắn với trường và nút hiện mật khẩu bằng bàn phím. |
| `src/components/auth/LoginForm.tsx`, `RegisterForm.tsx`, `SetPasswordForm.tsx`, `ResendSetupLinkButton.tsx` | Phản hồi chờ, lỗi, thành công và hỗ trợ kích hoạt trong form. |
| `docs/design/UI-Refactor-Context.md`, `UI-Refactor-Progress.md` | Quyết định, phạm vi đã duyệt, kiểm tra và liên kết bằng chứng. |

- **Figma MCP** dùng kết nối OAuth, đọc metadata section `3325:112`, design context và variables của bảy node `118/119/121/122/124/125/126`, lưu tám ảnh, xuất SVG qua Figma Use ở `3325:145`. Ba frame mặc định là desktop, ba frame ghép cặp là bảng trạng thái. CSS kế thừa màu, font và bán kính hiện có. Trên mobile/tablet đưa hướng dẫn cần thiết vào form. [Tham chiếu Figma](../../../Plan/phase-02-2026-12-03/figma/)
- **UI/UX Pro Max** đã chạy ba truy vấn `--domain ux` về nhãn, lỗi, khôi phục, autofill, paste OTP/mật khẩu, bàn phím, vùng chạm và phản hồi tải. Truy vấn `--stack nextjs` bổ sung kiểm tra triển khai. Áp dụng nhãn rõ ràng, lỗi theo trường, giữ giá trị sau lỗi, thứ tự Tab, vùng chạm 44 px và thông báo ngay cạnh thao tác. [Kết quả truy vấn](../../../Plan/phase-02-2026-12-03/ui-ux-pro-max.txt)
- **Impeccable** chạy launcher 0.1.32 một lần và vẫn bị chặn tạo cache. Đọc trực tiếp PRODUCT/DESIGN và áp dụng hướng dẫn theo comp, Operate, Craft Floor và rubric critique. Detector 0.1.27 chạy trực tiếp trên `src`, exit 0 với advisory `animate-bounce` ngoài nhóm auth. Engine 0.1.27 vẫn cần cung cấp ngữ cảnh thủ công ở cấu trúc repo này. [Detector](../../../Plan/phase-02-2026-12-03/impeccable-detect.json)
- **Luồng xác thực** tiếp tục dùng Cookie/HttpOnly, CSRF, Zustand, React Query, Axios, route, payload và validation hiện có. Gỡ liên kết giả “Quên mật khẩu?”. Register giữ xác nhận mật khẩu và 6 ký tự tối thiểu theo schema, giữ cơ chế backend từ chối gửi lại khi còn mã OTP. Set Password giữ cơ chế đọc/xóa token và gửi lại 60 giây hoặc theo `Retry-After`. [Bối cảnh auth](UI-Refactor-Context.md#giao-diện-xác-thực-trong-phase-02)

### Kiểm tra trực quan, tương tác và khả năng truy cập

- **Playwright** qua 13 kịch bản ở Edge 158.0.4370.45 và 12 lượt chụp ở 320 × 600, 390 × 844, 768 × 1024, 1440 × 900. Đã xem ảnh mặc định cùng bảng Figma và các ảnh trạng thái lỗi, chờ, kích hoạt, OTP và gửi lại. Header SVG ban đầu bị proxy chuyển hướng khi phục vụ từ `public`. Đã sửa bằng cách import asset SVG của Next.js, giữ nguyên proxy và xác minh ảnh tải đủ 28 × 28 ở tất cả viewport. [Tổng quan ảnh](../../../Plan/phase-02-2026-12-03/screenshot-overview.png) · [Manifest](../../../Plan/phase-02-2026-12-03/playwright/interaction-manifest.json)
- **Login** đã kiểm tra submit trống, sai định dạng email, Tab và focus, dán và hiện/ẩn mật khẩu, chờ submit, sai thông tin xác thực, chưa kích hoạt, gửi lại và bộ đếm 60 giây, chuyển hướng thật của frontend theo phản hồi fixture Customer/Employee/Admin.
- **Register** đã kiểm tra trường bắt buộc, email/điện thoại sai, mật khẩu và xác nhận, gửi OTP và chờ, dán mã bắt đầu bằng 0, HTTP 409 khi mã trước còn hiệu lực, email trùng, mã sai/hết hạn, giữ dữ liệu, chờ đăng ký và chuyển về Login.
- **Set Password** đã kiểm tra token tổng hợp và xóa khỏi URL, thiếu token, token bị API từ chối, email dài, lỗi mạng, password mismatch và hiện/ẩn, gửi lại, bộ đếm mặc định và HTTP 429 `Retry-After`, trạng thái chờ và chuyển về Login sau khi thành công.
- **Khả năng truy cập** có một `main`, một `h1`, labels và autocomplete ở ba route. Kiểm tra liên kết lỗi, focus ở trường sai hoặc thông báo mất hiệu lực, vùng chạm 44 px, prefers-reduced-motion và reflow ở 320 CSS px. Tương phản đo trên trang mặc định lần lượt là 3,24:1 cho viền input, 5,35:1 cho placeholder, 13,55:1 cho chữ trong input và 6,99:1 cho CTA chính. Các kiểm tra trong trình duyệt chỉ bao phủ các tiêu chí được ghi. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- **Critique Impeccable** ghi nhận hành động chính dễ nhận biết, nhãn và lỗi theo trường, OTP và hướng dẫn kích hoạt vẫn thấy ở màn hình hẹp, form đăng ký cuộn được. Hai lượt rà ảnh phát hiện SVG khách bị chuyển hướng và nút DevTools che phần form trong ảnh dev. Đã dùng SVG đóng gói và chụp lại auth trên bản production, rồi kiểm tra chuỗi thao tác bằng bàn phím, thông báo dài và các trạng thái vô hiệu hóa.
- **Console và mạng** không có exception JavaScript. Manifest ghi HTTP 401 fixture khi truy vấn phiên khách, các lỗi HTTP được thử có chủ đích và một request ngắt mạng giả lập. Không gửi email và không có yêu cầu thay đổi dữ liệu backend thật.

### Đối chiếu giao diện bảo vệ

Admin Dashboard và Employee Schedule ở desktop/mobile có 0 pixel khác so với mỗi baseline Phase 00 và Phase 01. Với `/courts` Guest và Customer, desktop/mobile có 0 pixel khác so với Phase 01. Tablet lệch 8.810 pixel mỗi ảnh, giới hạn trong vùng hero y=64–323, mức chênh màu tối đa 3/255 trên một kênh và 11 pixel mỗi ảnh chênh hơn 1/255. Header, điều hướng, lưới sân và footer khớp pixel. Thời gian fixture được cố định theo bằng chứng trước để so đúng vị trí khung giờ. [Kết quả đối chiếu](../../../Plan/phase-02-2026-12-03/playwright/protected-comparison.json)

### Kiểm tra kỹ thuật và giới hạn

| Lệnh | Kết quả |
| --- | --- |
| `npm run type-check` | Qua. |
| `npm run check:api-error` | Qua 17 trường hợp. |
| `npm run build` | Qua với Next.js 16.3.8. Lần chạy trong sandbox gặp `spawn EPERM`, sau đó build với quyền khởi chạy tiến trình con. |
| `git diff --check` | Qua. Patch kèm đủ bốn tệp mới, không stage. |
| `npm run lint` | Baseline vẫn lỗi `Invalid project directory provided` do `next lint`. |

Chưa chạy tích hợp backend thật, phiên xác thực thật, xác minh CSRF ở máy chủ, phát email/OTP thật, trình đọc màn hình hoặc bàn phím và trình quản lý mật khẩu trên thiết bị thật. Không có môi trường test backend an toàn kèm tài khoản được xác nhận. Bằng chứng Playwright dùng fixture. Hạn chế Impeccable 0.1.32 và ngữ cảnh thủ công của 0.1.27 tiếp tục được ghi nhận. [Bằng chứng và cách chạy lại](../../../Plan/phase-02-2026-12-03/README.md) · [Patch đầy đủ](../../../Plan/phase-02-2026-12-03/phase-02.patch)

### Điều chỉnh để giảm cuộn

Giảm khoảng đệm dọc, căn khung desktop theo chiều cao khả dụng, đưa nút OTP cạnh email và ghép các trường liên quan của Register ở màn hình rộng. Playwright xác nhận trạng thái ban đầu của cả ba trang vừa viewport ở 1280 × 720, 1366 × 768, 1440 × 900, 768 × 1024, 375 × 812 và 390 × 844. Trang tiếp tục cuộn khi nội dung dài vượt khung, ví dụ Register ở 375 × 667. [Ảnh Register desktop](../../../Plan/phase-02-2026-12-03/viewport-fit/register-1280x720.png) · [Ảnh Register mobile](../../../Plan/phase-02-2026-12-03/viewport-fit/register-375x812.png) · [Số đo](../../../Plan/phase-02-2026-12-03/viewport-fit/measurements.json)

**Phase 02 chờ Đinh Nhật Khôi phê duyệt.**
