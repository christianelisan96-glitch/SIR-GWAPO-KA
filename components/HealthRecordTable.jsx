import React from "react";
import { Button, Table } from "react-bootstrap";
import { MdEdit, MdDelete } from "react-icons/md";

const HealthRecordTable = ({ data, handleDelete, handleUpdate, patients }) => {
  const getPatientName = (patientId) => {
    const patient = patients.find((p) => p.id === patientId);
    return patient ? patient.name : "Unknown";
  };

  return (
    <div>
      <Table responsive="sm" striped bordered hover>
        <thead>
          <tr>
            <th>#</th>
            <th>Value</th>
            <th>Date</th>
            <th>Patient</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {data.map((record, key) => (
            <tr key={key}>
              <td>{key + 1}</td>
              <td>{record.value}</td>
              <td>{record.date?.split("T")[0]}</td>
              <td>{getPatientName(record.PatientId)}</td>
              <td>
                <Button
                  variant="warning"
                  size="sm"
                  title="Edit"
                  onClick={() => handleUpdate(record)}
                >
                  <MdEdit />
                </Button>{" "}
                <Button
                  variant="danger"
                  size="sm"
                  title="Delete"
                  onClick={() => handleDelete(record.id)}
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

export default HealthRecordTable;
