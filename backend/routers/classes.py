# routers/classes.py — CRUD API endpoints for Class (Phase 2)
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List

from database import get_db
from models.class_model import ClassModel
from schemas.class_schema import ClassCreate, ClassResponse

router = APIRouter(prefix="/api/classes", tags=["classes"])


@router.get("/", response_model=List[ClassResponse])
def get_classes(db: Session = Depends(get_db)):
    """Get all classes."""
    return db.query(ClassModel).all()


@router.get("/{class_id}", response_model=ClassResponse)
def get_class(class_id: str, db: Session = Depends(get_db)):
    """Get a single class by class_id."""
    cls = db.query(ClassModel).filter(ClassModel.class_id == class_id).first()
    if not cls:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Class with ID '{class_id}' not found"
        )
    return cls


@router.post("/", response_model=ClassResponse, status_code=status.HTTP_201_CREATED)
def create_class(class_data: ClassCreate, db: Session = Depends(get_db)):
    """Create a new class. Validates duplicate class_id."""
    existing = db.query(ClassModel).filter(ClassModel.class_id == class_data.class_id).first()
    if existing:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Class ID '{class_data.class_id}' already exists"
        )

    new_class = ClassModel(**class_data.model_dump())
    db.add(new_class)
    db.commit()
    db.refresh(new_class)
    return new_class


@router.put("/{class_id}", response_model=ClassResponse)
def update_class(class_id: str, class_data: ClassCreate, db: Session = Depends(get_db)):
    """Update an existing class."""
    cls = db.query(ClassModel).filter(ClassModel.class_id == class_id).first()
    if not cls:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Class with ID '{class_id}' not found"
        )

    cls.class_name = class_data.class_name
    cls.advisor = class_data.advisor
    db.commit()
    db.refresh(cls)
    return cls


@router.delete("/{class_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_class(class_id: str, db: Session = Depends(get_db)):
    """Delete a class by class_id."""
    cls = db.query(ClassModel).filter(ClassModel.class_id == class_id).first()
    if not cls:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Class with ID '{class_id}' not found"
        )

    db.delete(cls)
    db.commit()
    return None
