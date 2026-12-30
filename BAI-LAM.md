# 📱 MINH CHỨNG KẾT QUẢ THỰC HÀNH

## 🏡 Ứng dụng Homestay quanh trường

| Thông tin | Nội dung |
|---|---|
| 👨‍🎓 Họ và tên | Lại Hữu Phúc |
| 🆔 MSSV | 0024419306 |
| 📚 Mã học phần | IN420308 |
| 📖 Môn học | Lập trình cho thiết bị di động |
| 📝 Đề kiểm tra | Đề số 01 |
| 💻 Công nghệ | React Native, TypeScript, Expo |
| 📱 Thiết bị thực nghiệm | iPhone |
| ⚙️ Môi trường chạy | Expo Go |

---

## 📑 Mục lục

- [Phần 1. Chức năng cơ bản](#phan1)
- [Phần 2. Chức năng nâng cao](#phan2)
- [Phần 3. Tổng hợp chức năng](#phan3)
- [Phần 4. Mã nguồn và báo cáo](#phan4)

---

<a id="phan1"></a>

# I. CHỨC NĂNG CƠ BẢN

## 1. Giao diện trang chủ và tải dữ liệu

Ứng dụng hiển thị danh sách homestay với đầy đủ thông tin
về tên, khu vực và giá phòng. Trong quá trình tải dữ liệu,
ứng dụng hiển thị hiệu ứng Skeleton Loading giúp người dùng
nhận biết trạng thái đang xử lý.

<table>
  <tr>
    <th width="50%">Giao diện trang chủ</th>
    <th width="50%">Hiệu ứng tải dữ liệu</th>
  </tr>
  <tr>
    <td align="center">
      <img src="./01-TrangChu.png" width="270" alt="Trang chủ">
    </td>
    <td align="center">
      <img src="./02-Loading.png" width="270" alt="Loading">
    </td>
  </tr>
  <tr>
    <td align="center">
      <i>Hình 01. Danh sách homestay</i>
    </td>
    <td align="center">
      <i>Hình 02. Hiệu ứng Skeleton Loading</i>
    </td>
  </tr>
</table>

### Chức năng minh chứng

- Hiển thị tiêu đề ứng dụng và mã số sinh viên.
- Hiển thị danh sách bằng FlatList.
- Bố trí giao diện bằng Flexbox.
- Hiển thị thông tin và giá phòng.
- Hiển thị trạng thái tải dữ liệu.

---

## 2. Tìm kiếm và yêu thích homestay

Người dùng có thể tìm kiếm homestay theo tên,
đồng thời đánh dấu những địa điểm mình quan tâm
bằng thao tác nhấn giữ hoặc nhấn nút yêu thích.

<table>
  <tr>
    <th width="50%">Tìm kiếm homestay</th>
    <th width="50%">Đánh dấu yêu thích</th>
  </tr>
  <tr>
    <td align="center">
      <img src="./03-TimKiem.png" width="270" alt="Tìm kiếm">
    </td>
    <td align="center">
      <img src="./04-YeuThich.png" width="270" alt="Yêu thích">
    </td>
  </tr>
  <tr>
    <td align="center">
      <i>Hình 03. Kết quả tìm kiếm</i>
    </td>
    <td align="center">
      <i>Hình 04. Homestay đã được yêu thích</i>
    </td>
  </tr>
</table>

### Chức năng minh chứng

- Tìm kiếm theo tên homestay.
- Không phân biệt chữ hoa và chữ thường.
- Cập nhật danh sách theo từ khóa.
- Nhấn giữ để thêm hoặc bỏ yêu thích.
- Hiển thị biểu tượng trái tim và trạng thái yêu thích.

---

## 3. Chi tiết homestay và đặt phòng

Khi lựa chọn một homestay, người dùng có thể xem
thông tin chi tiết, giá phòng, mô tả và khoảng cách
đến Trường Đại học Đồng Tháp trước khi đặt phòng.

<table>
  <tr>
    <th width="50%">Chi tiết homestay</th>
    <th width="50%">Giao diện đặt phòng</th>
  </tr>
  <tr>
    <td align="center">
      <img src="./05-ChiTiet.png" width="270" alt="Chi tiết homestay">
    </td>
    <td align="center">
      <img src="./06-DatPhong.png" width="270" alt="Đặt phòng">
    </td>
  </tr>
  <tr>
    <td align="center">
      <i>Hình 05. Thông tin chi tiết homestay</i>
    </td>
    <td align="center">
      <i>Hình 06. Biểu mẫu đặt phòng</i>
    </td>
  </tr>
</table>

### Chức năng minh chứng

- Điều hướng giữa các màn hình.
- Truyền dữ liệu homestay được lựa chọn.
- Hiển thị thông tin chi tiết.
- Tính khoảng cách đến trường.
- Nhập thông tin khách hàng.
- Lựa chọn dịch vụ ăn sáng.

---

## 4. Kiểm tra dữ liệu và xác nhận đặt phòng

Ứng dụng thực hiện kiểm tra dữ liệu đầu vào để
hạn chế sai sót trong quá trình đặt phòng.

Người dùng được xem lại thông tin trước khi
đồng ý xác nhận.

<table>
  <tr>
    <th width="50%">Kiểm tra dữ liệu</th>
    <th width="50%">Xác nhận đặt phòng</th>
  </tr>
  <tr>
    <td align="center">
      <img src="./07-KiemTraLoi.png" width="270" alt="Kiểm tra lỗi">
    </td>
    <td align="center">
      <img src="./08-XacNhan.png" width="270" alt="Xác nhận">
    </td>
  </tr>
  <tr>
    <td align="center">
      <i>Hình 07. Thông báo dữ liệu không hợp lệ</i>
    </td>
    <td align="center">
      <i>Hình 08. Hộp thoại xác nhận thông tin</i>
    </td>
  </tr>
</table>

### Các điều kiện kiểm tra

| Dữ liệu | Điều kiện hợp lệ |
|---|---|
| Họ tên | Không được để trống |
| Số điện thoại | Gồm 10 chữ số |
| Đầu số | Bắt đầu bằng số 0 |
| Ngày nhận phòng | Phải chọn ngày còn trống |
| Trạng thái phòng | Không được đặt trùng |

---

## 5. Kết quả đặt phòng thành công

Sau khi người dùng xác nhận thông tin hợp lệ,
ứng dụng quay về trang chủ và hiển thị thông báo
đặt phòng thành công.

<div align="center">
  <img src="./09-ThanhCong.png" width="290" alt="Đặt phòng thành công">
  <br>
  <i>Hình 09. Thông báo đặt phòng thành công</i>
</div>

### Chức năng minh chứng

- Xác nhận thông tin đặt phòng.
- Cập nhật trạng thái ngày đã đặt.
- Điều hướng trở về trang chủ.
- Hiển thị thông báo kết quả cho người dùng.

---

<a id="phan2"></a>

# II. CHỨC NĂNG NÂNG CAO

## 6. Hỗ trợ người khiếm thị và người mù màu

Chức năng được xây dựng nhằm nâng cao khả năng
tiếp cận ứng dụng cho người có thị lực yếu,
người gặp khó khăn trong việc phân biệt màu sắc
và người lớn tuổi.

<div align="center">
  <img src="./10-HoTroThiGiac.png" width="290" alt="Hỗ trợ thị giác">
  <br>
  <i>Hình 10. Chế độ hỗ trợ thị giác</i>
</div>

### Các tính năng hỗ trợ

- Tăng kích thước chữ.
- Tăng độ tương phản giữa chữ và nền.
- Sử dụng nền đen, chữ trắng và màu vàng nổi bật.
- Tăng kích thước vùng thao tác của nút bấm.
- Hiển thị trạng thái bằng chữ và biểu tượng.
- Hỗ trợ trình đọc màn hình.
- Tích hợp đọc thông tin bằng giọng nói tiếng Việt.
- Hỗ trợ dừng đọc khi cần thiết.
- Giảm hiệu ứng chuyển động.

### Kiến thức áp dụng

- React Context.
- useState và useContext.
- AccessibilityInfo.
- AccessibilityLabel.
- AccessibilityRole.
- Expo Speech.

### Mã nguồn liên quan

- [App.tsx](../App.tsx)
- [Vision.tsx](../components/Vision.tsx)
- [HomestayCard.tsx](../components/HomestayCard.tsx)

---

## 7. Bộ lọc và gợi ý homestay phù hợp

Chức năng hỗ trợ người dùng tìm kiếm nơi lưu trú
dựa trên ngân sách, khoảng cách và nhu cầu cá nhân.

Ứng dụng sử dụng thuật toán tính điểm có trọng số
để đề xuất các homestay phù hợp.

<table>
  <tr>
    <th width="50%">Bộ lọc và sắp xếp</th>
    <th width="50%">Gợi ý homestay</th>
  </tr>
  <tr>
    <td align="center">
      <img src="./11-BoLoc.png" width="270" alt="Bộ lọc">
    </td>
    <td align="center">
      <img src="./12-GoiY.png" width="270" alt="Gợi ý homestay">
    </td>
  </tr>
  <tr>
    <td align="center">
      <i>Hình 11. Bộ lọc theo nhu cầu</i>
    </td>
    <td align="center">
      <i>Hình 12. Đề xuất homestay theo tỷ lệ phù hợp</i>
    </td>
  </tr>
</table>

### Tiêu chí lựa chọn

- Ngân sách tối đa mỗi đêm.
- Khoảng cách tối đa đến trường.
- Ưu tiên giá rẻ.
- Ưu tiên gần trường.
- Cân bằng giữa giá và khoảng cách.

### Trọng số tính điểm

| Mức độ ưu tiên | Giá phòng | Khoảng cách |
|---|---:|---:|
| Giá rẻ | 80% | 20% |
| Cân bằng | 50% | 50% |
| Gần trường | 20% | 80% |

### Nguyên lý hoạt động

1. Tiếp nhận các tiêu chí từ người dùng.
2. Loại bỏ những homestay vượt giới hạn.
3. Tính điểm giá phòng và khoảng cách.
4. Tính tổng điểm theo trọng số.
5. Sắp xếp điểm từ cao xuống thấp.
6. Đề xuất tối đa 3 homestay phù hợp nhất.

### Mã nguồn liên quan

- [HomeScreen.tsx](../screens/HomeScreen.tsx)
- [Planner.tsx](../components/Planner.tsx)
- [planner.ts](../utils/planner.ts)

---

## 8. Sơ đồ khoảng cách và tính chi phí di chuyển

Đây là chức năng giúp sinh viên so sánh chi phí
lưu trú và đi lại giữa các homestay trước khi
đưa ra quyết định đặt phòng.

<table>
  <tr>
    <th width="50%">Sơ đồ khoảng cách</th>
    <th width="50%">Tính chi phí di chuyển</th>
  </tr>
  <tr>
    <td align="center">
      <img src="./13-SoDo.png" width="270" alt="Sơ đồ khoảng cách">
    </td>
    <td align="center">
      <img src="./14-ChiPhi.png" width="270" alt="Tính chi phí">
    </td>
  </tr>
  <tr>
    <td align="center">
      <i>Hình 13. So sánh khoảng cách đến trường</i>
    </td>
    <td align="center">
      <i>Hình 14. Ước tính tổng chi phí một ngày</i>
    </td>
  </tr>
</table>

### 8.1. Sơ đồ khoảng cách

- Lấy Trường Đại học Đồng Tháp làm vị trí tham chiếu.
- Tính khoảng cách dựa trên tọa độ địa lý.
- Sắp xếp homestay từ gần đến xa.
- Biểu diễn khoảng cách bằng độ dài thanh.
- Cho phép xem nhanh thông tin từng homestay.

### 8.2. Tính chi phí di chuyển

Người dùng có thể lựa chọn phương tiện
và số chuyến khứ hồi trong ngày để tính
tổng chi phí dự kiến.

| Phương tiện | Vận tốc giả định | Đơn giá giả định |
|---|---:|---:|
| Đi bộ | 5 km/h | 0 đ/km |
| Xe máy | 30 km/h | 700 đ/km |
| Xe ôm | 25 km/h | 5.000 đ/km |

### Công thức tính

**Tổng quãng đường**

    Khoảng cách × 2 × Số chuyến khứ hồi

**Chi phí di chuyển**

    Tổng quãng đường × Đơn giá phương tiện

**Thời gian di chuyển**

    Tổng quãng đường / Vận tốc × 60

**Tổng chi phí dự kiến**

    Giá phòng một đêm + Chi phí di chuyển

### Ý nghĩa thực tế

Chức năng giúp sinh viên cân nhắc giữa giá phòng
và chi phí đi lại, từ đó lựa chọn nơi lưu trú
phù hợp với điều kiện tài chính.

### Mã nguồn liên quan

- [DetailScreen.tsx](../screens/DetailScreen.tsx)
- [Planner.tsx](../components/Planner.tsx)
- [planner.ts](../utils/planner.ts)
- [distance.ts](../utils/distance.ts)

---

## 9. Lịch đặt phòng 7 ngày và chống đặt trùng

Ứng dụng hỗ trợ lựa chọn ngày nhận phòng
trong 7 ngày liên tiếp kể từ ngày hiện tại.

Sau khi xác nhận đặt phòng thành công,
ngày đã đặt sẽ bị khóa đối với homestay tương ứng
trong phiên sử dụng hiện tại.

<table>
  <tr>
    <th width="50%">Lịch đặt phòng 7 ngày</th>
    <th width="50%">Chống đặt trùng</th>
  </tr>
  <tr>
    <td align="center">
      <img src="./15-LichDatPhong.png" width="270" alt="Lịch đặt phòng">
    </td>
    <td align="center">
      <img src="./16-ChongDatTrung.png" width="270" alt="Chống đặt trùng">
    </td>
  </tr>
  <tr>
    <td align="center">
      <i>Hình 15. Lựa chọn ngày nhận phòng</i>
    </td>
    <td align="center">
      <i>Hình 16. Trạng thái ngày đã đặt</i>
    </td>
  </tr>
</table>

### Trạng thái lịch đặt phòng

| Trạng thái | Ý nghĩa | Cho phép chọn |
|---|---|---|
| 🟢 Còn trống | Phòng có thể đặt | Có |
| 🔵 Đã chọn | Ngày đang lựa chọn | Có |
| ⚪ Hết phòng | Ngày giả lập hết phòng | Không |
| 🔒 Đã đặt | Ngày đã xác nhận đặt phòng | Không |

### Nguyên lý hoạt động

- Sử dụng Date để tạo danh sách 7 ngày.
- Kết hợp mã homestay và ngày nhận phòng thành khóa riêng.
- Sử dụng Set để lưu danh sách khóa đã đặt.
- Kiểm tra trạng thái trước khi xác nhận.
- Khóa những ngày không còn khả dụng.
- Cập nhật trạng thái sau khi đặt thành công.

### Mã nguồn liên quan

- [BookingScreen.tsx](../screens/BookingScreen.tsx)
- [planner.ts](../utils/planner.ts)

---

<a id="phan3"></a>

# III. TỔNG HỢP CHỨC NĂNG

## 1. Chức năng cơ bản

| STT | Chức năng | Minh chứng |
|---|---|---|
| 01 | Mở ứng dụng | Hình 01 |
| 02 | Thẻ homestay | Hình 01 |
| 03 | Danh sách và tải dữ liệu | Hình 01, 02 |
| 04 | Tìm kiếm | Hình 03 |
| 05 | Chi tiết homestay | Hình 05 |
| 06 | Đặt phòng | Hình 06, 07 |
| 07 | Xác nhận đặt phòng | Hình 08, 09 |
| 08 | Cử chỉ và yêu thích | Hình 04 |

## 2. Chức năng nâng cao

| STT | Chức năng | Minh chứng |
|---|---|---|
| 01 | Hỗ trợ người khiếm thị và mù màu | Hình 10 |
| 02 | Bộ lọc và sắp xếp | Hình 11 |
| 03 | Gợi ý homestay theo điểm phù hợp | Hình 12 |
| 04 | Sơ đồ khoảng cách trực quan | Hình 13 |
| 05 | Ước tính chi phí di chuyển | Hình 14 |
| 06 | Lịch đặt phòng và chống đặt trùng | Hình 15, 16 |

## 3. Giới hạn hiện tại

- Dữ liệu homestay sử dụng dữ liệu mẫu.
- Khoảng cách được tính theo đường chim bay.
- Chi phí di chuyển sử dụng đơn giá giả định.
- Trạng thái hết phòng được mô phỏng.
- Thông tin đặt phòng được lưu trong bộ nhớ của phiên sử dụng.
- Chức năng giọng nói phụ thuộc vào thiết bị và cấu hình âm thanh.
- Ảnh chụp minh họa giao diện, các chức năng tương tác và âm thanh cần được kiểm tra trực tiếp trên ứng dụng.

---

<a id="phan4"></a>

# IV. MÃ NGUỒN VÀ BÁO CÁO

| Tài liệu | Đường dẫn |
|---|---|
| 📄 Báo cáo bài làm | [BAI-LAM.md](../BAI-LAM.md) |
| 📱 Khởi tạo ứng dụng | [App.tsx](../App.tsx) |
| 🏠 Màn hình trang chủ | [HomeScreen.tsx](../screens/HomeScreen.tsx) |
| 📋 Màn hình chi tiết | [DetailScreen.tsx](../screens/DetailScreen.tsx) |
| 📅 Màn hình đặt phòng | [BookingScreen.tsx](../screens/BookingScreen.tsx) |
| 🏡 Thẻ homestay | [HomestayCard.tsx](../components/HomestayCard.tsx) |
| 👁️ Hỗ trợ thị giác | [Vision.tsx](../components/Vision.tsx) |
| 🧩 Giao diện nâng cao | [Planner.tsx](../components/Planner.tsx) |
| ⚙️ Thuật toán nâng cao | [planner.ts](../utils/planner.ts) |
| 📍 Tính khoảng cách | [distance.ts](../utils/distance.ts) |
| 📂 Dữ liệu homestay | [homestays.ts](../data/homestays.ts) |

---

<div align="center">

**TRƯỜNG ĐẠI HỌC ĐỒNG THÁP**

**Học phần IN4203 - Lập trình cho thiết bị di động**

**Sinh viên thực hiện: Lại Hữu Phúc - 0024419306**

[⬆️ Quay về thư mục chính](../)

</div>