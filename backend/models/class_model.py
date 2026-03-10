# models/class_model.py — SQLAlchemy ORM model for Class (Phase 2)
from sqlalchemy import Column, Integer, String
from sqlalchemy.orm import relationship
from database import Base


class ClassModel(Base):
    """Class table — stores class/group information."""
    __tablename__ = "classes"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    class_id = Column(String, unique=True, nullable=False, index=True)  # e.g. "CLS001"
    class_name = Column(String, nullable=False)
    advisor = Column(String, nullable=False)

    # Relationship: one class has many students (cascade delete students if class is deleted)
    students = relationship("Student", back_populates="class_rel", cascade="all, delete-orphan")
