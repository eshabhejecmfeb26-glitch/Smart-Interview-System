import React, { useEffect, useState } from 'react';
import { Container, Table, Badge, Button, Alert, Form } from 'react-bootstrap';
import { interviewService } from '../../services/interviewService';
import { useAuth } from '../../context/AuthContext';
import Loading from '../../components/Loading';

const AssignedInterviews = () => {
  const { user } = useAuth();
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    loadInterviews();
  }, []);

  const loadInterviews = async () => {
    try {
      const response = await interviewService.getInterviewsByInterviewerId(user.userId);
      if (response.success) {
        setInterviews(response.data);
      }
    } catch (error) {
      setError('Failed to load interviews');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (interviewId, newStatus) => {
    try {
      const response = await interviewService.updateInterview(interviewId, { status: newStatus });
      if (response.success) {
        setSuccess('Interview status updated successfully!');
        loadInterviews();
      } else {
        setError(response.message || 'Failed to update status');
      }
    } catch (error) {
      setError('An error occurred while updating status');
    }
  };

  const getStatusBadge = (status) => {
    const variantMap = {
      SCHEDULED: 'warning',
      COMPLETED: 'success',
      CANCELLED: 'danger',
    };
    return <Badge bg={variantMap[status] || 'secondary'}>{status}</Badge>;
  };

  if (loading) return <Loading />;

  return (
    <Container className="py-4">
      <h2 className="mb-4">Assigned Interviews</h2>
      {error && <Alert variant="danger">{error}</Alert>}
      {success && <Alert variant="success">{success}</Alert>}

      {interviews.length === 0 ? (
        <Alert variant="info">No interviews assigned to you.</Alert>
      ) : (
        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>Candidate Name</th>
              <th>Job Title</th>
              <th>Date</th>
              <th>Time</th>
              <th>Meeting Link</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {interviews.map((interview) => (
              <tr key={interview.interviewId}>
                <td>{interview.candidateName}</td>
                <td>{interview.jobTitle}</td>
                <td>{new Date(interview.interviewDate).toLocaleDateString()}</td>
                <td>{interview.interviewTime}</td>
                <td>
                  {interview.meetingLink ? (
                    <a href={interview.meetingLink} target="_blank" rel="noopener noreferrer">
                      Join Meeting
                    </a>
                  ) : (
                    'N/A'
                  )}
                </td>
                <td>{getStatusBadge(interview.status)}</td>
                <td>
                  {interview.status === 'SCHEDULED' && (
                    <div className="d-flex gap-2">
                      <Button
                        size="sm"
                        variant="success"
                        onClick={() => handleStatusChange(interview.interviewId, 'COMPLETED')}
                      >
                        Complete
                      </Button>
                      <Button
                        size="sm"
                        variant="danger"
                        onClick={() => handleStatusChange(interview.interviewId, 'CANCELLED')}
                      >
                        Cancel
                      </Button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </Container>
  );
};

export default AssignedInterviews;
