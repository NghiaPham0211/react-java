import React from "react";

function StudentItem(props) {
  return (
    <tr>
      <td scope="col">{props.student.id}</td>
      <td scope="col">{props.student.name}</td>
      <td scope="col">{props.student.age}</td>
    </tr>
  );
}

export default StudentItem;
