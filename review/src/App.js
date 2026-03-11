import logo from "./logo.svg";
import "./App.css";
import react from "react";
import { useState } from "react";
import StudentTable from "./components/StudentTable";

function App() {
  const [students, setStudents] = useState([
    { id: 1, name: "Nguyễn Văn A", age: 20 },
    { id: 2, name: "Trần Thị B", age: 22 },
    { id: 3, name: "Lê Văn C", age: 21 },
  ]);

  const addStudent = () => {
    const newStudent = {
      id: students.length + 1,
      name: "Nguyễn Văn D",
      age: 23,
    };
    setStudents([...students, newStudent]);
  };
  return (
    <div className="App">
      <div className="card-head">
        <h1 className="card-title">Danh sách sinh viên</h1>
      </div>
      <div>
        <StudentTable students={students} />
        <button onClick={addStudent}>Thêm sinh viên</button>
      </div>
    </div>
  );
}

export default App;
