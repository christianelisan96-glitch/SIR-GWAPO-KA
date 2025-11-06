import React from "react";
import { Button, Table } from "react-bootstrap";
import { MdEdit, MdDelete } from "react-icons/md";

const PatientTable = ({ data, handleDelete, handleUpdate }) => {
  return (
    <div>
      <Table responsive="sm" striped bordered hover>
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Date of Birth</th>
            <th>Gender</th>
            <th>Contact Info</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {data.map((patient, key) => (
            <tr key={key}>
              <td>{key + 1}</td>
              <td>{patient.name}</td>
              <td>{patient.dateofbirth?.split("T")[0]}</td>
              <td>{patient.gender}</td>
              <td>{patient.contactInfo}</td>
              <td>
                <Button
                  variant="warning"
                  size="sm"
                  title="Edit"
                  onClick={() => handleUpdate(patient)}
                >
                  <MdEdit />
                </Button>{" "}
                <Button
                  variant="danger"
                  size="sm"
                  title="Delete"
                  onClick={() => handleDelete(patient.id)}
                >
                  <MdDelete />
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
};

export default PatientTable;
