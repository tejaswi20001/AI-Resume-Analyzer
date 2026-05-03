# 🚀 AI Resume Analyzer

An AI-powered full-stack web application that analyzes resumes, compares them with job descriptions, and provides ATS-style feedback including match score, missing skills, and actionable improvements.

---

## 🌐 Live Demo

- 🔗 Frontend:https://resume-analyzer-frontend-d5f43.web.app
- ⚙️ Backend API: https://backend-820167244207.us-central1.run.app

---

## ✨ Features

- 📄 Upload PDF resumes and extract content
- 🤖 AI-powered resume analysis using OpenAI
- 🎯 Job description matching with ATS score
- 🧠 Missing skills detection & improvement suggestions
- 🔐 Secure authentication using JWT
- 📊 Interactive dashboard with score visualization
- 📁 Resume analysis storage (PostgreSQL)
- ☁️ Fully deployed on cloud infrastructure

---

## 🛠️ Tech Stack

### Frontend

- React (Vite)
- JavaScript (ES6+)
- CSS (Responsive UI)

### Backend

- Node.js
- Express.js
- JWT Authentication
- Multer (File Upload)
- PDF-Parse

### Database

- PostgreSQL (Google Cloud SQL)

### AI Integration

- OpenAI API (GPT-4o-mini)

### Deployment

- Firebase Hosting (Frontend)
- Google Cloud Run (Backend)
- Google Cloud SQL (Database)

---

## 📂 Project Structure

resume-analyzer-application/
│
├── frontend/ # React frontend
│ ├── src/
│ ├── .env
│ └── vite.config.js
│
├── backend/ # Node.js backend
│ ├── server.js
│ ├── db.js
│ ├── authMiddleware.js
│
│
└── README.md

---

## ⚙️ Environment Variables

### Frontend (`frontend/.env`)

VITE_API_URL=https://backend-820167244207.us-central1.run.app

---

### Backend (`backend/.env`)
