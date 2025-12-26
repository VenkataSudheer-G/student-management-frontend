import React, { useState } from "react";
import StudentService from "../services/StudentService";

function AddStudent() {
  const [student, setStudent] = useState({
    name: "",
    email: "",
    course: "",
  });

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const saveStudent = (e) => {
    e.preventDefault();
    StudentService.addStudent(student).then(() => alert("Student Added"));
  };

  return (
    <div className="container mt-4">
      <h2>Add Student</h2>
      <form>
        <input
          name="name"
          placeholder="Name"
          onChange={handleChange}
          className="form-control mb-2"
        />
        <input
          name="email"
          placeholder="Email"
          onChange={handleChange}
          className="form-control mb-2"
        />
        <input
          name="course"
          placeholder="Course"
          onChange={handleChange}
          className="form-control mb-2"
        />
        <button onClick={saveStudent} className="btn btn-primary">
          Save
        </button>
      </form>
    </div>
  );
}

export default AddStudent;
