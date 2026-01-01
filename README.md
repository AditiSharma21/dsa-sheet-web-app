# 🚀 DSA Sheet Web App (MERN)

A full-stack **DSA Sheet Web Application** built using the **MERN stack**, designed to help users practice Data Structures & Algorithms efficiently with progress tracking, premium access, and an AI assistant.

---

## ✨ Features

### 🔐 Authentication
- User **Signup / Login** using JWT authentication
- Secure password hashing with bcrypt
- Protected routes using auth middleware

### 📘 DSA Sheet
- DSA questions loaded from structured JSON data
- Free users can access limited DSA content
- Premium users get full access to all topics

### 💳 Premium Access (Cashfree – Mocked)
- Integrated payment flow using **Cashfree (mocked for demo)**
- Upgrade button to simulate payment success
- Backend logic supports premium user flag

> _Note: Payment verification is mocked for interview/demo stability._

### 🤖 AI Chatbot (Gemini – Backend Integrated)
- Backend integrates **Gemini API** for DSA assistance
- Frontend uses a **mocked chat UI** for reliability
- Chat endpoint protected with authentication

### 📊 Progress Tracking
- Users can mark questions as **Done / Revisit**
- Progress stored in MongoDB per user

---

## 🛠️ Tech Stack

**Frontend**
- React (Vite)
- JavaScript
- Basic CSS

**Backend**
- Node.js
- Express.js
- MongoDB + Mongoose
- JWT Authentication

**Other**
- Cashfree (Mock Integration)
- Gemini API (Backend Integration)
- Git & GitHub

---

## 📂 Project Structure

