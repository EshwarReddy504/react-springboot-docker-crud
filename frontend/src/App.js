import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {

  const API = "http://host.docker.internal:9090/students";

  const [students, setStudents] = useState([]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");

  const [editId, setEditId] = useState(null);

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = async () => {
    const result = await axios.get(API);
    setStudents(result.data);
  };

  const addStudent = async () => {

    if (editId === null) {

      await axios.post(API, {
        name,
        email,
        course
      });

    } else {

      await axios.put(`${API}/${editId}`, {
        name,
        email,
        course
      });

      setEditId(null);
    }

    setName("");
    setEmail("");
    setCourse("");

    loadStudents();
  };

  const deleteStudent = async (id) => {

    await axios.delete(`${API}/${id}`);

    loadStudents();
  };

  const editStudent = (student) => {

    setName(student.name);
    setEmail(student.email);
    setCourse(student.course);

    setEditId(student.id);
  };

  return (
    <div style={{ padding: "30px" }}>

      <h2>Student Management System</h2>

      <h3>{editId ? "Update Student" : "Add Student"}</h3>

      <input
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br /><br />

      <input
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br /><br />

      <input
        placeholder="Enter Course"
        value={course}
        onChange={(e) => setCourse(e.target.value)}
      />

      <br /><br />

      <button onClick={addStudent}>
        {editId ? "Update Student" : "Add Student"}
      </button>

      <hr />

      <h3>Student List</h3>

      <table border="1" cellPadding="10">

        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Course</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>

          {students.map((student) => (

            <tr key={student.id}>

              <td>{student.id}</td>
              <td>{student.name}</td>
              <td>{student.email}</td>
              <td>{student.course}</td>

              <td>

                <button
                  onClick={() => editStudent(student)}
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteStudent(student.id)}
                  style={{ marginLeft: "10px" }}
                >
                  Delete
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default App;