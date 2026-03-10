# schemas/student.py — Pydantic schemas for Student (Phase 2: added class_id)
from pydantic import BaseModel, Field
from typing import Optional


class StudentCreate(BaseModel):
    """Schema for creating a new student."""
    student_id: str = Field(..., min_length=1, description="Unique student ID")
    name: str = Field(..., min_length=1, description="Student full name")
    birth_year: int = Field(..., ge=1900, le=2010, description="Year of birth")
    major: str = Field(..., min_length=1, description="Major/field of study")
    gpa: float = Field(..., ge=0.0, le=4.0, description="GPA from 0.0 to 4.0")
    class_id: Optional[str] = Field(None, description="Class ID the student belongs to")


class StudentUpdate(BaseModel):
    """Schema for updating an existing student (all fields optional)."""
    name: Optional[str] = Field(None, min_length=1)
    birth_year: Optional[int] = Field(None, ge=1900, le=2010)
    major: Optional[str] = Field(None, min_length=1)
    gpa: Optional[float] = Field(None, ge=0.0, le=4.0)
    class_id: Optional[str] = Field(None)


class StudentResponse(BaseModel):
    """Schema for returning student data to the client."""
    id: int
    student_id: str
    name: str
    birth_year: int
    major: str
    gpa: float
    class_id: Optional[str] = None

    class Config:
        from_attributes = True
