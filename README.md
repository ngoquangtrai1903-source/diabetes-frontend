# DiabeTwin: Hệ thống dự đoán nguy cơ tiểu đường bằng AI

DiabeTwin là ứng dụng web ước lượng nguy cơ mắc tiểu đường bằng mô hình học máy. Ứng dụng có hai chế độ:

- **Kiểm tra nguy cơ** dành cho người dùng, dựa trên thông tin nhân khẩu học, tiền sử bệnh và lối sống.
- **Cổng bác sĩ** dành cho nhân viên y tế, dựa trên chỉ số lâm sàng như HbA1c và đường huyết.

Mỗi kết quả đi kèm biểu đồ giải thích các yếu tố tác động (SHAP) và lời khuyên do AI sinh ra.

> **Lưu ý:** Kết quả chỉ mang tính tham khảo. Ứng dụng không thay thế chẩn đoán hay tư vấn của bác sĩ.

## Mục lục

- [Tính năng](#tính-năng)
- [Công nghệ](#công-nghệ)
- [Cấu trúc dự án](#cấu-trúc-dự-án)
- [Yêu cầu](#yêu-cầu)
- [Cài đặt và chạy](#cài-đặt-và-chạy)
- [Biến môi trường](#biến-môi-trường)
- [API backend](#api-backend)
- [Ngưỡng hiển thị mức rủi ro](#ngưỡng-hiển-thị-mức-rủi-ro)
- [Scripts](#scripts)
- [Triển khai](#triển-khai)
- [Lưu ý an toàn và y khoa](#lưu-ý-an-toàn-và-y-khoa)
- [Đóng góp](#đóng-góp)
- [Giấy phép](#giấy-phép)

## Tính năng

### Kiểm tra nguy cơ (người dùng)

- Quy trình 3 bước: thông tin cá nhân, tiền sử bệnh và lối sống.
- Tự động tính BMI và phân loại (thiếu cân, bình thường, thừa cân, béo phì).
- Gửi dữ liệu tới endpoint `POST /api/predict/home`.

### Cổng bác sĩ (lâm sàng)

- Form nhập liệu theo nhóm: thông tin cá nhân, tiền sử bệnh, chỉ số cơ thể và chỉ số lâm sàng.
- Hiển thị trạng thái tham chiếu của HbA1c và đường huyết ngay khi nhập.
- Kiểm tra dữ liệu đầu vào trước khi gửi.
- Gửi dữ liệu tới endpoint `POST /api/predict/clinical`.

### Kết quả phân tích

- Đồng hồ mức nguy cơ: thấp, trung bình hoặc cao.
- Biểu đồ tác động của từng yếu tố, phân biệt yếu tố làm tăng và làm giảm nguy cơ.
- Tổng hợp yếu tố rủi ro và yếu tố bảo vệ.
- Lời khuyên AI được chia theo mục, có mức ưu tiên.
- Chức năng in báo cáo.

### Khác

- Giao diện responsive cho điện thoại, máy tính bảng và máy tính để bàn.
- Chú trọng khả năng truy cập: nhãn form đầy đủ, ARIA, và trạng thái focus rõ ràng.
- Trang giới thiệu gồm sứ mệnh, mô hình AI và danh sách nghiên cứu liên quan.

## Công nghệ

| Thành phần | Công nghệ |
| --- | --- |
| Frontend | Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, lucide-react |
| Backend | FastAPI, Uvicorn, joblib, SHAP |
| Công cụ | pnpm, ESLint |
| Triển khai | Vercel (frontend) |

## Cấu trúc dự án

```text
.
├── app/                      # Các route (App Router)
│   ├── page.tsx              # Trang chủ
│   ├── user-prediction/      # Wizard kiểm tra nguy cơ
│   ├── doctor/               # Cổng bác sĩ
│   ├── about/                # Giới thiệu, mô hình và nghiên cứu
│   ├── api/predict/          # Route Next.js cũ, không được frontend gọi tới
│   ├── layout.tsx            # Layout, metadata, header và footer
│   └── icon.svg              # Favicon
├── components/
│   ├── home/                 # Các section của trang chủ
│   ├── forms/                # Trường form dùng chung
│   ├── charts/               # Đồng hồ rủi ro, biểu đồ tác động
│   ├── cards/                # Tổng hợp yếu tố, lời khuyên AI
│   ├── about/                # Tab của trang giới thiệu
│   ├── ui/                   # Button, Card, Badge, Alert, Logo
│   └── ...                   # Navigation, PatientForm, EnhancedResultsDisplay
├── lib/
│   ├── api.ts                # Client gọi backend
│   ├── bmi.ts                # Tính và phân loại BMI
│   ├── risk.ts               # Ngưỡng và kiểu hiển thị mức rủi ro
│   └── cn.ts                 # Tiện ích ghép class
├── public/                   # Ảnh và báo cáo HTML tĩnh
├── docs/                     # Tài liệu cài đặt và gỡ lỗi backend
└── backend_fixed.py          # Backend FastAPI (mô hình ML và SHAP)
```

## Yêu cầu

- Node.js 20.9 trở lên
- [pnpm](https://pnpm.io/) (dự án có `pnpm-lock.yaml`)
- Python 3 với các thư viện được import ở đầu `backend_fixed.py`
- File mô hình đã huấn luyện (`.pkl`). File này không có trong repository hiện tại.

## Cài đặt và chạy

### 1. Clone repository

```bash
git clone https://github.com/ngoquangtrai1903-source/diabetes-frontend.git
cd diabetes-frontend
```

### 2. Chạy frontend

```bash
pnpm install
```

Tạo file `.env.local` ở thư mục gốc:

```bash
NEXT_PUBLIC_API_URL=http://localhost:8000
```

Khởi động server phát triển:

```bash
pnpm dev
```

Mở [http://localhost:3000](http://localhost:3000) trên trình duyệt.

### 3. Chạy backend

```bash
pip install fastapi uvicorn joblib shap
python backend_fixed.py
```

Backend lắng nghe tại `http://localhost:8000`. Kiểm tra hoạt động bằng `GET /health`.

> **Quan trọng:** `backend_fixed.py` hiện tải mô hình từ đường dẫn tuyệt đối trên Windows (`D:\laptrinhpython\Final\...`). Hãy đổi các đường dẫn này thành thư mục chứa file `.pkl` trên máy của bạn trước khi chạy.

## Biến môi trường

| Biến | Bắt buộc | Mô tả |
| --- | --- | --- |
| `NEXT_PUBLIC_API_URL` | Có | URL của backend, ví dụ `http://localhost:8000`. |
| `NEXT_PUBLIC_NGROK_API_URL` | Không | Nếu được đặt, sẽ ghi đè `NEXT_PUBLIC_API_URL`. Hữu ích khi backend được public qua ngrok. |

Biến có prefix `NEXT_PUBLIC_` được đưa vào mã phía trình duyệt, vì vậy không đặt bí mật (secret) vào đây.

## API backend

| Method | Endpoint | Mô tả |
| --- | --- | --- |
| `POST` | `/api/predict/home` | Dự đoán cho người dùng, dựa trên các yếu tố lối sống và tiền sử bệnh. |
| `POST` | `/api/predict/clinical` | Dự đoán cho bác sĩ, dựa trên chỉ số lâm sàng. |
| `GET` | `/health` | Kiểm tra backend đang hoạt động. |

Đầu vào của `/api/predict/clinical`:

```json
{
  "gender": "Male",
  "age": 45,
  "smoking_history": "never",
  "hypertension": 0,
  "heart_disease": 0,
  "bmi": 24.2,
  "hba1c": 5.5,
  "glucose": 100
}
```

Đầu vào đầy đủ của `/api/predict/home` và các ràng buộc giá trị được mô tả trong [`docs/BACKEND_SETUP.md`](docs/BACKEND_SETUP.md).

Đầu ra mà frontend sử dụng:

```json
{
  "probability": 62.3,
  "status": "DƯƠNG TÍNH",
  "impacts": [
    { "feature": "HighBP", "impact": 8.4 }
  ],
  "ai_advice": "**Khuyến nghị:**\n1. Giảm lượng muối trong khẩu phần."
}
```

- `probability`: xác suất tính theo phần trăm, từ 0 đến 100.
- `impacts`: mức tác động của từng yếu tố lên dự đoán, tính theo phần trăm. Giá trị dương làm tăng nguy cơ, giá trị âm làm giảm nguy cơ.
- `ai_advice`: lời khuyên dạng Markdown đơn giản.

## Ngưỡng hiển thị mức rủi ro

| Chế độ | Thấp | Trung bình | Cao |
| --- | --- | --- | --- |
| Kiểm tra nguy cơ (người dùng) | ≤ 40% | 40% đến 70% | > 70% |
| Cổng bác sĩ | ≤ 30% | 30% đến 70% | > 70% |

Ngưỡng được định nghĩa trong `app/user-prediction/UserPredictionApp.tsx` và `app/doctor/doctor-page.tsx`.

## Scripts

| Lệnh | Mô tả |
| --- | --- |
| `pnpm dev` | Chạy server phát triển tại `localhost:3000`. |
| `pnpm build` | Build bản production. |
| `pnpm start` | Chạy bản production đã build. |
| `pnpm lint` | Kiểm tra mã bằng ESLint. |

## Triển khai

**Frontend (Vercel):** import repository vào Vercel, đặt `NEXT_PUBLIC_API_URL` trỏ tới backend đã được public qua HTTPS, rồi deploy.

**Backend:** chạy `backend_fixed.py` trên máy chủ Python có địa chỉ công khai. Hiện tại CORS cho phép mọi nguồn (`allow_origins=["*"]`). Hãy giới hạn danh sách này về đúng domain frontend trước khi đưa vào sử dụng thực tế.

## Lưu ý an toàn và y khoa

- Kết quả chỉ mang tính tham khảo và không thay thế chẩn đoán của bác sĩ.
- Hiện tại ứng dụng không có cơ sở dữ liệu. Dữ liệu nhập vào chỉ được gửi tới backend để suy luận.
- Trước khi dùng với dữ liệu bệnh nhân thật, cần:
  - Xác thực và giới hạn đầu vào ở phía server.
  - Giới hạn tần suất gọi API.
  - Kiểm định mô hình trên dữ liệu lâm sàng phù hợp.
  - Thêm xác thực người dùng nếu triển khai cho nhân viên y tế.

## Đóng góp

1. Fork repository và tạo nhánh mới, ví dụ `feature/ten-tinh-nang`.
2. Chạy `pnpm lint` và `pnpm build` để đảm bảo không có lỗi.
3. Mở Pull Request và mô tả rõ thay đổi cùng lý do.

## Giấy phép

Chưa được chỉ định. Hãy thêm file `LICENSE` trước khi công bố rộng rãi.
