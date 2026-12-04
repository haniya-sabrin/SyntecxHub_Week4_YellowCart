# 🛍️ YellowCart – MERN Stack E-Commerce Store

YellowCart is a full-stack e-commerce web application built using the MERN stack. It provides a smooth online shopping experience with user authentication, product browsing, cart management, checkout, and an admin dashboard.

## ✨ Features

### Customer Features
- User registration and login
- Secure JWT authentication
- Browse available products
- View product details
- Add products to cart
- Update and remove cart items
- Place orders with Cash on Delivery
- View personal order history

### Admin Features
- Admin login
- Add new products
- Update product details
- Delete or deactivate products
- View customer orders
- Update order status

## 🛠️ Tech Stack

**Frontend**
- React.js
- Vite
- Axios
- React Router DOM
- Lucide React
- CSS3

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Tokens (JWT)
- bcryptjs

## 📁 Project Structure

```text
YellowCart/
├── backend/
│   ├── config/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── createAdmin.js
│
├── frontend/
│   ├── src/
│   │   ├── assets/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── App.css
│   └── package.json
│
├── .gitignore
└── README.md
```

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/haniya-sabrin/SyntecxHub_Week4_YellowCart.git
```

### 2. Backend Setup

```bash
cd SyntecxHub_Week4_YellowCart/backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
ADMIN_EMAIL=your_admin_email
ADMIN_PASSWORD=your_admin_password
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd SyntecxHub_Week4_YellowCart/frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## 🔐 Security

- Password hashing using bcryptjs
- JWT-based authentication
- Protected routes
- Role-based admin access
- Environment variables for sensitive configuration

## 👩‍💻 Developer

**Haniya Sabrin A.**

B.Tech – Information Technology

GitHub: [haniya-sabrin](https://github.com/haniya-sabrin)

## 📌 Project

Developed as part of the **SyntecxHub Web Development Internship – Week 4**.

---

⭐ If you like this project, consider giving the repository a star!