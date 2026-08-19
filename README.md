# 📝 Notes App

A full-stack Notes Management Application built using **React.js, Node.js, Express.js, and MySQL**.

The application provides a secure platform where users can register and log in to their accounts and manage their personal notes. Authenticated users can create, view, update, and delete notes through a simple and user-friendly interface.

---

## 📌 Project Overview

The **Notes App** is designed as a full-stack web application with separate frontend and backend components.

The frontend is developed using **React.js** and provides the user interface for registration, login, and note management.

The backend is developed using **Node.js and Express.js** and provides RESTful APIs for authentication and note operations.

**MySQL** is used as the relational database for storing user and note information.

Authentication is implemented using **JSON Web Tokens (JWT)**, while passwords are securely hashed before being stored in the database.

---

## ✨ Features

### 👤 User Authentication

- User registration
- User login
- Secure password hashing
- JWT-based authentication
- Protected API routes
- User-specific data access
- Authentication token handling

### 📝 Notes Management

Authenticated users can:

- Create new notes
- View their notes
- Edit existing notes
- Delete notes
- Manage their notes independently

### 🔐 Security

The application includes:

- Password hashing using bcrypt
- JWT authentication
- Protected backend routes
- Environment variables for sensitive configuration
- User-based authorization
- `.env` files excluded from Git

### 💻 User Interface

The React frontend provides pages/components for:

- Registration
- Login
- Notes dashboard
- Creating notes
- Viewing notes
- Editing notes
- Deleting notes

---

# 🏗️ System Architecture

The application follows a client-server architecture.

```text
                   ┌──────────────────────┐
                   │      User / Client   │
                   └──────────┬───────────┘
                              │
                              ▼
                   ┌──────────────────────┐
                   │   React.js Frontend  │
                   │                      │
                   │ Login                │
                   │ Register             │
                   │ Notes Dashboard      │
                   │ CRUD Operations      │
                   └──────────┬───────────┘
                              │
                         HTTP Requests
                              │
                              ▼
                   ┌──────────────────────┐
                   │  Node.js + Express   │
                   │      Backend         │
                   │                      │
                   │ Authentication       │
                   │ Controllers          │
                   │ Middleware           │
                   │ Routes               │
                   └──────────┬───────────┘
                              │
                              ▼
                   ┌──────────────────────┐
                   │      MySQL Database  │
                   │                      │
                   │ Users                │
                   │ Notes                │
                   └──────────────────────┘
