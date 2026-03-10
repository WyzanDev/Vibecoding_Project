# seed_data.py — Populate the database with sample classes and students (Phase 2)
"""
Run this script to add sample data to the database:
    python seed_data.py
"""
from database import SessionLocal, engine, Base
from models.class_model import ClassModel
from models.student import Student

# Sample class data
SAMPLE_CLASSES = [
    {"class_id": "CLS001", "class_name": "Computer Science 2024A", "advisor": "Dr. Nguyen Van Minh"},
    {"class_id": "CLS002", "class_name": "Information Technology 2024B", "advisor": "Dr. Tran Thi Lan"},
    {"class_id": "CLS003", "class_name": "Data Science 2024A", "advisor": "Dr. Le Van Thanh"},
    {"class_id": "CLS004", "class_name": "Software Engineering 2024A", "advisor": "Dr. Pham Thi Mai"},
]

# Sample student data (linked to classes)
SAMPLE_STUDENTS = [
    {"student_id": "SV001", "name": "Nguyen Van An", "birth_year": 2002, "major": "Computer Science", "gpa": 3.6, "class_id": "CLS001"},
    {"student_id": "SV002", "name": "Tran Thi Binh", "birth_year": 2001, "major": "Information Technology", "gpa": 3.8, "class_id": "CLS002"},
    {"student_id": "SV003", "name": "Le Van Cuong", "birth_year": 2003, "major": "Computer Science", "gpa": 2.9, "class_id": "CLS001"},
    {"student_id": "SV004", "name": "Pham Thi Dung", "birth_year": 2002, "major": "Data Science", "gpa": 3.5, "class_id": "CLS003"},
    {"student_id": "SV005", "name": "Hoang Van Em", "birth_year": 2001, "major": "Information Technology", "gpa": 3.1, "class_id": "CLS002"},
    {"student_id": "SV006", "name": "Vo Thi Phuong", "birth_year": 2003, "major": "Software Engineering", "gpa": 3.9, "class_id": "CLS004"},
    {"student_id": "SV007", "name": "Dang Van Giang", "birth_year": 2002, "major": "Computer Science", "gpa": 2.5, "class_id": "CLS001"},
    {"student_id": "SV008", "name": "Bui Thi Hoa", "birth_year": 2001, "major": "Data Science", "gpa": 3.7, "class_id": "CLS003"},
    {"student_id": "SV009", "name": "Ngo Van Ich", "birth_year": 2003, "major": "Software Engineering", "gpa": 3.2, "class_id": "CLS004"},
    {"student_id": "SV010", "name": "Do Thi Kim", "birth_year": 2002, "major": "Information Technology", "gpa": 3.4, "class_id": "CLS002"},
]


def seed():
    """Insert sample classes and students into the database."""
    # Create tables if they don't exist
    Base.metadata.create_all(bind=engine)

    db = SessionLocal()
    try:
        # Seed classes first (students depend on them)
        existing_classes = db.query(ClassModel).count()
        if existing_classes == 0:
            for data in SAMPLE_CLASSES:
                db.add(ClassModel(**data))
            db.commit()
            print(f"Successfully seeded {len(SAMPLE_CLASSES)} classes!")
        else:
            print(f"Database already has {existing_classes} classes. Skipping class seed.")

        # Seed students
        existing_students = db.query(Student).count()
        if existing_students == 0:
            for data in SAMPLE_STUDENTS:
                db.add(Student(**data))
            db.commit()
            print(f"Successfully seeded {len(SAMPLE_STUDENTS)} students!")
        else:
            print(f"Database already has {existing_students} students. Skipping student seed.")

    except Exception as e:
        db.rollback()
        print(f"Error seeding data: {e}")
    finally:
        db.close()


if __name__ == "__main__":
    seed()
