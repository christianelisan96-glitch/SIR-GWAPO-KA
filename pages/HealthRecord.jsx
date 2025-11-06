import React, { useEffect, useState } from "react";
import { Breadcrumb, Row, Col, Button } from "react-bootstrap";
import HealthRecordTable from "../components/HealthRecordTable";
import HealthRecordModal from "../components/HealthRecordModal";
import axios from "axios";

const HealthRecord = () => {
  const [show, setShow] = useState(false);
  const [listOfHealthRecord, setListOfHealthRecord] = useState([]);
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [patients, setPatients] = useState([]); // list of all patients for dropdown

  const handleClose = () => {
    setShow(false);
    setSelectedRecord(null);
  };
  const handleShow = () => setShow(true);

  // Fetch all health records
  const fetchHealthRecords = async () => {
    try {
      const response = await axios.get("http://localhost:3005/api/healthrecord");
      setListOfHealthRecord(response.data);
    } catch (error) {
      console.error("Error fetching health records:", error);
    }
  };

  // Fetch all patients (for name display)
  const fetchPatients = async () => {
    try {
      const res = await axios.get("http://localhost:3005/api/patient");
      setPatients(res.data);
    } catch (err) {
      console.error("Error fetching patients:", err);
    }
  };

  useEffect(() => {
    fetchHealthRecords();
    fetchPatients();
  }, []);

  // Delete with alert
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this health record?");
    if (!confirmDelete) return;

    try {
      await axios.delete(`http://localhost:3005/api/healthrecord/${id}`);
      alert("Health record deleted successfully!");
      fetchHealthRecords();
    } catch (error) {
      console.error("Error deleting record:", error);
      alert("Failed to delete health record.");
    }
  };

  // Edit record
  const handleUpdate = (record) => {
    setSelectedRecord(record);
    setShow(true);
  };

  return (
    <div className="mx-3 mb-4">
      <Breadcrumb>
        <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
        <Breadcrumb.Item active>Health Record</Breadcrumb.Item>
      </Breadcrumb>

      <div className="mb-4">
        <h1>List of Health Records</h1>
      </div>

      <Row>
        <Col md={{ span: 4, offset: 8 }}>
          <div className="d-grid mb-3">
            <Button variant="success" onClick={handleShow}>
              Add Health Record
            </Button>
          </div>
        </Col>
      </Row>

      <HealthRecordTable
        data={listOfHealthRecord}
        handleDelete={handleDelete}
        handleUpdate={handleUpdate}
        patients={patients}
      />

      <HealthRecordModal
        show={show}
        handleClose={handleClose}
        fetchHealthRecords={fetchHealthRecords}
        selectedRecord={selectedRecord}
        patients={patients}
      />
    </div>
  );
};

export default HealthRecord;
