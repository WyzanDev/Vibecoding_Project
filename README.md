# 🎓 Hệ Thống Quản Lý Sinh Viên

## Thông Tin Sinh Viên
| Trường | Thông tin |
|---|---|
| **Họ và tên** | Trần Thái Huy |
| **MSSV** | 23733431 |
| **Môn học** | Phát triển ứng dụng |

---

## 📋 Mô Tả Dự Án

Đây là một ứng dụng web full-stack dùng để quản lý sinh viên và lớp học. Dự án được xây dựng với **FastAPI** (Python) cho backend, **React JS** cho frontend và cơ sở dữ liệu **SQLite**.

Dự án được phát triển theo **2 giai đoạn**:
- **Giai đoạn 1 (MVP):** Các chức năng CRUD cơ bản (Thêm, Xem, Sửa, Xóa) cho sinh viên.
- **Giai đoạn 2 (Mở rộng):** Quản lý lớp học, tìm kiếm, xem thống kê, và xuất file CSV.

---

## 🛠 Công Nghệ Sử Dụng

| Thành phần | Công nghệ |
|---|---|
| **Frontend** | React JS (Vite) |
| **Backend** | FastAPI (Python) |
| **Database** | SQLite |
| **ORM** | SQLAlchemy |
| **API Format** | REST |

---

## 📂 Cấu Trúc Thư Mục (Chuẩn bị commit GitHub)

```
Vibecoding_Project/
├── .gitignore               # Loại bỏ các file không cần thiết (venv, node_modules, .db...)
├── README.md                # Tài liệu hướng dẫn này
├── backend/
│   ├── main.py              # File chạy chính của FastAPI + CORS
│   ├── database.py          # Cấu hình kết nối cơ sở dữ liệu SQLAlchemy
│   ├── seed_data.py         # Script tạo dữ liệu mẫu
│   ├── requirements.txt     # Các thư viện Python cần cài đặt
│   ├── models/              # Chứa các file định nghĩa bảng (Student, ClassModel)
│   ├── schemas/             # Chứa các file định nghĩa cấu trúc dữ liệu Pydantic
│   └── routers/             # Chứa các file định nghĩa API endpoints (students, classes)
└── frontend/
    ├── package.json         # Danh sách thư viện Node.js
    ├── vite.config.js       # Cấu hình Vite
    ├── index.html           # File HTML chính
    └── src/
        ├── main.jsx         # Điểm bắt đầu của ứng dụng React
        ├── App.jsx          # Cấu hình Router và layout chính
        ├── App.css          # Toàn bộ CSS của dự án
        ├── pages/           # Chứa các trang (Danh sách SV, Thêm/Sửa SV)
        ├── components/      # Chứa các thành phần UI (Form, Bảng, Thanh tìm kiếm...)
        └── services/        # File chứa các hàm gọi API (Axios)
```

---

## 🚀 Hướng Dẫn Cài Đặt & Chạy Dự Án

### Yêu cầu hệ thống
- **Python 3.9+**
- **Node.js 18+** và **npm**

### 1. Khởi chạy Backend

```bash
# Di chuyển vào thư mục backend
cd backend

# (Tùy chọn) Tạo và kích hoạt môi trường ảo (virtual environment)
# Trên Windows:
python -m venv venv
venv\Scripts\activate
# Trên macOS/Linux:
# python3 -m venv venv
# source venv/bin/activate

# Cài đặt các thư viện cần thiết
pip install -r requirements.txt

# Tạo dữ liệu mẫu vào database
python seed_data.py

# Chạy server backend
uvicorn main:app --reload --port 8000
```

Backend sẽ chạy tại: **http://localhost:8000**
Tài liệu API (Swagger UI) có sẵn tại: **http://localhost:8000/docs**

### 2. Khởi chạy Frontend

Mở một terminal **mới** (giữ terminal backend vẫn đang chạy).

```bash
# Di chuyển vào thư mục frontend
cd frontend

# Cài đặt các thư viện Node.js
npm install

# Chạy server frontend
npm run dev
```

Frontend sẽ chạy tại: **http://localhost:5173** (ấn `o` hoặc click vào link trong terminal để mở).

---

## ✅ Danh Sách Tính Năng

### Giai đoạn 1 — MVP
- [x] **Thêm sinh viên** — Biểu mẫu có kiểm tra hợp lệ (Mã SV, Tên, Năm sinh, Chuyên ngành, Điểm trung bình).
- [x] **Danh sách sinh viên** — Hiển thị dạng bảng.
- [x] **Sửa sinh viên** — Cập nhật thông tin sinh viên đã có.
- [x] **Xóa sinh viên** — Xóa với hộp thoại xác nhận.
- [x] **Kiểm tra dữ liệu** — Tránh trùng mã sinh viên, GPA phải từ 0 đến 4, các trường bắt buộc.
- [x] **Thông báo** — Hiển thị thông báo thành công hoặc lỗi rõ ràng.

### Giai đoạn 2 — Tính năng Mở Rộng
- [x] **Quản lý lớp học** — Bảng Class có mã lớp, tên lớp, giáo viên cố vấn.
- [x] **Mối quan hệ** — Mỗi sinh viên thuộc về 1 lớp.
- [x] **Chọn lớp** — Dropdown chọn lớp khi thêm hoặc sửa sinh viên.
- [x] **Tìm kiếm** — Tìm kiếm sinh viên theo tên không phân biệt hoa thường.
- [x] **Thống kê** — Hiển thị tổng số SV, GPA trung bình, số lượng SV theo chuyên ngành.
- [x] **Xuất file CSV** — Nút tải xuống toàn bộ dữ liệu sinh viên đưới dạng file `.csv`.
- [x] **Cột lớp học** — Hiển thị mã lớp trực tiếp trong bảng danh sách.

### Giai đoạn 3 — Quản lý Lớp học Nâng cao & Thống kê Trực quan
- [x] **Trang Quản lý Lớp Học riêng biệt** — Thêm, Xóa lớp học.
- [x] **Xóa theo chuỗi (Cascade Delete)** — Tự động xóa tất cả sinh viên nếu lớp học chứa sinh viên đó bị xóa.
- [x] **Bảng Thống Kê Nâng Cao (Chart.js)** — Biểu đồ tròn (theo chuyên ngành) và biểu đồ cột (theo lớp học).

---

## 🌱 Dữ Liệu Mẫu

Dữ liệu mẫu được tạo sẵn trong file `backend/seed_data.py`. Bạn có thể chạy lệnh `python seed_data.py` để tự động tạo dữ liệu vào SQLite.
- 4 Lớp học (VD: Computer Science 2024A)
- 10 Sinh viên minh họa kèm điểm số và chuyên ngành.

---

## 📝 API Endpoints

### Sinh viên (Students)
| Method | Endpoint | Định Nghĩa |
|---|---|---|
| GET | `/api/students/` | Danh sách sinh viên (Hỗ trợ `?search=`) |
| GET | `/api/students/{student_id}` | Lấy 1 sinh viên |
| POST | `/api/students/` | Thêm sinh viên |
| PUT | `/api/students/{student_id}` | Sửa sinh viên |
| DELETE | `/api/students/{student_id}` | Xóa sinh viên |
| GET | `/api/students/stats` | Lấy dữ liệu thống kê (SV, Lớp, GPA, Chuyên ngành) |
| GET | `/api/students/export/csv` | Tải xuống file CSV |

### Lớp học (Classes)
| Method | Endpoint | Định Nghĩa |
|---|---|---|
| GET | `/api/classes/` | Danh sách các lớp |
| GET | `/api/classes/{class_id}` | Lấy 1 lớp |
| POST | `/api/classes/` | Thêm lớp mới |
| PUT | `/api/classes/{class_id}` | Sửa lớp (Đang phát triển) |
| DELETE | `/api/classes/{class_id}` | Xóa lớp (Cascade Delete sinh viên) |

---

## 📓 Lịch Sử Triển Khai

| Giai đoạn | Mô Tả |
|---|---|
| **Giai đoạn 1** | Xây dựng MVP với các thao tác CRUD trên Sinh Viên. Tạo Backend FastAPI (SQLAlchemy, Pydantic) và Frontend React. |
| **Giai đoạn 2** | Thêm bảng Class vào Database (One-to-Many). Thêm dropdown chọn lớp khi tạo sinh viên, tính năng Tìm kiếm, Thống kê cơ bản và Xuất CSV. |
| **Giai đoạn 3** | Viết trang quản lý lớp học độc lập (Thêm/Xóa), cấu hình cascade delete trên Backend. Tích hợp `chart.js` và `react-chartjs-2` để hiển thị biểu đồ trực quan trong bảng thống kê. Tùy chỉnh CSS để bảng nhập thông tin canh giữa UI. |
