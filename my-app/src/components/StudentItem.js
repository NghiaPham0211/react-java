import React from "react";
function StudentItem(props) {
  const deleteItem = () => {
    props.deleteStudent(props.studentId);
  };
  return (
    <tr>
      <td>{props.studentId}</td>
      <td>{props.studentName}</td>
      <td>{props.studentDob}</td>
      <td>
        <button className="btn btn-danger" onClick={deleteItem}>
          Xóa
        </button>
      </td>
    </tr>
  );
}

export default StudentItem;
