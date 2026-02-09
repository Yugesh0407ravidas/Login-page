# MERN Login Page

A full-stack authentication system built using the MERN stack (MongoDB, Express, React, Node.js).
This project implements user registration and login functionality with secure password hashing and backend API integration.

---

## 🚀 Tech Stack

**Frontend**

* React (Vite)
* Tailwind CSS
* Axios

**Backend**

* Node.js
* Express.js
* MongoDB
* Mongoose
* bcrypt (password hashing)

---

## 📂 Project Structure

```
Login-page/
│
├── frontend/        # React application
│
├── Server/          # Node + Express backend
│
├── .gitignore
└── README.md
```

---

## ⚙️ Features

* User Registration
* User Login
* Password hashing using bcrypt
* MongoDB database integration
* REST API endpoints
* Clean responsive UI using Tailwind CSS

---

## 🛠 Installation & Setup

### 1️⃣ Clone the repository

```
git clone https://github.com/Yugesh0407ravidas/Login-page.git
cd Login-page
```

---

### 2️⃣ Setup Backend

```
cd Server
npm install
```

Create a `.env` file inside `Server`:

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start backend:

```
npm run dev
```

---

### 3️⃣ Setup Frontend

Open a new terminal:

```
cd frontend
npm install
npm run dev
```

Frontend will run on:

```
http://localhost:5173
```

Backend will run on:

```
http://localhost:5000
```

---

## 🔐 API Endpoints

### Register

```
POST /register
```

Body:

```
{
  "name": "John",
  "email": "john@example.com",
  "password": "123456"
}
```

---

### Login

```
POST /login
```

Body:

```
{
  "email": "john@example.com",
  "password": "123456"
}
```

---

## 📌 Future Improvements

* JWT Authentication
* Protected Routes
* Forgot Password Feature
* Email Verification
* Deployment (Render + Vercel)

---

## 👨‍💻 Author

Yugesh Ravidas
GitHub: [https://github.com/YOUR_USERNAME](https://github.com/YOUR_USERNAME)

---

## 📄 License

This project is open-source and available under the MIT License.
