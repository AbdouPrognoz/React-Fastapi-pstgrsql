App created in under 3 hours 

# React Frontend + FastAPI Backend

A full-stack application with a React frontend and FastAPI backend.

## Project Structure

```
├── frontend/     # React app (Vite + Tailwind CSS)
├── backend/      # FastAPI application
└── DOCS.md       # Documentation
```

## Getting Started

### Backend (FastAPI)

```bash
cd backend
python -m venv venv
venv\Scripts\activate   # On Windows
pip install -r requirements.txt
uvicorn app:app --reload --port 5000
```

### Frontend (React)

```bash
cd frontend
npm install
npm run dev
```

The frontend runs on `http://localhost:5173` and the backend on `http://localhost:5000`.

## Tech Stack

- **Frontend:** React, Vite, Tailwind CSS
- **Backend:** FastAPI, Python
- **Database:** Local database
