import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import StudentService from "../services/StudentService";

function UpdateStudent() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [student, setStudent] = useState({
    name: "",
    email: "",
    course: "",
  });

  useEffect(() => {
    StudentService.getAllStudents().then((res) => {
      const found = res.data.find((s) => s.id === parseInt(id));
      if (found) setStudent(found);
    });
  }, [id]);

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const updateStudent = (e) => {
    e.preventDefault();
    StudentService.updateStudent(id, student).then(() => {
      navigate("/");
    });
  };

  return (
    <div className="container d-flex justify-content-center align-items-center mt-5">
      <div className="card shadow" style={{ width: "450px" }}>
        <div className="card-body">
          <h3 className="card-title text-center mb-4">Update Student</h3>

          <form onSubmit={updateStudent}>
            <div className="mb-3">
              <label className="form-label">Name</label>
              <input
                type="text"
                name="name"
                value={student.name}
                onChange={handleChange}
                className="form-control"
                placeholder="Enter student name"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                name="email"
                value={student.email}
                onChange={handleChange}
                className="form-control"
                placeholder="Enter email address"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Course</label>
              <input
                type="text"
                name="course"
                value={student.course}
                onChange={handleChange}
                className="form-control"
                placeholder="Enter course name"
                required
              />
            </div>

            <div className="d-flex justify-content-between">
              <button type="submit" className="btn btn-success">
                Update
              </button>

              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => navigate("/")}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default UpdateStudent;
