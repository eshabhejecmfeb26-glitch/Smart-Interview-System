import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card, Button, Form, Modal, Alert } from 'react-bootstrap';
import { jobService } from '../../services/jobService';
import Loading from '../../components/Loading';

const HRJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingJob, setEditingJob] = useState(null);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    salary: '',
    location: '',
    experienceRequired: '',
    status: 'ACTIVE',
  });

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    loadJobs();
  }, []);

  const loadJobs = async () => {
    try {
      const response = await jobService.getAllJobs();

      if (response.success) {
        setJobs(response.data);
      }
    } catch (error) {
      setError('Failed to load jobs');
    } finally {
      setLoading(false);
    }
  };

  const handleShowModal = (job = null) => {
    setError('');
    setSuccess('');

    if (job) {
      setEditingJob(job);
      setFormData({
        title: job.title || '',
        description: job.description || '',
        salary: job.salary || '',
        location: job.location || '',
        experienceRequired: job.experienceRequired || '',
        status: job.status || 'ACTIVE',
      });
    } else {
      setEditingJob(null);
      setFormData({
        title: '',
        description: '',
        salary: '',
        location: '',
        experienceRequired: '',
        status: 'ACTIVE',
      });
    }

    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingJob(null);
    setError('');
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError('');
    setSuccess('');
    setSubmitting(true);

    try {
      let response;

      if (editingJob) {
        response = await jobService.updateJob(editingJob.jobId, formData);
      } else {
        response = await jobService.createJob(formData);
      }

      if (response.success) {
        setSuccess(editingJob ? 'Job updated successfully!' : 'Job created successfully!');
        await loadJobs();
        handleCloseModal();
      } else {
        setError(response.message || 'Operation failed');
      }
    } catch (error) {
      setError(error.response?.data?.message || 'An error occurred');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (jobId) => {
  if (!window.confirm('Are you sure you want to delete this job?')) return;

  try {
    const response = await jobService.deleteJob(jobId);

    if (response.success) {
      setSuccess('Job deleted successfully!');
      loadJobs();
    } else {
      setError(response.message || 'Failed to delete job');
    }
  } catch (error) {
    setError(error.response?.data?.message || 'An error occurred while deleting job');
  }
};

  if (loading) return <Loading />;

  return (
    <Container className="py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Manage Jobs</h2>

        <Button variant="primary" onClick={() => handleShowModal()}>
          Create Job
        </Button>
      </div>

      {error && <Alert variant="danger">{error}</Alert>}
      {success && <Alert variant="success">{success}</Alert>}

      <Row>
        {jobs.map((job) => (
          <Col key={job.jobId} md={6} className="mb-4">
            <Card className="h-100">
              <Card.Body>
                <Card.Title>{job.title}</Card.Title>

                <Card.Text>
                  <strong>Location:</strong> {job.location}
                </Card.Text>

                <Card.Text>
                  <strong>Salary:</strong> {job.salary || 'N/A'}
                </Card.Text>

                <Card.Text>
                  <strong>Experience:</strong> {job.experienceRequired || 'N/A'}
                </Card.Text>

                <Card.Text>
                  <strong>Status:</strong> {job.status}
                </Card.Text>

                <Card.Text className="text-muted">
                  {job.description}
                </Card.Text>

                <div className="d-flex gap-2 mt-3">
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => handleShowModal(job)}
                  >
                    Edit
                  </Button>

                  {job.status !== 'INACTIVE' && (
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => handleDelete(job.jobId)}
                    >
                       Delete
                    </Button>
                  )}
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      <Modal show={showModal} onHide={handleCloseModal}>
        <Modal.Header closeButton>
          <Modal.Title>
            {editingJob ? 'Edit Job' : 'Create Job'}
          </Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Title</Form.Label>
              <Form.Control
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control
                as="textarea"
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={3}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Salary</Form.Label>
              <Form.Control
                type="text"
                name="salary"
                value={formData.salary}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Location</Form.Label>
              <Form.Control
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Experience Required</Form.Label>
              <Form.Control
                type="text"
                name="experienceRequired"
                value={formData.experienceRequired}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Status</Form.Label>
              <Form.Select
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="ACTIVE">Active</option>
                <option value="INACTIVE">Inactive</option>
                <option value="CLOSED">Closed</option>
              </Form.Select>
            </Form.Group>

            <Button
              variant="primary"
              type="submit"
              className="w-100"
              disabled={submitting}
            >
              {submitting
                ? 'Saving...'
                : editingJob
                  ? 'Update Job'
                  : 'Create Job'}
            </Button>
          </Form>
        </Modal.Body>
      </Modal>
    </Container>
  );
};

export default HRJobs;