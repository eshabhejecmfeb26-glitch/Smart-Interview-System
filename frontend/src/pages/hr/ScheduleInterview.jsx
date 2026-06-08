import React, { useEffect, useState } from 'react';
import { Container, Form, Button, Card, Alert, Table } from 'react-bootstrap';
import { applicationService } from '../../services/applicationService';
import { interviewService } from '../../services/interviewService';
import { userService } from '../../services/userService';
import Loading from '../../components/Loading';

const ScheduleInterview = () => {
  const [applications, setApplications] = useState([]);
  const [interviewers, setInterviewers] = useState([]);
  const [interviews, setInterviews] = useState([]);

  const [formData, setFormData] = useState({
    applicationId: '',
    interviewerId: '',
    interviewDate: '',
    interviewTime: '',
    meetingLink: '',
  });

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [appsRes, usersRes, interviewsRes] = await Promise.all([
        applicationService.getAllApplications(),
        userService.getAllUsers(),
        interviewService.getAllInterviews(),
      ]);

      if (appsRes.success) {
        // Showing all applications, not only SHORTLISTED
        setApplications(appsRes.data);
      }

      if (usersRes.success) {
        setInterviewers(
          usersRes.data.filter((u) => u.role === 'INTERVIEWER')
        );
      }

      if (interviewsRes.success) {
        setInterviews(interviewsRes.data);
      }
    } catch (error) {
      setError('Failed to load data');
    } finally {
      setLoading(false);
    }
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
      const response = await interviewService.createInterview(formData);

      if (response.success) {
        setSuccess('Interview scheduled successfully!');

        setFormData({
          applicationId: '',
          interviewerId: '',
          interviewDate: '',
          interviewTime: '',
          meetingLink: '',
        });

        loadData();
      } else {
        setError(response.message || 'Failed to schedule interview');
      }
    } catch (error) {
      setError(error.response?.data?.message || 'An error occurred while scheduling interview');
    } finally {
      setSubmitting(false);
    }
  };

  const getStatusBadge = (status) => {
    return (
      <span className={`status-badge status-${status?.toLowerCase()}`}>
        {status}
      </span>
    );
  };

  if (loading) return <Loading />;

  return (
    <Container className="py-4">
      <h2 className="mb-4">Schedule Interview</h2>

      {error && <Alert variant="danger">{error}</Alert>}
      {success && <Alert variant="success">{success}</Alert>}

      <Card className="mb-4">
        <Card.Body>
          <h4>Schedule New Interview</h4>

          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Application</Form.Label>

              <Form.Select
                name="applicationId"
                value={formData.applicationId}
                onChange={handleChange}
                required
              >
                <option value="">Select Application</option>

                {applications.map((app) => (
                  <option key={app.applicationId} value={app.applicationId}>
                    {app.candidateName || 'Candidate'} - {app.jobTitle || 'Job'} 
                  </option>
                ))}
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Interviewer</Form.Label>

              <Form.Select
                name="interviewerId"
                value={formData.interviewerId}
                onChange={handleChange}
                required
              >
                <option value="">Select Interviewer</option>

                {interviewers.map((interviewer) => (
                  <option key={interviewer.userId} value={interviewer.userId}>
                    {interviewer.fullName}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Date</Form.Label>

              <Form.Control
                type="date"
                name="interviewDate"
                value={formData.interviewDate}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Time</Form.Label>

              <Form.Control
                type="time"
                name="interviewTime"
                value={formData.interviewTime}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Meeting Link</Form.Label>

              <Form.Control
                type="text"
                name="meetingLink"
                value={formData.meetingLink}
                onChange={handleChange}
                placeholder="https://meet.google.com/..."
              />
            </Form.Group>

            <Button variant="primary" type="submit" disabled={submitting}>
              {submitting ? 'Scheduling...' : 'Schedule Interview'}
            </Button>
          </Form>
        </Card.Body>
      </Card>

      <Card>
        <Card.Body>
          <h4>Scheduled Interviews</h4>

          {interviews.length === 0 ? (
            <Alert variant="info">No interviews scheduled yet.</Alert>
          ) : (
            <Table striped bordered hover responsive>
              <thead>
                <tr>
                  <th>Candidate</th>
                  <th>Job</th>
                  <th>Interviewer</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {interviews.map((interview) => (
                  <tr key={interview.interviewId}>
                    <td>{interview.candidateName}</td>
                    <td>{interview.jobTitle}</td>
                    <td>{interview.interviewerName}</td>
                    <td>{new Date(interview.interviewDate).toLocaleDateString()}</td>
                    <td>{interview.interviewTime}</td>
                    <td>{getStatusBadge(interview.status)}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
        </Card.Body>
      </Card>
    </Container>
  );
};

export default ScheduleInterview;