# Todo App (React + Go)

A full-stack Todo application built with React, TypeScript, and Go (Gin framework).

## Tech Stack

**Frontend:**

- React (TypeScript)
- Vite
- Axios
- React Router

**Backend:**

- Go (Golang)
- Gin Web Framework
- PostgreSQL

## Features

- Create, read, update, and delete todo tasks
- Manage multiple todo lists
- RESTful API integration with Go backend
- Clean and responsive UI

## Getting Started

### Prerequisites

- Node.js (v18+)
- Go (v1.20+)

### Setup Backend

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install and clean up dependencies:
   ```bash
   go mod tidy
   ```
3. Create a `.env` file in the backend directory and configure your database setup:
   ```bash
    DB_HOST=localhost
    DB_PORT=5432
    DB_USER=postgres
    DB_PASSWORD=your_password
    DB_NAME=your_db_name
   ```
4. Run the backend server:
   ```bash
   go run main.go
   ```
5. The backend will start at http://localhost:8080.

### Setup Frontend

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
