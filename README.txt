DẤU THIÊNG – BỐN MIỀN ĐẤT VIỆT · v6.0.0
Bản vá tích lũy từ 5.5.0 / 5.6.0

CÀI ĐẶT
1. Xuất bản lưu JSON ở trang chính của game cũ.
2. Giải nén ZIP đè lên thư mục có index.html của bản 5.6.0 (hoặc 5.5.0 đầy đủ), chọn thay thế.
3. Giữ thư mục Assets cũ: bản vá chỉ thay index.html, Assets/game.js, Assets/style.css. Không tải lại ảnh, âm thanh, font.
4. Mở index.html. Nếu đổi đường dẫn thư mục hoặc trình duyệt và không thấy tiến trình, nạp JSON đã xuất.
Các tệp .cjs, .txt chỉ dùng cho kiểm thử và hướng dẫn; không cần Node.js để chơi.

KHO DỰ TRỮ – Ô ĐỒ NGOÀI TÚI
- 48 vị trí món đồ dự trữ, bên dưới túi chính. Ô dự trữ không có hình dạng bắt buộc, mỗi vị trí chứa một món. PC 8 món/trang, điện thoại 6 món/trang.
- Kéo đồ từ túi xuống kho hoặc chọn món rồi nhấn Cất món đã chọn. Món mua/nhận từ chiến lợi phẩm, rương hay NPC có thể cất trực tiếp dù túi đầy; không mất thêm tiền.
- Chọn món trong kho rồi chạm ô trống của túi; cũng có thể kéo từ kho vào túi hoặc nhấn Đưa vào túi để đặt tại vị trí vừa đầu tiên. Nút Xoay giữ tác dụng khi chọn đồ dự trữ.
- Món dự trữ không cộng chỉ số, không ra chiêu, không tạo liên kết, không ghép đồ, không nhận hiệu ứng túi chuyên dụng. Có thể bán từ kho.
- Vật nguyền không cất được; phải giải tại chợ/suối. Kho khóa trong trận và khi kết thúc hồi. Vật phẩm không tự chuyển vào túi khi đánh.
- Khi tháo tạm món tăng máu tối đa, phần máu vượt trần được giữ riêng để hoàn trả nếu trang bị lại trong lúc sắp xếp, không sinh thêm máu. Phần này mất khi bắt đầu hành động gameplay khác như vào điểm mới, khai chiến, chữa trị, bán đồ hoặc lên hồi.
- Kho theo chuyến, lưu/nạp cùng hành trang, không mang xuyên chuyến mới. Tiến trình cũ tự tạo kho trống.

CÂN BẰNG
- So với 5.6.0, địch thường tăng máu 12–26%, công 14–28% theo độ sâu; tinh anh tăng 24% máu, 23% công; trùm tăng 25% máu và 20% công, vẫn giữ chiêu riêng. Hệ số Nhập môn/Tiêu chuẩn/Thử thách vẫn áp dụng.
- Đòn thường của người chơi dùng 68% Công (cũ 78%); kỹ năng và nội tại giữ nguyên.
- Tăng sức mạnh phối hợp trong túi: ngọc +8 sát thương (cũ +4), giáp +8 khiên (cũ +5), vạc +9 máu hồi (cũ +6), thuốc +3 tầng độc (cũ +2), sách +3 nhịp cháy (cũ +2), thú +25% xuyên giáp giữ nguyên. Mỗi loại vẫn chỉ tính một lần trên mỗi món, không ép build.
- Kẻ địch đã được khởi tạo trong trận đang lưu giữ chỉ số cũ cho đến khi gặp trận mới.
- Không bắt buộc người chơi phải có liên kết cụ thể; có thể đổi chiến thuật tự do. Địch ở chế độ Nhập môn nhẹ hơn.

5.7 – CHUYỆN GẶP LẠI
- Sáu người giúp đỡ có cơ hội gặp lại từ hồi sau nếu đã gặp ở hồi trước. Thạch Sanh, An Dương Vương, Tiên Dung, Yết Kiêu, Mỵ Châu, Từ Đạo Hạnh có lời thoại và quà/giúp đỡ riêng.
- Mỗi người có một lần gặp lại đặc biệt trong mỗi chuyến, ghi vào nhật ký, không nhận lặp. Vẫn có thể gặp NPC thường. Không giao chiến giữa các nhân vật truyền thuyết Việt.

5.8 – DẤU ẤN HÀNH TRÌNH
- Từng tướng có kỷ lục hồi cao nhất đã vượt, dấu ấn bốn hồi, dấu vượt mức Thử thách và bậc thử thách cao nhất khi tìm đủ bốn dấu.
- Mở Hệ thống → Dấu ấn hành trình; thành tích còn thấy trong bảng chọn tướng.
- Sổ thành tích tự lưu, nhập kỷ lục từ nhật ký cũ. Không tăng công, máu hay hiệu ứng chiến đấu. Giữ nguyên 22 kỹ năng lâu dài và điều kiện mở khóa tướng để không mất công người chơi cũ.

6.0 – KIỂM THỬ
- 13 bộ kiểm thử: khung túi, túi chuyên dụng, bản đồ 10.000 lần, gameplay cốt lõi, liên kết, NPC, chuyện, mở đầu, giao diện DOM PC/mobile, build tự do, phân trang, kho/tiến trình.
- 72 chuyến mô phỏng (12/tướng) ở Tiêu chuẩn, chưa nâng cấp lâu dài, chọn đồ và sắp xếp đơn giản: 36 chuyến thắng đủ 4 hồi (bản 5.6.0 trước đó 51/72). Kết quả chỉ là mô phỏng bot, không phải tỷ lệ thắng của người thật.
- 24 cặp thử cùng bộ trang bị, cùng hạt ngẫu nhiên, trùm Hồi I, rank 2: bố trí có liên kết 24/24 thắng, bố trí cố tách các món hỗ trợ 0/24. Kiểm tra mẫu cụ thể, không khẳng định mọi bố trí tốt đều thắng.
- Chưa kiểm tra trực quan bằng trình duyệt thực tế; máy thử không có trình duyệt đồ họa chạy được. UI được kiểm tra logic DOM và tệp HTML. Nên thử trên màn hình thật, đặc biệt thao tác kéo thả trên điện thoại.

6.4.0 – HÀNH TRANG & THẾ TRẬN
6.1: Cân đối Kiếm Gió, Nỏ Gỗ, Kiếm Sấm, Gươm Trừ Yêu, Bùa Hộ Thân, Lò Vàng. Thêm chỉ số sát thương gốc/giây/ô để so sánh giá trị không gian. Không thay kích thước món cũ: tránh phá hành trang đã lưu. Giảm cộng hưởng Mẫu Liễu Hạnh (hồi 8→6, đòn phụ 14→10).
6.2: 10 món có liên kết định hướng: trước mặt, ô chéo hoặc cách một ô. Xoay đổi hướng mũi tên; chọn món hoặc xem trước vị trí để thấy ô xanh lam và đối tác. Mỗi hiệu ứng hướng chỉ cộng một lần, kho dự trữ không tính. Liên kết thường và 34 công thức ghép tiếp tục hoạt động.
6.3: Ngư Tinh hở sườn 2 giây sau phá khiên (+20% đòn đánh); Hồ Tinh nhắm món sắp kích hoạt ở pha 1, món gây sát thương mạnh nhất ở pha 2; độc giảm 40% tái sinh Mộc Tinh nếu không cháy; Thuồng Luồng pha 2 luân phiên hàng đầu/đáy mỗi 3 đòn. Cảnh báo và nhật ký trận cập nhật theo cơ chế.
6.4: Mỗi phiên chợ bảo đảm một món thường ngẫu nhiên giảm xấp xỉ 20%, không dựa vào build. Giá hồi máu 10–16 đồng theo hồi trước giảm giá kỹ năng; đổi hàng 6–9 đồng; mua/hủy trả đúng số đồng. Giá bán thấp hơn giá mua. Quầy túi, 22 bảo vật, kho 48 món và lưu game được giữ nguyên.
Kết quả mô phỏng: 34/72 chuyến đơn giản thắng đủ 4 hồi (6.0: 36/72); từng tướng 5, 5, 7, 3, 8, 6 /12. Đây là kết quả của bot, không phải tỷ lệ người chơi. 24 cặp thử boss đầu có liên kết so với tách rời: 24/24 so với 0/24.
Cài đặt: sao lưu thư mục game, giải nén ZIP đè vào thư mục Dấu Thiêng v6.0.0 (giữ nguyên các ảnh, âm thanh, font và thư mục Assets cũ), mở index.html từ vị trí cũ để tiếp tục dùng localStorage. Không xóa dữ liệu trình duyệt. 15 bộ kiểm thử logic; chưa xác nhận bằng trình duyệt đồ họa thật.
