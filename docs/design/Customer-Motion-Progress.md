# Tiến độ Customer và Authentication Motion

## CM-00 · 06/12/2026

Đã ghi nhận hai Git baseline, đối chiếu tài liệu Phase 00–07, kiểm tra route và motion source, thu thập bằng chứng Playwright và đọc frame Figma. Baseline gồm Guest, Anonymous, Customer, Employee và Admin. Các tương tác ghi dữ liệu dùng fixture tổng hợp. [Báo cáo CM-00](../../../Plan/customer-motion/CM-00/README.md) · [Kết quả kiểm tra](../../../Plan/customer-motion/CM-00/test-results.md)

| Phase | Trạng thái | Nội dung |
| --- | --- | --- |
| CM-00 | APPROVED | Inventory, bằng chứng, giới hạn và kế hoạch đã được Đinh Nhật Khôi phê duyệt |
| CM-00-R1 | APPROVED | Đinh Nhật Khôi chấp nhận R1-B01–B03 và R1-L01–L06 |
| CM-01 | APPROVED | Nền motion và khung Customer, đã audit độc lập |
| CM-02 | APPROVED | Lịch sân, đặt sân thành viên và vãng lai, đã audit độc lập |
| CM-03 | CONDITIONALLY APPROVED | Đinh Nhật Khôi nghiệm thu có điều kiện cùng CM-03-R1 |
| CM-03-R1 | CONDITIONALLY APPROVED | Native close guard và retry đã được chấp nhận trong phạm vi kiểm |
| CM-04 | READY FOR REVIEW | Motion Hồ sơ và Trợ lý AI đã kiểm trên candidate production |
| CM-05 | Chưa bắt đầu | Đăng nhập, đăng ký và đặt mật khẩu |
| CM-06 | Chờ phê duyệt | Motion audit cuối và hồi quy |

Hai repository và phạm vi file được đối chiếu với thời điểm bắt đầu. Tài liệu, script và ảnh CM-00 nằm trong [hồ sơ bên ngoài repo](../../../Plan/customer-motion/CM-00/README.md). Mỗi phase triển khai cần phê duyệt riêng. [Kiểm tra Git](../../../Plan/customer-motion/CM-00/git-baseline.md)

Ba tệp JSON Phase 04 ngoài Git đã được tái tạo và khôi phục từ fixture gốc trên source lịch sử. Có 28 ảnh trùng byte. Chưa có checksum để xác nhận JSON khôi phục trùng byte với bản trước sự cố. [Manifest khôi phục](../../../Plan/customer-motion/CM-00/phase04-restore.json)

## CM-00-R1 · 06/12/2026

**APPROVED.** R1 giữ nguyên SHA-256 của 3.291 tệp Phase 00–07 và CM-00. Đã tái hiện và giải thích sáu timeout Quick Lookup và timeout route scope. Bộ mới đạt 12/12 cấu hình Admin/Employee, ca lỗi/thử lại và hai probe đối chứng. Đã xác minh pressed token sau transition và ghi hover edge cùng reduced motion là hành vi baseline. Năm đối chiếu Kindstep trực tiếp vẫn BLOCKED, có mapping bằng chứng nội bộ. [Kết quả R1](../../../Plan/customer-motion/CM-00-R1/test-results.md) · [Bản Progress khớp manifest CM-00](../../../Plan/customer-motion/CM-00-R1/cm-00-documents/Customer-Motion-Progress.md)

## CM-01 · 06/12/2026

**APPROVED.** Build production mới đã được xác minh. Playwright đạt 26/26 ca shell và 8/8 ca primitive, giữ parity ở 44 cặp ảnh, 12/12 ca staff mỗi build và 15/15 ca Quick Lookup. Type-check và API-error kiểm đúng. Lint giữ vấn đề baseline. SHA-256 của 3.377 tệp lịch sử được bảo toàn. Đinh Nhật Khôi đã kiểm 587/587 mục manifest và chấp nhận disclosure mở fade 200 ms, đóng tức thì. [Kết quả CM-01](../../../Plan/customer-motion/CM-01/test-results.md) · [Bản Progress khớp manifest R1](../../../Plan/customer-motion/CM-01/cm-00-r1-documents/Customer-Motion-Progress.md)

## CM-02 · 06/12/2026

**APPROVED.** Candidate `7hWf4vn5u2QofnId3vGSp` đạt 23/23 ca Courts, 11/11 ca đặt sân và 19/19 ca đo motion bổ sung. Đinh Nhật Khôi đã audit 819/819 mục manifest và chấp nhận 132/154 cặp ảnh trùng pixel cùng các giải thích và giới hạn đã ghi. [Kết quả CM-02](../../../Plan/customer-motion/CM-02/test-results.md) · [Bản Progress khớp manifest CM-01](../../../Plan/customer-motion/CM-02/cm-01-documents/Customer-Motion-Progress.md)

## CM-03 · 06/12/2026

**CONDITIONALLY APPROVED.** Candidate `yf85-x0sUM68uD_PIGFep` qua build, type-check, API-error, 26/26 ca lịch sử và tra cứu gốc, 17 ca bổ sung và 8/8 ca paint dialog trên mỗi build. Quick Lookup đạt 15/15 ca mỗi build và 15/15 cặp ảnh ổn định trùng pixel. 119/119 cặp visual CM-03 khớp computed geometry/style. Probe lặp Escape tái hiện lỗi uncertain đã xử lý trong R1. [Kết quả CM-03](../../../Plan/customer-motion/CM-03/test-results.md) · [Bản Progress khớp manifest CM-02](../../../Plan/customer-motion/CM-03/cm-02-documents/Customer-Motion-Progress.md)

## CM-03-R1 · 06/12/2026

**CONDITIONALLY APPROVED.** Build `1uiB0ymfYAKQUgeZ7b_W-` giữ native dialog và nút Thử lại qua chuỗi Escape từng làm mất retry trên Edge. Đinh Nhật Khôi đối chiếu 1.104 mục manifest, tái dựng hai source và hai tài liệu từ diff, xác nhận 3.672 artifact qua các ZIP trước và cho phép CM-04. Các giới hạn CM03-L01–L05 được nghiệm thu cùng R1. Checklist CM-06 ghi fallback ở browser thiếu `closedBy`, Firefox/WebKit, mobile thật, native Back và platform close request. [Kết quả CM-03-R1](../../../Plan/customer-motion/CM-03-R1/test-results.md) · [Giới hạn và checklist](Customer-Motion-Context.md#checklist-tương-thích-close-guard-cho-cm-06) · [Bản Progress khớp manifest CM-03](../../../Plan/customer-motion/CM-03-R1/cm-03-documents/Customer-Motion-Progress.md)

## CM-04 · 06/12/2026

**READY FOR REVIEW.** Candidate `nuJVDagIceiYppwaX2xL6` đạt 36/36 ca Profile/Chat và 20/20 ca đo bổ sung mỗi build, 4/4 ca Admin/Employee /account, 15/15 Quick Lookup và 2/2 exact + 6/6 close guard extended. 75/86 cặp ảnh trùng pixel, gồm mọi ảnh Staff và Auth trong ma trận. 11 cặp lệch nhẹ ở normal. 7.366 artifact lịch sử giữ checksum. CM-05 chưa bắt đầu. [Hồ sơ CM-04](../../../Plan/customer-motion/CM-04/README.md) · [Bản Progress khớp manifest CM-03-R1](../../../Plan/customer-motion/CM-04/cm-03-r1-documents/Customer-Motion-Progress.md)
