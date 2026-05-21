# Cloud DevOps Project

A full-stack DevOps project built using the MERN stack with Docker containerization and Jenkins CI/CD pipeline integration.

## 🚀 Features

- User Authentication (Register/Login)
- JWT-based Authorization
- Task Management System
- MongoDB Atlas Integration
- React Frontend with Tailwind CSS
- Express.js Backend API
- Dockerized Frontend & Backend
- Docker Compose Multi-Container Setup
- Jenkins CI/CD Pipeline

---

# 🛠️ Tech Stack

## Frontend
- React.js
- Vite
- Tailwind CSS
- Axios
- React Router DOM

## Backend
- Node.js
- Express.js
- MongoDB Atlas
- JWT Authentication
- bcryptjs

## DevOps
- Docker
- Docker Compose
- Jenkins
- GitHub

---

# 📂 Project Structure

```bash
cloud-devops-project/
│
├── frontend/
├── backend/
├── docker-compose.yml
├── Jenkinsfile
└── README.md
```

---

# ⚙️ Installation

## Clone Repository

```bash
git clone https://github.com/Qaleelsha/CloudDevops-Project.git
cd CloudDevops-Project
```

---

# ▶️ Backend Setup

```bash
cd backend
npm install
npm run dev
```

Backend runs on:

```bash
http://localhost:8000
```

---

# ▶️ Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:

```bash
http://localhost:5173
```

---

# 🐳 Docker Setup

## Build and Run Containers

```bash
docker compose up --build
```

---

# 🔄 Jenkins CI/CD Pipeline

The Jenkins pipeline performs:

- Pull latest code from GitHub
- Install dependencies
- Build Docker containers
- Deploy application automatically

---

# 🔐 Environment Variables

Create `.env` inside backend folder:

```env
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key
PORT=8000
```

---

# 📌 API Endpoints

## Authentication

### Register

```http
POST /api/auth/register
```

### Login

```http
POST /api/auth/login
```

---

## Tasks

### Get Tasks

```http
GET /api/tasks
```

### Create Task

```http
POST /api/tasks
```

---

# 📷 Screenshots

- Login Page
- Register Page
- Task Dashboard
- Jenkins Pipeline
- Docker Containers

---

# 👨‍💻 Author

Qaleel Sha Backer

B.Tech CSE (Data Science & Machine Learning)

Lovely Professional University
