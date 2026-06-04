import React from 'react';
import { Container, Row, Col, Button, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaBriefcase, FaUsers, FaCheckCircle, FaRocket } from 'react-icons/fa';

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <div className="bg-primary text-white py-5 mb-5">
        <Container>
          <Row className="align-items-center">
            <Col md={6}>
              <h1 className="display-4 fw-bold">Smart Interview Management System</h1>
              <p className="lead mb-4">
                Streamline your recruitment process with our comprehensive interview management platform.
                Connect candidates, HR professionals, and interviewers seamlessly.
              </p>
              <div className="d-flex gap-3">
                <Button as={Link} to="/register" variant="light" size="lg">
                  Get Started
                </Button>
                <Button as={Link} to="/about" variant="outline-light" size="lg">
                  Learn More
                </Button>
              </div>
            </Col>
            <Col md={6} className="text-center">
              <FaRocket size={200} className="text-white opacity-75" />
            </Col>
          </Row>
        </Container>
      </div>

      {/* Features Section */}
      <Container className="mb-5">
        <h2 className="text-center mb-5">Key Features</h2>
        <Row>
          <Col md={3} className="mb-4">
            <Card className="h-100 text-center p-4">
              <Card.Body>
                <FaBriefcase size={50} className="text-primary mb-3" />
                <Card.Title>Job Management</Card.Title>
                <Card.Text>Create, update, and manage job postings efficiently.</Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={3} className="mb-4">
            <Card className="h-100 text-center p-4">
              <Card.Body>
                <FaUsers size={50} className="text-primary mb-3" />
                <Card.Title>Candidate Tracking</Card.Title>
                <Card.Text>Track applications and candidate progress seamlessly.</Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={3} className="mb-4">
            <Card className="h-100 text-center p-4">
              <Card.Body>
                <FaCheckCircle size={50} className="text-primary mb-3" />
                <Card.Title>Interview Scheduling</Card.Title>
                <Card.Text>Schedule and manage interviews with ease.</Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={3} className="mb-4">
            <Card className="h-100 text-center p-4">
              <Card.Body>
                <FaRocket size={50} className="text-primary mb-3" />
                <Card.Title>Analytics Dashboard</Card.Title>
                <Card.Text>Get insights with comprehensive analytics and reports.</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      {/* User Roles Section */}
      <Container className="mb-5">
        <h2 className="text-center mb-5">User Roles</h2>
        <Row>
          <Col md={3} className="mb-4">
            <Card className="h-100">
              <Card.Header className="bg-primary text-white">Admin</Card.Header>
              <Card.Body>
                <ul>
                  <li>Manage Users</li>
                  <li>Manage Roles</li>
                  <li>View Reports</li>
                  <li>System Settings</li>
                </ul>
              </Card.Body>
            </Card>
          </Col>
          <Col md={3} className="mb-4">
            <Card className="h-100">
              <Card.Header className="bg-success text-white">HR</Card.Header>
              <Card.Body>
                <ul>
                  <li>Create Jobs</li>
                  <li>View Applications</li>
                  <li>Shortlist Candidates</li>
                  <li>Schedule Interviews</li>
                </ul>
              </Card.Body>
            </Card>
          </Col>
          <Col md={3} className="mb-4">
            <Card className="h-100">
              <Card.Header className="bg-info text-white">Interviewer</Card.Header>
              <Card.Body>
                <ul>
                  <li>View Assigned Interviews</li>
                  <li>View Candidate Profiles</li>
                  <li>View Interview Schedules</li>
                </ul>
              </Card.Body>
            </Card>
          </Col>
          <Col md={3} className="mb-4">
            <Card className="h-100">
              <Card.Header className="bg-warning text-dark">Candidate</Card.Header>
              <Card.Body>
                <ul>
                  <li>Create Profile</li>
                  <li>Upload Resume</li>
                  <li>Apply for Jobs</li>
                  <li>View Application Status</li>
                </ul>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      {/* CTA Section */}
      <div className="bg-light py-5">
        <Container className="text-center">
          <h2 className="mb-4">Ready to Get Started?</h2>
          <p className="lead mb-4">Join thousands of professionals using our platform today.</p>
          <Button as={Link} to="/register" variant="primary" size="lg">
            Register Now
          </Button>
        </Container>
      </div>
    </div>
  );
};

export default Home;
