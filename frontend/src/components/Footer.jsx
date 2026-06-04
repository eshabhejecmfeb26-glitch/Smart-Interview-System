import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const Footer = () => {
  return (
    <footer className="bg-dark text-light py-4 mt-auto">
      <Container>
        <Row>
          <Col md={6}>
            <h5>Smart Interview Management System</h5>
            <p className="text-muted">Streamlining your recruitment process</p>
          </Col>
          <Col md={6} className="text-md-end">
            <p className="text-muted mb-0">&copy; 2024 Smart Interview. All rights reserved.</p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
