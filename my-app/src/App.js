import logo from "./logo.svg";
import "./App.css";
import StudentItem from "./components/StudentItem";
import StudentsTable from "./components/StudentsTable";
import { useState } from "react";
import NewStudentForm from "./components/NewStudentForm";

function App() {
  const [students, setStudents] = useState([
    {
      studentId: 1,
      studentName: "Nguyễn Văn A",
      studentDob: "2000-01-01",
    },
    { studentId: 2, studentName: "Trần Thị B", studentDob: "2000-02-02" },
    { studentId: 3, studentName: "Lê Văn C", studentDob: "2000-03-03" },
    { studentId: 4, studentName: "Phạm Thị D", studentDob: "2000-04-04" },
    {
      studentId: 5,
      studentName: "Hoàng Văn E",
      studentDob: "2000-05-05",
    },
    { studentId: 6, studentName: "Đỗ Thị F", studentDob: "2000-06-06" },
  ]);

  const [showForm, setShowForm] = useState(false);

  const addStudent = (name, age) => {
    const newStudent = {
      studentId: students.length + 1,
      studentName: name,
      studentDob: age,
    };
    setStudents([...students, newStudent]);
  };

  const deleteStudent = (studentId) => {
    setStudents(students.filter((student) => student.studentId !== studentId));
  };
  return (
    <div className="App">
      <div className="card">
        <div className="card-header">
          <h1>Danh sách sinh viên</h1>
        </div>
        <div className="card-body">
          <StudentsTable students={students} deleteStudent={deleteStudent} />
          <button
            className="btn btn-primary float-start"
            onClick={() => {
              setShowForm(!showForm);
            }}
          >
            {showForm ? "Đóng form" : "Mở form"}
          </button>
          {showForm && (
            <NewStudentForm className="mt-4" addStudent={addStudent} />
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
