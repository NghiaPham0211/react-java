import React from "react";
import StudentItem from "./StudentItem";

function StudentsTable(props) {
  return (
    <table className="table table-bordered table-striped table-hover">
      <thead>
        <tr>
          <th scope="col">Mã sinh viên</th>
          <th scope="col">Họ tên</th>
          <th scope="col">Ngày sinh</th>
        </tr>
      </thead>
      <tbody>
        {props.students.map((student) => (
          <StudentItem
            key={student.studentId}
            studentId={student.studentId}
            studentName={student.studentName}
            studentDob={student.studentDob}
            deleteStudent={props.deleteStudent}
          />
        ))}
      </tbody>
    </table>
  );
}

export default StudentsTable;
