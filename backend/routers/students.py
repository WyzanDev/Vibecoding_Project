# routers/students.py — CRUD + Search + Stats + CSV Export for Students (Phase 2)
import csv
import io
from fastapi import APIRouter, Depends, HTTPException, Query, status
from fastapi.responses import StreamingResponse
from sqlalchemy import func
from sqlalchemy.orm import Session
from typing import List, Optional

from database import get_db
from models.student import Student
from schemas.student import StudentCreate, StudentUpdate, StudentResponse

router = APIRouter(prefix="/api/students", tags=["students"])


from models.class_model import ClassModel

@router.get("/stats")
def get_stats(db: Session = Depends(get_db)):
    """Get student statistics: total count, average GPA, count by major, and by class."""
    total_students = db.query(Student).count()
    total_classes = db.query(ClassModel).count()
    avg_gpa = db.query(func.avg(Student.gpa)).scalar() or 0.0

    # Count students by major
    major_counts = (
        db.query(Student.major, func.count(Student.id))
        .group_by(Student.major)
        .all()
    )
    by_major = {major: count for major, count in major_counts}

    # Count students by class
    class_counts = (
        db.query(Student.class_id, func.count(Student.id))
        .group_by(Student.class_id)
        .all()
    )
    by_class = {cls_id or "Chưa xếp lớp": count for cls_id, count in class_counts}

    return {
        "total_students": total_students,
        "total_classes": total_classes,
        "average_gpa": round(float(avg_gpa), 2),
        "by_major": by_major,
        "by_class": by_class,
    }


@router.get("/export/csv")
def export_csv(db: Session = Depends(get_db)):
    """Export all students to a CSV file."""
    students = db.query(Student).all()

    # Create CSV in memory
    output = io.StringIO()
    writer = csv.writer(output)

    # Header row
    writer.writerow(["student_id", "name", "birth_year", "major", "gpa", "class_id"])

    # Data rows
    for s in students:
        writer.writerow([s.student_id, s.name, s.birth_year, s.major, s.gpa, s.class_id or ""])

    output.seek(0)

    return StreamingResponse(
        iter([output.getvalue()]),
        media_type="text/csv",
        headers={"Content-Disposition": "attachment; filename=students_export.csv"},
    )


@router.get("/", response_model=List[StudentResponse])
def get_students(
    search: Optional[str] = Query(None, description="Search students by name (case-insensitive)"),
    db: Session = Depends(get_db),
):
    """Get all students, optionally filtered by name search."""
    query = db.query(Student)

    # Phase 2: Case-insensitive search by name
    if search:
        query = query.filter(Student.name.ilike(f"%{search}%"))

    students = query.all()
    return students


@router.get("/{student_id}", response_model=StudentResponse)
def get_student(student_id: str, db: Session = Depends(get_db)):
    """Get a single student by student_id."""
    student = db.query(Student).filter(Student.student_id == student_id).first()
    if not student:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Student with ID '{student_id}' not found"
        )
    return student


@router.post("/", response_model=StudentResponse, status_code=status.HTTP_201_CREATED)
def create_student(student_data: StudentCreate, db: Session = Depends(get_db)):
    """Create a new student. Validates duplicate student_id."""
    # Check for duplicate student_id
    existing = db.query(Student).filter(Student.student_id == student_data.student_id).first()
    if existing:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Student ID '{student_data.student_id}' already exists"
        )

    new_student = Student(**student_data.model_dump())
    db.add(new_student)
    db.commit()
    db.refresh(new_student)
    return new_student


@router.put("/{student_id}", response_model=StudentResponse)
def update_student(student_id: str, student_data: StudentUpdate, db: Session = Depends(get_db)):
    """Update an existing student by student_id."""
    student = db.query(Student).filter(Student.student_id == student_id).first()
    if not student:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Student with ID '{student_id}' not found"
        )

    # Only update fields that were provided
    update_data = student_data.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(student, field, value)

    db.commit()
    db.refresh(student)
    return student


@router.delete("/{student_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_student(student_id: str, db: Session = Depends(get_db)):
    """Delete a student by student_id."""
    student = db.query(Student).filter(Student.student_id == student_id).first()
    if not student:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Student with ID '{student_id}' not found"
        )

    db.delete(student)
    db.commit()
    return None
