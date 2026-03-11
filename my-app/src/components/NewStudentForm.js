import React from "react";
import { useState } from "react";

function NewStudentForm(props) {
  const [studentName, setStudentName] = useState("");
  const [studentAge, setStudentAge] = useState("");
  const saveStudent = () => {
    if (studentName && studentAge) {
      props.addStudent(studentName, studentAge);
      setStudentName("");
      setStudentAge("");
    } else {
      alert("Vui lòng nhập đầy đủ thông tin sinh viên!");
    }
  };

  return (
    <div>
      <h2>THÊM SINH VIÊN</h2>
      <div>
        <label className="float-start">Họ tên</label>
        <input
          type="text"
          className="form-control"
          value={studentName}
          onChange={(e) => setStudentName(e.target.value)}
        />
      </div>
      <div>
        <label className="float-start">Tuổi</label>
        <input
          type="text"
          className="form-control"
          value={studentAge}
          onChange={(e) => setStudentAge(e.target.value)}
        />
      </div>
      <button
        className="btn btn-primary mt-4 float-start"
        onClick={saveStudent}
      >
        Thêm sinh viên
      </button>
    </div>
  );
}
export default NewStudentForm;
