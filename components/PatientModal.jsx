import React, { useEffect, useState } from "react";
import { Button, Form, Modal } from "react-bootstrap";
import axios from "axios";

const PatientModal = ({ show, handleClose, fetchPatients, selectedPatient }) => {
  const [formData, setFormData] = useState({
    name: "",
    dateofbirth: "",
    gender: "",
    contactInfo: "",
  });

  // Prefill form when editing
  useEffect(() => {
    if (selectedPatient) {
      setFormData({
        name: selectedPatient.name,
        dateofbirth: selectedPatient.dateofbirth,
        gender: selectedPatient.gender,
        contactInfo: selectedPatient.contactinfo,
      });
    } else {
      setFormData({
        name: "",
        dateofbirth: "",
        gender: "",
        contactInfo: "",
      });
    }
  }, [selectedPatient]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    try {
      if (selectedPatient) {
        // UPDATE
        await axios.put(
          `http://localhost:3005/api/patient/${selectedPatient.id}`,
          formData
        );
        alert("Patient updated successfully!");
      } else {
        // CREATE
        await axios.post("http://localhost:3005/api/patient/new", formData);
        alert("Patient added successfully!");
      }

      handleClose();
      fetchPatients();
    } catch (error) {
      console.error("Error saving patient:", error);
      alert("Failed to save patient.");
    }
  };

  return (
    <Modal show={show} onHide={handleClose} backdrop="static" keyboard={false}>
      <Modal.Header closeButton>
        <Modal.Title>
          {selectedPatient ? "Edit Patient" : "Add New Patient"}
        </Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <Form>
          <Form.Group className="mb-3">
            <Form.Label>Full Name</Form.Label>
            <Form.Control
              type="text"
              name="name"
              placeholder="Enter full name"
              value={formData.name}
              onChange={handleChange}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Date of Birth</Form.Label>
            <Form.Control
              type="date"
              name="dateofbirth"
              value={formData.dateofbirth}
              onChange={handleChange}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Gender</Form.Label>
            <Form.Select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
            >
              <option value="">Select gender...</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </Form.Select>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Contact Info</Form.Label>
            <Form.Control
              type="text"
              name="contactInfo"
              placeholder="Enter contact number or email"
              value={formData.contactInfo}
              onChange={handleChange}
            />
          </Form.Group>
        </Form>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          Close
        </Button>
        <Button variant="primary" onClick={handleSave}>
          {selectedPatient ? "Save Changes" : "Add Patient"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default PatientModal;
