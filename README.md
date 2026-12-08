# Task Manager

A full-stack task management application built with React, TypeScript, FastAPI, and PostgreSQL.

## Tech Stack

**Frontend**

- React
- TypeScript
- Vite
- React Router

**Backend**

- Python 3.11
- FastAPI
- SQLAlchemy
- Alembic
- Pydantic
- JWT authentication
- Argon2 password hashing

**Database**

- PostgreSQL

## Features

- User registration and login
- JWT-based authentication
- Protected dashboard
- Create, view, edit, and delete tasks
- Mark tasks as completed
- Users can only access their own tasks

## Project Structure

```text
task-manager/
├── backend/
│   ├── app/
│   ├── tests/
│   ├── alembic/
│   ├── requirements.txt
│   └── .env
├── frontend/
│   ├── src/
│   └── package.json
└── README.md
```

## Backend Setup

1. Navigate to the backend folder.
2. Create and activate a Python virtual environment.
3. Install dependencies:

```bash
pip install -r requirements.txt
```

4. Configure your `.env` file with your PostgreSQL connection and JWT secret.
5. Apply database migrations:

```bash
alembic upgrade head
```

6. Start the backend:

```bash
uvicorn app.main:app --reload
```

API documentation: http://localhost:8000/docs

## Frontend Setup

1. Navigate to the frontend folder.
2. Install dependencies:

```bash
npm install
```

3. Configure `VITE_API_URL` in the frontend `.env` file.
4. Start the development server:

```bash
npm run dev
```

## Testing

From the backend folder:

```bash
pytest -v
```

## Production Build

From the frontend folder:

```bash
npm run build
```
