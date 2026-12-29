from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy import text
from sqlalchemy.orm import Session
from sqlalchemy.exc import SQLAlchemyError
from app.db.database import get_db

app = FastAPI(
    title="DocMind API",
    description="AI powered document question answering system",
    version="1.0.0"
)

@app.get("/")
def root():
    return {
        "message":"Welcome to DocMind",
        "status":"Running"
    }

@app.get("/health")
def health_check():
    return {
        "message":"Healthy",
        "application":"DocMind"
    }

@app.get("/health/db")
def database_health(db:Session=Depends(get_db)):

    try:
        db.execute(text("SELECT 1"))

        return {
            "status":"healthy",
            "database":"connected"
        }

    except SQLAlchemyError:

        raise HTTPException(
            status_code=503,
            detail="Database connection failed"
        )


