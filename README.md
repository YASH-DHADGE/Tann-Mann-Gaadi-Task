# Good Morning - Full Stack Application

> **Test task for The Tann Mann Foundation / The Tann Mann Gaadi** – frontend, backend, PostgreSQL.

A simple full-stack contact form application featuring a "Good Morning" submission page with React frontend, Node.js/Express backend, and PostgreSQL database.

---

## 📋 Table of Contents

- [Prerequisites](#prerequisites)
- [Project Structure](#project-structure)
- [Quick Start](#quick-start)
- [Backend Setup](#backend-setup)
- [Frontend Setup](#frontend-setup)
- [API Documentation](#api-documentation)
- [Tech Stack](#tech-stack)

---

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **PostgreSQL** (v12 or higher) - [Download](https://www.postgresql.org/download/)

---

## Project Structure

```
├── README.md              # This file
├── .gitignore
├── frontend/              # React + Vite application
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   ├── main.jsx
│   │   └── components/
│   │       └── SubmissionForm.jsx
│   ├── .env.example
│   ├── package.json
│   └── vite.config.js
└── backend/               # Node.js + Express API
    ├── src/
    │   ├── index.js
    │   ├── db.js
    │   └── routes/
    │       └── submissions.js
    ├── migrations/
    │   └── 001_create_submissions.sql
    ├── .env.example
    └── package.json
```

---

## Quick Start

### 1. Clone and Navigate

```bash
cd <project-directory>
```

### 2. Set Up PostgreSQL Database

```bash
# Connect to PostgreSQL
psql -U postgres

# Create the database
CREATE DATABASE good_morning_db;

# Connect to the new database
\c good_morning_db

# Run the migration (create table)
CREATE TABLE IF NOT EXISTS submissions (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    phone_number VARCHAR(20) NOT NULL,
    email VARCHAR(255) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

# Exit psql
\q
```

### 3. Start Backend

```bash
cd backend
cp .env.example .env
# Edit .env with your PostgreSQL credentials
npm install
npm run dev
```

### 4. Start Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

### 5. Open in Browser

Visit: **http://localhost:5173**

---

## Backend Setup

### Environment Variables

Create a `.env` file in the `backend/` directory:

```env
# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_password_here
DB_NAME=good_morning_db

# Server Configuration
PORT=3001
```

### Database Migration

The SQL migration script is located at `backend/migrations/001_create_submissions.sql`.

You can run it manually:

```bash
psql -U postgres -d good_morning_db -f backend/migrations/001_create_submissions.sql
```

Or copy-paste the contents into your PostgreSQL client.

### Running the Backend

```bash
cd backend
npm install        # Install dependencies
npm run dev        # Start development server (with auto-reload)
npm start          # Start production server
```

The server will start at **http://localhost:3001**

---

## Frontend Setup

### Environment Variables

Create a `.env` file in the `frontend/` directory:

```env
VITE_API_BASE_URL=http://localhost:3001
```

### Running the Frontend

```bash
cd frontend
npm install        # Install dependencies
npm run dev        # Start development server
npm run build      # Build for production
npm run preview    # Preview production build
```

The frontend will open at **http://localhost:5173**

---

## API Documentation

### POST `/api/submissions`

Create a new form submission.

**Request:**

```http
POST /api/submissions
Content-Type: application/json

{
  "name": "John Doe",
  "phoneNumber": "1234567890",
  "email": "john@example.com"
}
```

**Success Response (201 Created):**

```json
{
  "success": true,
  "message": "Submission created successfully",
  "data": {
    "id": 1,
    "name": "John Doe",
    "phoneNumber": "1234567890",
    "email": "john@example.com",
    "createdAt": "2026-01-07T18:00:00.000Z"
  }
}
```

**Validation Error Response (400 Bad Request):**

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    { "field": "name", "message": "Name is required and cannot be empty" },
    { "field": "phoneNumber", "message": "Phone number must be 10-15 digits" },
    { "field": "email", "message": "Please provide a valid email address" }
  ]
}
```

**Server Error Response (500 Internal Server Error):**

```json
{
  "success": false,
  "message": "An error occurred while processing your submission"
}
```

### GET `/api/health`

Health check endpoint.

```http
GET /api/health
```

**Response:**

```json
{
  "status": "ok",
  "timestamp": "2026-01-07T18:00:00.000Z"
}
```

---

## Tech Stack

| Layer    | Technology           |
|----------|---------------------|
| Frontend | React 18 + Vite     |
| Backend  | Node.js + Express   |
| Database | PostgreSQL          |
| Styling  | Vanilla CSS         |

---

## Validation Rules

| Field       | Rules                          |
|-------------|--------------------------------|
| Name        | Required, non-empty            |
| Phone       | Required, 10-15 digits only    |
| Email       | Required, valid email format   |

---

## License

This project is created for The Tann Mann Foundation / The Tann Mann Gaadi evaluation task.
