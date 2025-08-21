# 📌 Auth Project (Express.js + MongoDB)

Bu loyiha foydalanuvchi **ro‘yxatdan o‘tishi (register)** va **login** qilishi uchun yaratilgan.  
Foydalanuvchi paroli `bcrypt` orqali **hash** qilinadi va login qilganda unga **JWT token** (1 soat amal qiladigan) beriladi.

---

## 🚀 Texnologiyalar

- [Express.js](https://expressjs.com/) – Backend framework
- [MongoDB](https://www.mongodb.com/) – Ma’lumotlar bazasi
- [Mongoose](https://mongoosejs.com/) – ODM (Object Data Modeling) kutubxonasi
- [bcrypt](https://www.npmjs.com/package/bcrypt) – Password hashing
- [jsonwebtoken](https://www.npmjs.com/package/jsonwebtoken) – Token yaratish

---

## 📂 Fayl Strukturasi

```
auth/
│── .env
│── index.js
│── package.json
│
└── src/
    ├── config/
    │   └── db.js
    │
    ├── modules/
    │   └── user/
    │       ├── user.model.js
    │       ├── user.controller.js
    │       ├── user.route.js
    │
    └── middlewares/
        └── auth.middleware.js
```

---

## ⚙️ O‘rnatish va ishga tushirish

### 1. Repozitoriyani klonlash

```bash
git clone https://github.com/shahlo1805/auth.git
cd auth
```

### 2. Kerakli paketlarni o‘rnatish

```bash
npm install
```

### 3. `.env` faylini sozlash

Root papkada `.env.sample` faylni nusxasini `.env` nom bilan yarating:

```env
MONGO_URI=mongodb://127.0.0.1:27017/authdb
JWT_SECRET=supersecretkey
JWT_EXPIRES_IN=1h
PORT=5000
```

> ⚡ Agar sizning local MongoDB’ingizda **username/password yoqilgan** bo‘lsa, `MONGO_URI`ni shunday yozing:
>
> ```env
> MONGO_URI=mongodb://USERNAME:PASSWORD@127.0.0.1:27017/authdb?authSource=admin
> ```

### 4. Serverni ishga tushirish

Development rejimi:

```bash
npm run dev
```

Production rejimi:

```bash
npm start
```

Agar hammasi to‘g‘ri bo‘lsa:

```
✅ MongoDB ulandi
Server 3000-portda ishlayapti
```

---

## 📌 API Route’lar

### ➤ Register

**POST** → `/api/users/register`  
Body:

```json
{
  "name": "Ali",
  "email": "ali@example.com",
  "password": "123456"
}
```

Javob:

```json
{
  "message": "User muvaffaqiyatli ro‘yxatdan o‘tdi"
}
```

---

### ➤ Login

**POST** → `/api/users/login`  
Body:

```json
{
  "email": "ali@example.com",
  "password": "123456"
}
```

Javob:

```json
{
  "message": "Login muvaffaqiyatli",
  "token": "eyJhbGciOiJIUzI1NiIsInR..."
}
```

---

## 🔑 Auth Middleware (ixtiyoriy)

Agar protected route qo‘shsangiz, header’da token yuborishingiz kerak:

```
Authorization: Bearer <token>
```
