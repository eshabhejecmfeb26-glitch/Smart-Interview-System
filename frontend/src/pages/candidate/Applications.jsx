import React, { useEffect, useState } from 'react';
import { Container, Table, Badge, Alert } from 'react-bootstrap';
import { applicationService } from '../../services/applicationService';
import { useAuth } from '../../context/AuthContext';
import Loading from '../../components/Loading';

const CandidateApplications = () => {
  const { user } = useAuth();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadApplications();
  }, []);

  const loadApplications = async () => {
    try {
      const response = await applicationService.getApplicationsByCandidateId(user.userId);
      if (response.success) {
        setApplications(response.data);
      }
    } catch (error) {
      console.error('Error loading applications:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    const variantMap = {
      APPLIED: 'info',
      SHORTLISTED: 'success',
      REJECTED: 'danger',
      SELECTED: 'primary',
    };
    return <Badge bg={variantMap[status] || 'secondary'}>{status}</Badge>;
  };

  if (loading) return <Loading />;

  return (
    <Container className="py-4">
      <h2 className="mb-4">My Applications</h2>

      {applications.length === 0 ? (
        <Alert variant="info">You haven't applied to any jobs yet.</Alert>
      ) : (
        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>Job Title</th>
              <th>Application Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {applications.map((application) => (
              <tr key={application.applicationId}>
                <td>{application.jobTitle}</td>
                <td>{new Date(application.applicationDate).toLocaleDateString()}</td>
                <td>{getStatusBadge(application.status)}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </Container>
  );
};

export default CandidateApplications;
