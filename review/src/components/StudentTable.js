import React from "react";
import StudentItem from "./StudentItem";

function StudentTable(props) {
  return (
    <table className="table table-striped table-hover">
      <thead>
        <tr>
          <th scope="col">ID</th>
          <th scope="col">Name</th>
          <th scope="col">Age</th>
        </tr>
      </thead>
      <tbody>
        {props.students.map((student) => (
          <StudentItem student={student} />
        ))}
      </tbody>
    </table>
  );
}
export default StudentTable;
