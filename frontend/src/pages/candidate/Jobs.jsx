import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card, Button, Alert } from 'react-bootstrap';
import { jobService } from '../../services/jobService';
import { applicationService } from '../../services/applicationService';
import { useAuth } from '../../context/AuthContext';
import Loading from '../../components/Loading';

const CandidateJobs = () => {
  const { user } = useAuth();

  console.log("USER DATA =", user);

  const [jobs, setJobs] = useState([]);
  const [appliedJobs, setAppliedJobs] = useState([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(null);

  useEffect(() => {
    if (user) {
      loadJobs();
      loadApplications();
    }
  }, [user]);

  const loadJobs = async () => {
    try {
      const response = await jobService.getActiveJobs();
      if (response.success) {
        setJobs(response.data);
      }
    } catch (error) {
      console.error(error);
      setError('Failed to load jobs');
    } finally {
      setLoading(false);
    }
  };

  const loadApplications = async () => {
    try {
      console.log("Loading applications for:", user?.userId);

      const response = await applicationService.getApplicationsByCandidateId(
        user.userId
      );

      if (response.success) {
        setAppliedJobs(response.data.map((a) => a.jobId));
      }
    } catch (error) {
      console.error('Error loading applications:', error);
    }
  };

  const handleApply = async (jobId) => {
  console.log("USER =", user);
  console.log("USER ID =", user?.userId);
  console.log("JOB ID =", jobId);

  setError('');
  setSuccess('');
  setApplying(jobId);

  try {
    const response = await applicationService.createApplication(
      user.userId,
      jobId
    );

    console.log("Apply Response =", response);

    if (response.success) {
      setSuccess('Application submitted successfully!');
      setAppliedJobs([...appliedJobs, jobId]);
    } else {
      setError(response.message || 'Failed to submit application');
    }
  } catch (error) {
    console.error("Apply Error =", error);

    console.log(
      "Server Response JSON =",
      JSON.stringify(error.response?.data, null, 2)
    );

    console.log("Status Code =", error.response?.status);

    setError(
      error.response?.data?.message ||
      JSON.stringify(error.response?.data) ||
      'An error occurred while submitting application'
    );
  } finally {
    setApplying(null);
  }
};

  if (loading) return <Loading />;

  return (
    <Container className="py-4">
      <h2 className="mb-4">Available Jobs</h2>

      {error && <Alert variant="danger">{error}</Alert>}
      {success && <Alert variant="success">{success}</Alert>}

      {jobs.length === 0 ? (
        <Alert variant="info">
          No active jobs available at the moment.
        </Alert>
      ) : (
        <Row>
          {jobs.map((job) => (
            <Col key={job.jobId} md={6} className="mb-4">
              <Card className="job-card h-100">
                <Card.Body>
                  <Card.Title>{job.title}</Card.Title>

                  <Card.Text>
                    <strong>Location:</strong> {job.location}
                  </Card.Text>

                  <Card.Text>
                    <strong>Salary:</strong> {job.salary}
                  </Card.Text>

                  <Card.Text>
                    <strong>Experience Required:</strong>{' '}
                    {job.experienceRequired}
                  </Card.Text>

                  <Card.Text className="text-muted">
                    {job.description}
                  </Card.Text>

                  {appliedJobs.includes(job.jobId) ? (
                    <Button variant="success" disabled>
                      Applied
                    </Button>
                  ) : (
                    <Button
                      variant="primary"
                      onClick={() => handleApply(job.jobId)}
                      disabled={applying === job.jobId}
                    >
                      {applying === job.jobId
                        ? 'Applying...'
                        : 'Apply Now'}
                    </Button>
                  )}
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
};

export default CandidateJobs;