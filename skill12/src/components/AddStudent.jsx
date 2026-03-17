import axios from "axios";
import { useState, useEffect } from "react";

function AddStudent({ editData, refresh, clearEdit }) {
  const [student, setStudent] = useState({
    name: "",
    email: "",
    course: ""
  });

  useEffect(() => {
    if (editData) setStudent(editData);
  }, [editData]);

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (student.id) {
      axios.put(`http://localhost:8080/students/${student.id}`, student)
        .then(() => {
          refresh();
          clearEdit();
        });
    } else {
      axios.post("http://localhost:8080/students", student)
        .then(() => {
          refresh();
          setStudent({ name: "", email: "", course: "" });
        });
    }
  };

  return (
    <div>
      <h2>{student.id ? "Update Student" : "Add Student"}</h2>

      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" value={student.name} onChange={handleChange} /><br /><br />
        <input name="email" placeholder="Email" value={student.email} onChange={handleChange} /><br /><br />
        <input name="course" placeholder="Course" value={student.course} onChange={handleChange} /><br /><br />

        <button type="submit">
          {student.id ? "Update" : "Add"}
        </button>

        {student.id && (
          <button type="button" onClick={clearEdit}>Cancel</button>
        )}
      </form>
    </div>
  );
}

export default AddStudent;