import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { FaUserInjured, FaHeartbeat, FaNotesMedical, FaBell } from "react-icons/fa";
import "../styles/Home.css"; // optional custom styles

const Home = () => {
  return (
    <div className="home-page py-4 bg-light">
      <Container>
        <Row className="text-center mb-5">
          <Col>
            <h1 className="fw-bold text-primary">🏥 Health Monitoring System</h1>
            <p className="lead text-muted">
              Track patient records, vital signs, and alerts — all in one place.
            </p>
          </Col>
        </Row>

        <Row className="g-4">
          {/* Patient */}
          <Col md={3}>
            <Card className="shadow-sm border-0 h-100 text-center card-hover">
              <Card.Body>
                <FaUserInjured size={50} className="text-info mb-3" />
                <Card.Title>Patients</Card.Title>
                <Card.Text>
                  Manage patient profiles and contact information.
                </Card.Text>
                <Button variant="info" href="/patient">
                  View Patients
                </Button>
              </Card.Body>
            </Card>
          </Col>

          {/* Health Record */}
          <Col md={3}>
            <Card className="shadow-sm border-0 h-100 text-center card-hover">
              <Card.Body>
                <FaNotesMedical size={50} className="text-success mb-3" />
                <Card.Title>Health Records</Card.Title>
                <Card.Text>
                  Access and update medical history and diagnoses.
                </Card.Text>
                <Button variant="success" href="/healthrecord">
                  View Records
                </Button>
              </Card.Body>
            </Card>
          </Col>

          {/* Vitals */}
          <Col md={3}>
            <Card className="shadow-sm border-0 h-100 text-center card-hover">
              <Card.Body>
                <FaHeartbeat size={50} className="text-danger mb-3" />
                <Card.Title>Vitals</Card.Title>
                <Card.Text>
                  Monitor heart rate, blood pressure, and other vital signs.
                </Card.Text>
                <Button variant="danger" href="/vitals">
                  Check Vitals
                </Button>
              </Card.Body>
            </Card>
          </Col>

          {/* Alerts */}
          <Col md={3}>
            <Card className="shadow-sm border-0 h-100 text-center card-hover">
              <Card.Body>
                <FaBell size={50} className="text-warning mb-3" />
                <Card.Title>Alerts</Card.Title>
                <Card.Text>
                  View system alerts for abnormal readings or issues.
                </Card.Text>
                <Button variant="warning" href="/alert">
                  View Alerts
                </Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Home;
