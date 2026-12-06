# Tiến độ Customer và Authentication Motion

## CM-00 · 06/12/2026

Đã ghi nhận hai Git baseline, đối chiếu tài liệu Phase 00–07, kiểm tra route và motion source, thu thập bằng chứng Playwright và đọc frame Figma. Baseline gồm Guest, Anonymous, Customer, Employee và Admin. Các tương tác ghi dữ liệu dùng fixture tổng hợp. [Báo cáo CM-00](../../../Plan/customer-motion/CM-00/README.md) · [Kết quả kiểm tra](../../../Plan/customer-motion/CM-00/test-results.md)

| Phase | Trạng thái | Nội dung |
| --- | --- | --- |
| CM-00 | BLOCKED tại cổng nghiệm thu | Inventory, bằng chứng, giới hạn và kế hoạch thực hiện đã bàn giao |
| CM-01 | Chờ phê duyệt | Nền motion và khung Customer |
| CM-02 | Chờ phê duyệt | Lịch sân, đặt sân thành viên và vãng lai |
| CM-03 | Chờ phê duyệt | Lịch sử và tra cứu |
| CM-04 | Chờ phê duyệt | Hồ sơ và trợ lý |
| CM-05 | Chờ phê duyệt | Đăng nhập, đăng ký và đặt mật khẩu |
| CM-06 | Chờ phê duyệt | Motion audit cuối và hồi quy |

Hai repository và phạm vi file được đối chiếu với thời điểm bắt đầu. Tài liệu, script và ảnh CM-00 nằm trong [hồ sơ bên ngoài repo](../../../Plan/customer-motion/CM-00/README.md). Mỗi phase triển khai cần phê duyệt riêng. [Kiểm tra Git](../../../Plan/customer-motion/CM-00/git-baseline.md)

Ba tệp JSON Phase 04 ngoài Git đã được tái tạo và khôi phục từ fixture gốc trên source lịch sử. Có 28 ảnh trùng byte. Chưa có checksum để xác nhận JSON khôi phục trùng byte với bản trước sự cố. [Manifest khôi phục](../../../Plan/customer-motion/CM-00/phase04-restore.json)

## CM-00-R1 · 06/12/2026

**READY FOR REVIEW.** R1 giữ nguyên SHA-256 của 3.291 tệp Phase 00–07 và CM-00. Đã tái hiện và giải thích sáu timeout Quick Lookup và timeout route scope. Bộ mới đạt 12/12 cấu hình Admin/Employee, ca lỗi/thử lại và hai probe đối chứng. Đã xác minh pressed token sau transition và ghi hover edge cùng reduced motion là hành vi baseline. Năm đối chiếu Kindstep trực tiếp vẫn BLOCKED, có mapping bằng chứng nội bộ. CM-00 chưa được phê duyệt chuyển phase. CM-01 chưa bắt đầu. [Kết quả R1](../../../Plan/customer-motion/CM-00-R1/test-results.md) · [Bản Progress khớp manifest CM-00](../../../Plan/customer-motion/CM-00-R1/cm-00-documents/Customer-Motion-Progress.md)
