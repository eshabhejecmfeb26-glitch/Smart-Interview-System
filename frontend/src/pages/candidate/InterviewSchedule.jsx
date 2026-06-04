import React, { useEffect, useState } from 'react';
import { Container, Table, Badge, Alert, Card } from 'react-bootstrap';
import { interviewService } from '../../services/interviewService';
import { applicationService } from '../../services/applicationService';
import { useAuth } from '../../context/AuthContext';
import Loading from '../../components/Loading';

const CandidateInterviewSchedule = () => {
  const { user } = useAuth();
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadInterviews();
  }, []);

  const loadInterviews = async () => {
    try {
      const appResponse = await applicationService.getApplicationsByCandidateId(user.userId);
      if (appResponse.success) {
        const applications = appResponse.data;
        const interviewPromises = applications.map((app) =>
          interviewService.getInterviewsByApplicationId(app.applicationId)
        );
        const interviewResponses = await Promise.all(interviewPromises);
        const allInterviews = interviewResponses.flatMap((res) => (res.success ? res.data : []));
        setInterviews(allInterviews);
      }
    } catch (error) {
      console.error('Error loading interviews:', error);
    } finally {
      setLoading(false);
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
      <h2 className="mb-4">Interview Schedule</h2>

      {interviews.length === 0 ? (
        <Alert variant="info">No interviews scheduled at the moment.</Alert>
      ) : (
        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>Job Title</th>
              <th>Interviewer</th>
              <th>Date</th>
              <th>Time</th>
              <th>Meeting Link</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {interviews.map((interview) => (
              <tr key={interview.interviewId}>
                <td>{interview.jobTitle}</td>
                <td>{interview.interviewerName}</td>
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
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </Container>
  );
};

export default CandidateInterviewSchedule;
