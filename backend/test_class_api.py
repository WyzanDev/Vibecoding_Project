# test_class_api.py - Lightweight script to verify class relationship deletion
import requests

API_URL = "http://localhost:8000/api"

def test_cascade_delete():
    print("Testing Class Creation...")
    # 1. Create a class
    cls_data = {"class_id": "TEST_CLS_01", "class_name": "Test Class", "advisor": "Test Advisor"}
    res_cls = requests.post(f"{API_URL}/classes/", json=cls_data)
    if res_cls.status_code != 201:
        print("Failed to create class", res_cls.json())
        return False
    print("Class created successfully.")

    # 2. Add a student to that class
    print("Testing Student Creation...")
    stu_data = {
        "student_id": "TEST_SV_01",
        "name": "Test Student",
        "birth_year": 2000,
        "major": "Testing",
        "gpa": 4.0,
        "class_id": "TEST_CLS_01"
    }
    res_stu = requests.post(f"{API_URL}/students/", json=stu_data)
    if res_stu.status_code != 201:
        print("Failed to create student", res_stu.json())
        return False
    print("Student created successfully.")

    # 3. Delete the class
    print("Testing Cascade Deletion...")
    res_del = requests.delete(f"{API_URL}/classes/TEST_CLS_01")
    if res_del.status_code != 204:
        print("Failed to delete class")
        return False
    
    # 4. Verify student is deleted
    res_verify = requests.get(f"{API_URL}/students/TEST_SV_01")
    if res_verify.status_code == 404:
        print("Success! Student was cascaded successfully.")
        return True
    else:
        print("Failure: Student still exists!")
        return False

if __name__ == "__main__":
    test_cascade_delete()
