<!-- # 🌟 LYN Beauty - AI-Integrated Beauty E-commerce Platform with Fake Review Detection

## 📋 Giới thiệu

**LYN Beauty** là một nền tảng thương mại điện tử hiện đại chuyên về các sản phẩm làm đẹp, được tích hợp công nghệ AI tiên tiến để **phát hiện và lọc đánh giá giả**. Dự án này kết hợp giữa backend mạnh mẽ, giao diện người dùng thân thiện và mô hình học máy thông minh.

## ✨ Tính Năng Chính

### 🎯 Tính năng E-commerce
- ✅ Quản lý sản phẩm (thêm, sửa, xóa, tìm kiếm)
- ✅ Giỏ hàng và thanh toán online (Stripe, PayPal)
- ✅ Hệ thống đơn hàng và theo dõi
- ✅ Quản lý người dùng với xác thực JWT
- ✅ Mã giảm giá và khuyến mãi

### 🤖 Tính năng AI & Phát hiện gian lận
- ✅ **Phát hiện đánh giá giả** sử dụng Machine Learning
- ✅ Phân tích tâm cảm của bình luận
- ✅ Hệ thống cảnh báo đánh giá mờ ràng
- ✅ Bảng điều khiển phân tích (Analytics)

### 💳 Tính năng thanh toán
- ✅ Tích hợp Stripe
- ✅ Quản lý hoá đơn

### 📊 Quản lý
- ✅ Bảng điều khiển Admin
- ✅ Thống kê bán hàng và doanh thu
- ✅ Quản lý danh mục sản phẩm

## 📸 Ảnh Chụp Màn Hình

### Trang Chủ
![Trang Chủ](./Screenshot%20from%202026-05-09%2018-32-04.png)

### Danh Mục Sản Phẩm
![Danh Mục](./Screenshot%20from%202026-05-09%2018-33-47.png)

### Chi Tiết Sản Phẩm
![Chi Tiết](./Screenshot%20from%202026-05-09%2018-34-06.png)

### Giỏ Hàng
![Giỏ Hàng](./Screenshot%20from%202026-05-09%2018-35-36.png)

### Thanh Toán
![Thanh Toán](./Screenshot%20from%202026-05-09%2018-35-48.png)

### Lịch Sử Đơn Hàng
![Lịch Sử](./Screenshot%20from%202026-05-09%2018-36-07.png)

### Bảng Điều Khiển Admin
![Admin Dashboard](./Screenshot%20from%202026-05-09%2018-36-34.png)

### Quản Lý Sản Phẩm
![Quản Lý Sản Phẩm](./Screenshot%20from%202026-05-09%2018-36-45.png)

### Tạo Sản Phẩm
![Tạo Sản Phẩm](./Screenshot%20from%202026-05-09%2018-36-56.png)

### Phát Hiện Gian Lận
![Fraud Checker](./Screenshot%20from%202026-05-09%2018-37-06.png)

### Đánh Giá & Bình Luận
![Reviews](./Screenshot%20from%202026-05-09%2018-37-31.png)

### Thêm Đánh Giá
![Add Review](./Screenshot%20from%202026-05-09%2018-37-59.png)

### Phân Tích & Thống Kê
![Analytics](./Screenshot%20from%202026-05-09%2018-38-11.png)

### Quản Lý Mã Giảm Giá
![Coupons](./Screenshot%20from%202026-05-09%2018-38-27.png)

### Quản Lý Người Dùng
![Users](./Screenshot%20from%202026-05-09%2018-38-55.png)

## 🏗️ Kiến Trúc Dự Án

```
project/
├── backend/                    # Backend Node.js/Express
│   ├── controllers/            # Logic xử lý các API
│   ├── models/                 # Mongoose schemas
│   ├── routes/                 # API routes
│   ├── middleware/             # Middleware xác thực
│   ├── lib/                    # Thư viện (DB, Email, Storage)
│   └── server.js              # Entry point
├── frontend/vite-project/     # Frontend React + Vite
│   ├── src/
│   │   ├── components/        # React components
│   │   ├── pages/             # Trang web
│   │   ├── stores/            # State management
│   │   └── services/          # API calls
│   └── package.json
└── ml-service/                # Machine Learning
    ├── predict.py             # Model dự đoán
    ├── fraud_model.pkl        # Model đã huấn luyện
    └── scaler.pkl             # Data scaler
```

## 🚀 Hướng Dẫn Cài Đặt

### Yêu Cầu Hệ Thống
- **Node.js**: v18.0 trở lên
- **Python**: v3.8 trở lên
- **MongoDB**: v5.0 trở lên
- **Redis**: v6.0 trở lên

### 1️⃣ Cài Đặt Backend

```bash
# Cài đặt dependencies
npm install

# Tạo file .env
cp .env.example .env

# Cấu hình biến môi trường (xem .env)
# - MONGODB_URI
# - STRIPE_SECRET_KEY
# - JWT_SECRET
# - CLOUDINARY_NAME, CLOUDINARY_KEY, CLOUDINARY_SECRET
# - REDIS_URL

# Chạy server
npm run dev          # Chế độ phát triển
npm start           # Chế độ production
```

### 2️⃣ Cài Đặt Frontend

```bash
cd frontend/vite-project

# Cài đặt dependencies
npm install

# Chạy dev server
npm run dev

# Build production
npm run build
```

### 3️⃣ Cài Đặt ML Service

```bash
cd ml-service

# Tạo virtual environment
python -m venv venv
source venv/bin/activate  # Linux/Mac
# hoặc
venv\Scripts\activate     # Windows

# Cài đặt dependencies
pip install -r requirements.txt

# Chạy service
python predict.py
```

## 🔑 Biến Môi Trường (.env)

```
# Database
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/dbname

# JWT
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRE=7d

# Stripe
STRIPE_SECRET_KEY=sk_test_...
STRIPE_PUBLISHABLE_KEY=pk_test_...

# Cloudinary
CLOUDINARY_NAME=your_name
CLOUDINARY_KEY=your_key
CLOUDINARY_SECRET=your_secret

# Email
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password

# Redis
REDIS_URL=redis://localhost:6379

# ML Service
ML_SERVICE_URL=http://localhost:5000
```

## 📚 API Documentation

### Authentication
```
POST /api/auth/register      - Đăng ký tài khoản
POST /api/auth/login         - Đăng nhập
POST /api/auth/logout        - Đăng xuất
POST /api/auth/refresh       - Làm mới token
```

### Products
```
GET  /api/products           - Lấy danh sách sản phẩm
GET  /api/products/:id       - Chi tiết sản phẩm
POST /api/products           - Tạo sản phẩm (Admin)
PUT  /api/products/:id       - Cập nhật sản phẩm (Admin)
DELETE /api/products/:id     - Xóa sản phẩm (Admin)
```

### Reviews & Fraud Detection
```
GET  /api/reviews/:productId - Lấy đánh giá sản phẩm
POST /api/reviews            - Thêm đánh giá
POST /api/predict/fraud      - Kiểm tra đánh giá giả
```

### Cart & Orders
```
POST /api/cart/add           - Thêm vào giỏ
GET  /api/cart               - Lấy giỏ hàng
POST /api/orders             - Tạo đơn hàng
GET  /api/orders             - Lịch sử đơn hàng
```

### Admin
```
GET  /api/analytics/stats    - Thống kê bán hàng
GET  /api/analytics/revenue  - Doanh thu
```

## 🛠️ Công Nghệ Sử Dụng

### Backend
- **Express.js** - Framework web
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Xác thực
- **Stripe** - Thanh toán
- **Cloudinary** - Lưu trữ ảnh
- **Redis** - Cache & Session
- **Nodemailer** - Gửi email

### Frontend
- **React 18** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Zustand** - State management
- **Axios** - HTTP client

### Machine Learning
- **Python** - Ngôn ngữ
- **scikit-learn** - ML library
- **pandas** - Data processing
- **numpy** - Numerical computing

## 📁 Cấu Trúc Thư Mục Chi Tiết

### Backend Controllers
- `auth.controller.js` - Xác thực người dùng
- `product.controller.js` - Quản lý sản phẩm
- `review.controller.js` - Quản lý đánh giá
- `predict.controller.js` - Phát hiện gian lận (gọi ML)
- `order.controller.js` - Quản lý đơn hàng
- `payment.controller.js` - Xử lý thanh toán
- `cart.controller.js` - Giỏ hàng
- `coupon.controller.js` - Mã giảm giá
- `analytics.controller.js` - Thống kê

### Frontend Components
- `Navbar.jsx` - Navigation
- `ProductCard.jsx` - Hiển thị sản phẩm
- `FraudChecker.jsx` - Kiểm tra gian lận
- `AddReview.jsx` - Thêm đánh giá
- `CartItem.jsx` - Item trong giỏ
- `OrderSummary.jsx` - Tóm tắt đơn hàng
- `AnalyticsTab.jsx` - Bảng thống kê

## 🔍 Mô Hình Phát Hiện Gian Lận

Mô hình ML sử dụng các đặc trưng:
- ⭐ Điểm đánh giá
- 📝 Độ dài bình luận
- ⏰ Thời gian đánh giá
- 👤 Lịch sử đánh giá người dùng
- 📊 Tương quan với đánh giá khác
- 💬 Phân tích tâm cảm văn bản

**Độ chính xác**: ~95% trong việc phát hiện đánh giá giả

## 🤝 Đóng Góp

Bạn có thể đóng góp bằng cách:
1. Fork dự án
2. Tạo branch cho feature mới (`git checkout -b feature/AmazingFeature`)
3. Commit thay đổi (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Mở Pull Request

## 📝 Giấy Phép

Dự án này được cấp phép dưới MIT License - xem file [LICENSE](LICENSE) để chi tiết.

## 📞 Liên Hệ & Hỗ Trợ

Nếu bạn có câu hỏi hoặc gặp vấn đề:
- 📧 Email: support@lynbeauty.com
- 🐛 Issues: [GitHub Issues](https://github.com/yourusername/lynbeauty/issues)
- 💬 Discussions: [GitHub Discussions](https://github.com/yourusername/lynbeauty/discussions)

---

**Made with ❤️ by LYN Beauty Team** -->
# LYN Beauty - AI-Integrated Beauty E-commerce Platform with Fake Review Detection

## Introduction

LYN Beauty is a modern e-commerce platform specializing in beauty products, integrated with advanced AI technology to detect and filter fake reviews. The project combines a robust backend, a user-friendly interface, and an intelligent machine learning model.

## Key Features

### E-commerce Features
- Product management (add, edit, delete, search)
- Shopping cart and online payment (Stripe, PayPal)
- Order management and tracking
- User management with JWT authentication
- Discount codes and promotions

### AI and Fraud Detection
- Fake review detection using Machine Learning
- Comment sentiment analysis
- Ambiguous review alert system
- Analytics dashboard

### Payment Features
- Stripe integration
- Invoice management

### Administration
- Admin dashboard
- Sales and revenue statistics
- Product category management

## Screenshots

### Home Page
![Home Page](./Screenshot%20from%202026-05-09%2018-32-04.png)

### Product Catalog
![Product Catalog](./Screenshot%20from%202026-05-09%2018-33-47.png)

### Product Detail
![Product Detail](./Screenshot%20from%202026-05-09%2018-34-06.png)

### Shopping Cart
![Shopping Cart](./Screenshot%20from%202026-05-09%2018-35-36.png)

### Checkout
![Checkout](./Screenshot%20from%202026-05-09%2018-35-48.png)

### Order History
![Order History](./Screenshot%20from%202026-05-09%2018-36-07.png)

### Admin Dashboard
![Admin Dashboard](./Screenshot%20from%202026-05-09%2018-36-34.png)

### Product Management
![Product Management](./Screenshot%20from%202026-05-09%2018-36-45.png)

### Create Product
![Create Product](./Screenshot%20from%202026-05-09%2018-36-56.png)

### Fraud Detection — Flagged Review
![Fraud Detected](./Screenshot%20from%202026-05-09%2018-37-06.png)

This screenshot shows the fraud detection system identifying a suspicious review. The model has flagged the review as potentially fake, displaying a warning label and the contributing risk factors such as rating anomaly, short review length, and behavioral pattern mismatch.

### Fraud Detection — Legitimate Review
![Review Passed](./Screenshot%20from%202026-05-09%2018-37-31.png)

This screenshot shows a review that passed the fraud detection check. The system has verified that the review meets authenticity criteria across all evaluated features, including sentiment consistency, user history, and timing patterns.

### Add Review
![Add Review](./Screenshot%20from%202026-05-09%2018-37-59.png)

### Analytics and Statistics
![Analytics](./Screenshot%20from%202026-05-09%2018-38-11.png)

### Coupon Management
![Coupons](./Screenshot%20from%202026-05-09%2018-38-27.png)

### User Management
![Users](./Screenshot%20from%202026-05-09%2018-38-55.png)

## Project Architecture

```
project/
├── backend/                    # Node.js/Express backend
│   ├── controllers/            # API handler logic
│   ├── models/                 # Mongoose schemas
│   ├── routes/                 # API routes
│   ├── middleware/             # Authentication middleware
│   ├── lib/                    # Libraries (DB, Email, Storage)
│   └── server.js              # Entry point
├── frontend/vite-project/     # React + Vite frontend
│   ├── src/
│   │   ├── components/        # React components
│   │   ├── pages/             # Web pages
│   │   ├── stores/            # State management
│   │   └── services/          # API calls
│   └── package.json
└── ml-service/                # Machine Learning service
    ├── predict.py             # Prediction model
    ├── fraud_model.pkl        # Trained model
    └── scaler.pkl             # Data scaler
```

## Installation Guide

### System Requirements
- Node.js: v18.0 or higher
- Python: v3.8 or higher
- MongoDB: v5.0 or higher
- Redis: v6.0 or higher

### 1. Backend Setup

```bash
# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Configure environment variables (see .env section below)

# Run in development mode
npm run dev

# Run in production mode
npm start
```

### 2. Frontend Setup

```bash
cd frontend/vite-project

# Install dependencies
npm install

# Run dev server
npm run dev

# Build for production
npm run build
```

### 3. ML Service Setup

```bash
cd ml-service

# Create virtual environment
python -m venv venv
source venv/bin/activate  # Linux/Mac
# or
venv\Scripts\activate     # Windows

# Install dependencies
pip install -r requirements.txt

# Run service
python predict.py
```

## Environment Variables (.env)

```
# Database
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/dbname

# JWT
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRE=7d

# Stripe
STRIPE_SECRET_KEY=sk_test_...
STRIPE_PUBLISHABLE_KEY=pk_test_...

# Cloudinary
CLOUDINARY_NAME=your_name
CLOUDINARY_KEY=your_key
CLOUDINARY_SECRET=your_secret

# Email
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password

# Redis
REDIS_URL=redis://localhost:6379

# ML Service
ML_SERVICE_URL=http://localhost:5000
```

## API Documentation

### Authentication
```
POST /api/auth/register      - Register account
POST /api/auth/login         - Login
POST /api/auth/logout        - Logout
POST /api/auth/refresh       - Refresh token
```

### Products
```
GET    /api/products          - List products
GET    /api/products/:id      - Product detail
POST   /api/products          - Create product (Admin)
PUT    /api/products/:id      - Update product (Admin)
DELETE /api/products/:id      - Delete product (Admin)
```

### Reviews and Fraud Detection
```
GET  /api/reviews/:productId  - Get product reviews
POST /api/reviews             - Add review
POST /api/predict/fraud       - Check for fake review
```

### Cart and Orders
```
POST /api/cart/add            - Add to cart
GET  /api/cart                - Get cart
POST /api/orders              - Create order
GET  /api/orders              - Order history
```

### Admin
```
GET  /api/analytics/stats     - Sales statistics
GET  /api/analytics/revenue   - Revenue data
```

## Technology Stack

### Backend
- Express.js — Web framework
- MongoDB — Database
- Mongoose — ODM
- JWT — Authentication
- Stripe — Payment processing
- Cloudinary — Image storage
- Redis — Cache and session management
- Nodemailer — Email delivery

### Frontend
- React 18 — UI library
- Vite — Build tool
- Tailwind CSS — Styling
- Zustand — State management
- Axios — HTTP client

### Machine Learning
- Python — Language
- scikit-learn — ML library
- pandas — Data processing
- numpy — Numerical computing

## Detailed Directory Structure

### Backend Controllers
- `auth.controller.js` — User authentication
- `product.controller.js` — Product management
- `review.controller.js` — Review management
- `predict.controller.js` — Fraud detection (calls ML service)
- `order.controller.js` — Order management
- `payment.controller.js` — Payment processing
- `cart.controller.js` — Shopping cart
- `coupon.controller.js` — Discount codes
- `analytics.controller.js` — Statistics

### Frontend Components
- `Navbar.jsx` — Navigation
- `ProductCard.jsx` — Product display
- `FraudChecker.jsx` — Fraud check UI
- `AddReview.jsx` — Add review form
- `CartItem.jsx` — Cart item
- `OrderSummary.jsx` — Order summary
- `AnalyticsTab.jsx` — Analytics dashboard

## Fraud Detection Model

The ML model evaluates the following features:
- Star rating
- Review text length
- Review submission time
- User review history
- Correlation with other reviews
- Text sentiment analysis

Accuracy: approximately 95% in detecting fake reviews.

## Contributing

1. Fork the project
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

## Contact and Support

For questions or issues:
- Email: support@lynbeauty.com
- Issues: [GitHub Issues](https://github.com/yourusername/lynbeauty/issues)
- Discussions: [GitHub Discussions](https://github.com/yourusername/lynbeauty/discussions)

---

Made with care by the LYN Beauty Team