# models/student.py — SQLAlchemy ORM model for Student (Phase 2: added class_id)
from sqlalchemy import Column, Integer, String, Float, ForeignKey
from sqlalchemy.orm import relationship
from database import Base


class Student(Base):
    """Student table — stores all student records."""
    __tablename__ = "students"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    student_id = Column(String, unique=True, nullable=False, index=True)  # e.g. "SV001"
    name = Column(String, nullable=False)
    birth_year = Column(Integer, nullable=False)
    major = Column(String, nullable=False)
    gpa = Column(Float, nullable=False)

    # Phase 2: Foreign key linking student to a class
    class_id = Column(String, ForeignKey("classes.class_id"), nullable=True)

    # Relationship back to ClassModel
    class_rel = relationship("ClassModel", back_populates="students")
