import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';

const About = () => {
  return (
    <Container className="py-5">
      <h1 className="text-center mb-5">About Us</h1>
      
      <Row className="mb-5">
        <Col md={12}>
          <Card className="p-4">
            <Card.Body>
              <h3>Our Mission</h3>
              <p className="lead">
                To revolutionize the recruitment process by providing a comprehensive, user-friendly platform 
                that connects candidates, HR professionals, and interviewers in a seamless ecosystem.
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="mb-5">
        <Col md={6}>
          <Card className="h-100 p-4">
            <Card.Body>
              <h4>Our Vision</h4>
              <p>
                We envision a world where recruitment is efficient, transparent, and accessible to everyone. 
                Our platform aims to eliminate the traditional barriers in the hiring process and create 
                opportunities for both employers and job seekers.
              </p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6}>
          <Card className="h-100 p-4">
            <Card.Body>
              <h4>What We Do</h4>
              <p>
                Smart Interview Management System provides end-to-end solutions for recruitment, from job 
                posting and candidate application tracking to interview scheduling and analytics. Our platform 
                is designed to streamline the entire hiring workflow.
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row>
        <Col md={4} className="mb-4">
          <Card className="h-100 text-center p-4">
            <Card.Body>
              <h3 className="text-primary">500+</h3>
              <p>Companies Using Our Platform</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4} className="mb-4">
          <Card className="h-100 text-center p-4">
            <Card.Body>
              <h3 className="text-primary">10,000+</h3>
              <p>Successful Placements</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4} className="mb-4">
          <Card className="h-100 text-center p-4">
            <Card.Body>
              <h3 className="text-primary">98%</h3>
              <p>Customer Satisfaction</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default About;
