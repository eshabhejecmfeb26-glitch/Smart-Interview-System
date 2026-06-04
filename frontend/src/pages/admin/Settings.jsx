import React from 'react';
import { Container, Card, Form, Button, Alert } from 'react-bootstrap';
import { useState } from 'react';

const AdminSettings = () => {
  const [settings, setSettings] = useState({
    siteName: 'Smart Interview Management System',
    siteEmail: 'admin@smartinterview.com',
    maxFileSize: '5',
    allowedFileTypes: 'PDF, DOCX',
  });
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    setSettings({ ...settings, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess('Settings saved successfully!');
    setTimeout(() => setSuccess(''), 3000);
  };

  return (
    <Container className="py-4">
      <h2 className="mb-4">System Settings</h2>
      {success && <Alert variant="success">{success}</Alert>}

      <Card>
        <Card.Body>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Site Name</Form.Label>
              <Form.Control
                type="text"
                name="siteName"
                value={settings.siteName}
                onChange={handleChange}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Site Email</Form.Label>
              <Form.Control
                type="email"
                name="siteEmail"
                value={settings.siteEmail}
                onChange={handleChange}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Max File Size (MB)</Form.Label>
              <Form.Control
                type="number"
                name="maxFileSize"
                value={settings.maxFileSize}
                onChange={handleChange}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Allowed File Types</Form.Label>
              <Form.Control
                type="text"
                name="allowedFileTypes"
                value={settings.allowedFileTypes}
                onChange={handleChange}
              />
            </Form.Group>
            <Button variant="primary" type="submit">
              Save Settings
            </Button>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default AdminSettings;
