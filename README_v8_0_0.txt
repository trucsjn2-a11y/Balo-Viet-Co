DẤU THIÊNG v8.0.0 — PUBLIC BETA (bản vá từ v7.7.0)

CÀI ĐẶT
1. Sao lưu thư mục game và xuất bản lưu JSON từ phiên bản cũ.
2. Giải nén ZIP này đè lên thư mục Dấu Thiêng v7.7.0. Giữ nguyên mọi ảnh, âm thanh, font trong Assets.
3. Chơi offline bằng index.html như trước. Bản lưu của v7.7.0 vẫn dùng cùng khóa; bản đồ đang đi không bị tạo lại.
4. Để dùng tài khoản và bảng xếp hạng, cài Python 3.10+ rồi chạy Chay_Online.bat hoặc python server.py.
   Mở http://127.0.0.1:8080 trong trình duyệt. Nếu chuyển từ file:// sang localhost, xuất bản lưu JSON từ bản cũ và nhập ở trang mới, vì mỗi nguồn trình duyệt lưu riêng.
5. Đăng ký tên chữ/số/gạch dưới, 3–24 ký tự; mật khẩu tối thiểu 8 ký tự. Dùng mục Tài khoản để lưu/tải thủ công. Không tự đồng bộ hoặc ghi đè ngoài xác nhận.
   File data/dau_thieng.sqlite3 là dữ liệu máy chủ: sao lưu định kỳ, không đưa vào Assets hoặc chia sẻ công khai.

v7.8: 10 vùng trong 4 hồi; 36 tổ hợp chuyến đi. Hồi I Hồ Tây/Cổ Loa; II Biển Đông/Bạch Đằng/Vịnh Rồng; III Phong Châu/Tản Viên/Hoa Lư; IV Đầm Giao Long/Chín Rồng.
Mỗi hồi 24 nút, một lượt chọn 7 chặng. 6 chuyện địa phương, tên và thoại trùm theo vùng, nền tranh và sprite cũ tái sử dụng. Boss ẩn 6 sao xuất hiện ngẫu nhiên 17% ở mỗi hồi II–IV, ở nhánh tùy chọn; có thưởng thêm 25 đồng, bảo vật tinh anh và chiến lợi phẩm.
v7.9: kiểm thử 144 lượt mô phỏng theo 6 hóa thân; duy trì sức mạnh nền v7.7 để không tăng khó đồng loạt, bổ sung rủi ro tùy chọn. Không phải dữ liệu playtest người thật.
v8.0: thử thách mỗi ngày theo ngày Việt Nam, cùng hóa thân/mầm ngẫu nhiên ban đầu, không dùng nâng cấp lâu dài. Lưu riêng trên thiết bị, một chuyến/ngày theo thiết kế; kết thúc hoặc thua mới gửi điểm. Không thể tiếp tục ngày trước trong chế độ này. Bảng xếp hạng theo số hồi rồi số chặng, một kết quả/tài khoản/ngày.

GIỚI HẠN BETA
Máy chủ Python/SQLite chạy local mặc định. Chưa public Internet, chưa có multiplayer, email khôi phục, đồng bộ tự động hoặc chống gian lận; kết quả ngày do client báo. Không chạy public trực tiếp: cần hosting, HTTPS reverse proxy, Host phải khớp origin, cấu hình --origin https://ten-mien, sao lưu DB, giám sát và rà soát bảo mật trước khi mời người lạ. Không dùng tài khoản/mật khẩu đang dùng ở dịch vụ khác.
Kiểm thử tự động logic/DOM giả lập và HTTP; chưa xác nhận mọi kích cỡ màn hình với trình duyệt thật hoặc test nhiều người mạng công cộng.
