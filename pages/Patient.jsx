import React, { useEffect, useState } from "react";
import { Breadcrumb, Row, Col, Button } from "react-bootstrap";
import PatientTable from "../components/PatientTable";
import PatientModal from "../components/PatientModal";
import axios from "axios";

const Patient = () => {
  const [show, setShow] = useState(false);
  const [listOfPatient, setListOfPatient] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState(null); // for edit

  const handleClose = () => {
    setShow(false);
    setSelectedPatient(null);
  };

  const handleShow = () => setShow(true);

  // ✅ Fetch all patients
  const fetchPatients = async () => {
    try {
      const response = await axios.get("http://localhost:3005/api/patient");
      setListOfPatient(response.data);
    } catch (error) {
      console.error("Error fetching patients:", error);
    }
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  // ✅ Delete with alert confirmation
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this patient?"
    );
    if (!confirmDelete) return;

    try {
      await axios.delete(`http://localhost:3005/api/patient/${id}`);
      alert("Patient deleted successfully!");
      fetchPatients();
    } catch (error) {
      console.error("Error deleting patient:", error);
      alert("Failed to delete patient.");
    }
  };

  // ✅ Edit: show modal and prefill data
  const handleUpdate = (patient) => {
    setSelectedPatient(patient);
    setShow(true);
  };

  return (
    <div className="mx-3 mb-4">
      <Breadcrumb>
        <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
        <Breadcrumb.Item active>Patient</Breadcrumb.Item>
      </Breadcrumb>

      <div className="mb-4">
        <h1>List of Patients</h1>
      </div>

      <Row>
        <Col md={{ span: 4, offset: 8 }}>
          <div className="d-grid mb-3">
            <Button variant="success" onClick={handleShow}>
              Add Patient
            </Button>
          </div>
        </Col>
      </Row>

      <PatientTable
        data={listOfPatient}
        handleDelete={handleDelete}
        handleUpdate={handleUpdate}
      />

      <PatientModal
        show={show}
        handleClose={handleClose}
        fetchPatients={fetchPatients}
        selectedPatient={selectedPatient}
      />
    </div>
  );
};

export default Patient;
