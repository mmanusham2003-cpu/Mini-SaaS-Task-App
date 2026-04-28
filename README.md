# 🚀 TaskFlow — Mini SaaS Task Management System

A secure, full-stack mini SaaS task management application where multiple users can register, log in, and manage their own private task lists.

![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=flat&logo=express&logoColor=white)
![React](https://img.shields.io/badge/React-61DAFB?style=flat&logo=react&logoColor=black)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat&logo=postgresql&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat&logo=tailwindcss&logoColor=white)

---

## 📋 Features

### Authentication System
- **User Registration** — Secure signup with email and password
- **User Login** — JWT-based authentication
- **Password Hashing** — All passwords hashed with bcrypt (10 salt rounds)
- **Protected Routes** — JWT middleware blocks unauthorized access
- **Auto-logout** — Expired tokens trigger automatic logout

### Task Management (Multi-User)
- **Create Tasks** — Add new tasks with a title
- **View Tasks** — Each user sees ONLY their own tasks (no global tasks)
- **Update Status** — Toggle tasks between Pending ↔ Completed
- **Delete Tasks** — Remove tasks permanently
- **Real-time Filters** — Filter by All / Pending / Completed
- **Statistics Dashboard** — Track total, completed, and pending task counts

### Architecture
- **RESTful API** — Clean separation of concerns (controllers, routes, models, middleware)
- **Error Handling** — Centralized error handling middleware
- **Input Validation** — Server-side validation for all inputs
- **Sequelize ORM** — Type-safe database interactions with PostgreSQL
- **One-to-Many Relationship** — Proper User → Tasks foreign key design

---

## 🏗️ Project Structure

```
Mini-SaaS-Task-App/
│
├── backend/                    # Node.js + Express API
│   ├── config/
│   │   └── database.js         # Sequelize connection config
│   ├── controllers/
│   │   ├── authController.js   # Signup, Login, GetMe logic
│   │   └── taskController.js   # CRUD task operations
│   ├── middlewares/
│   │   ├── verifyToken.js      # JWT authentication middleware
│   │   └── errorHandler.js     # Centralized error handler
│   ├── models/
│   │   ├── User.js             # User model (id, email, password, name)
│   │   ├── Task.js             # Task model (id, title, status, userId)
│   │   └── index.js            # Model associations (One-to-Many)
│   ├── routes/
│   │   ├── authRoutes.js       # /api/auth/* routes
│   │   └── taskRoutes.js       # /api/tasks/* routes
│   ├── .env                    # Environment variables (not in Git)
│   ├── .env.example            # Example env template
│   ├── package.json
│   └── server.js               # Express entry point
│
├── frontend/                   # React + Vite + Tailwind CSS
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx      # Navigation bar with user info
│   │   │   ├── TaskItem.jsx    # Individual task component
│   │   │   └── ProtectedRoute.jsx  # Auth route guard
│   │   ├── context/
│   │   │   └── AuthContext.jsx # Authentication state management
│   │   ├── pages/
│   │   │   ├── Login.jsx       # Login page
│   │   │   ├── Signup.jsx      # Registration page
│   │   │   └── Dashboard.jsx   # Main task dashboard
│   │   ├── services/
│   │   │   └── api.js          # Axios API client with JWT interceptors
│   │   ├── App.jsx             # Root component with routing
│   │   ├── main.jsx            # React entry point
│   │   └── index.css           # Tailwind + design system styles
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## 🛠️ Tech Stack

| Layer        | Technology                          |
|-------------|--------------------------------------|
| Frontend    | React 19, Vite, Tailwind CSS v4      |
| Backend     | Node.js, Express.js                  |
| Database    | PostgreSQL + Sequelize ORM           |
| Auth        | bcrypt (hashing) + JWT (tokens)      |
| HTTP Client | Axios (with interceptors)            |
| Notifications | react-hot-toast                    |
| Icons       | react-icons (Heroicons)              |
| Routing     | react-router-dom v7                  |

---

## ⚡ Getting Started

### Prerequisites

- **Node.js** v18+ installed
- **PostgreSQL** installed locally (or a cloud DB like Supabase/Neon)
- **Git** installed

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/Mini-SaaS-Task-App.git
cd Mini-SaaS-Task-App
```

### 2. Setup the Database

Create a PostgreSQL database:

```sql
CREATE DATABASE mini_saas_tasks;
```

### 3. Configure Backend Environment

```bash
cd backend
cp .env.example .env
```

Edit `backend/.env` with your database credentials:

```env
PORT=5000
JWT_SECRET=your_super_secret_jwt_key_change_this
DB_NAME=mini_saas_tasks
DB_USER=postgres
DB_PASSWORD=your_postgres_password
DB_HOST=localhost
DB_PORT=5432
DB_DIALECT=postgres
NODE_ENV=development
```

### 4. Install Backend Dependencies & Start

```bash
cd backend
npm install
npm start
```

The server will start on `http://localhost:5000`. Tables are auto-created via Sequelize sync.

### 5. Install Frontend Dependencies & Start

Open a **new terminal**:

```bash
cd frontend
npm install
npm run dev
```

The frontend will start on `http://localhost:5173`.

---

## 🔗 API Endpoints

### Auth Routes

| Method | Endpoint         | Description          | Auth Required |
|--------|-----------------|----------------------|---------------|
| POST   | `/api/auth/signup` | Register a new user | No            |
| POST   | `/api/auth/login`  | Log in a user       | No            |
| GET    | `/api/auth/me`     | Get current user    | Yes           |

### Task Routes (All Protected)

| Method | Endpoint           | Description              | Auth Required |
|--------|--------------------|--------------------------|---------------|
| GET    | `/api/tasks`       | Get all user's tasks     | Yes           |
| POST   | `/api/tasks`       | Create a new task        | Yes           |
| PUT    | `/api/tasks/:id`   | Update task (title/status) | Yes         |
| DELETE | `/api/tasks/:id`   | Delete a task            | Yes           |

### Request Headers (Protected Routes)

```
Authorization: Bearer <jwt_token>
Content-Type: application/json
```

---

## 🔒 Security Features

- Passwords hashed with **bcrypt** (10 salt rounds)
- JWT tokens with **24-hour expiration**
- User-scoped queries — users can ONLY access their own tasks
- Input validation on both frontend and backend
- CORS configured for frontend origin only
- Centralized error handling (no stack traces leaked in production)

---

## 📦 Deployment

### Database
Host on **Supabase**, **Neon**, or **Render PostgreSQL**.

### Backend
Deploy on **Render** or **Railway**:
1. Set environment variables in dashboard
2. Set build command: `npm install`
3. Set start command: `npm start`

### Frontend
Deploy on **Vercel** or **Netlify**:
1. Set build command: `npm run build`
2. Set output directory: `dist`
3. Update API URL in `src/services/api.js` to your deployed backend URL

---

## 📝 License

This project is built as part of a Full Stack Developer screening test.
