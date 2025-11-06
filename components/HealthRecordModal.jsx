import React, { useEffect, useState } from "react";
import { Button, Form, Modal } from "react-bootstrap";
import axios from "axios";

const HealthRecordModal = ({
  show,
  handleClose,
  fetchHealthRecords,
  selectedRecord,
  patients,
}) => {
  const [formData, setFormData] = useState({
    value: "",
    date: "",
    PatientId: "",
  });

  // Prefill when editing
  useEffect(() => {
    if (selectedRecord) {
      setFormData({
        value: selectedRecord.value,
        date: selectedRecord.date?.split("T")[0],
        PatientId: selectedRecord.PatientId,
      });
    } else {
      setFormData({
        value: "",
        date: "",
        PatientId: "",
      });
    }
  }, [selectedRecord]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    try {
      if (selectedRecord) {
        // UPDATE
        await axios.put(
          `http://localhost:3005/api/healthrecord/${selectedRecord.id}`,
          formData
        );
        alert("Health record updated successfully!");
      } else {
        // CREATE
        await axios.post("http://localhost:3005/api/healthrecord/new", formData);
        alert("Health record added successfully!");
      }
      handleClose();
      fetchHealthRecords();
    } catch (error) {
      console.error("Error saving health record:", error);
      alert("Failed to save health record.");
    }
  };

  return (
    <Modal show={show} onHide={handleClose} backdrop="static" keyboard={false}>
      <Modal.Header closeButton>
        <Modal.Title>
          {selectedRecord ? "Edit Health Record" : "Add Health Record"}
        </Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <Form>
          <Form.Group className="mb-3">
            <Form.Label>Value</Form.Label>
            <Form.Control
              type="number"
              name="value"
              placeholder="Enter health record value"
              value={formData.value}
              onChange={handleChange}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Date</Form.Label>
            <Form.Control
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Patient</Form.Label>
            <Form.Select
              name="PatientId"
              value={formData.PatientId}
              onChange={handleChange}
            >
              <option value="">Select patient...</option>
              {patients.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </Form.Select>
          </Form.Group>
        </Form>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          Close
        </Button>
        <Button variant="primary" onClick={handleSave}>
          {selectedRecord ? "Save Changes" : "Add Record"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default HealthRecordModal;
