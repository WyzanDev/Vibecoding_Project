# schemas/class_schema.py — Pydantic schemas for Class (Phase 2)
from pydantic import BaseModel, Field


class ClassCreate(BaseModel):
    """Schema for creating a new class."""
    class_id: str = Field(..., min_length=1, description="Unique class ID")
    class_name: str = Field(..., min_length=1, description="Class name")
    advisor: str = Field(..., min_length=1, description="Class advisor name")


class ClassResponse(BaseModel):
    """Schema for returning class data."""
    id: int
    class_id: str
    class_name: str
    advisor: str

    class Config:
        from_attributes = True
