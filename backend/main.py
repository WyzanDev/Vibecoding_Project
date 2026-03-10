# main.py — FastAPI application entry point (Phase 2: added classes router)
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from database import engine, Base
from routers import students, classes

# Create all database tables on startup
Base.metadata.create_all(bind=engine)

# Initialize FastAPI app
app = FastAPI(
    title="Student Management API",
    description="REST API for managing students and classes",
    version="2.0.0"
)

# CORS configuration — allow frontend dev server to access API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include API routers
app.include_router(students.router)
app.include_router(classes.router)


@app.get("/")
def root():
    """Health check endpoint."""
    return {"message": "Student Management API is running!"}
