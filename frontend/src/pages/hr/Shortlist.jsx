import React, { useEffect, useState } from 'react';
import { Container, Table, Badge, Button, Alert } from 'react-bootstrap';
import { applicationService } from '../../services/applicationService';
import Loading from '../../components/Loading';

const HRShortlist = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    loadShortlisted();
  }, []);

  const loadShortlisted = async () => {
    try {
      const response = await applicationService.getAllApplications();
      if (response.success) {
        setApplications(response.data.filter((a) => a.status === 'SHORTLISTED'));
      }
    } catch (error) {
      setError('Failed to load shortlisted candidates');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (applicationId, newStatus) => {
    try {
      const response = await applicationService.updateApplicationStatus(applicationId, newStatus);
      if (response.success) {
        setSuccess('Application status updated successfully!');
        loadShortlisted();
      } else {
        setError(response.message || 'Failed to update status');
      }
    } catch (error) {
      setError('An error occurred while updating status');
    }
  };

  if (loading) return <Loading />;

  return (
    <Container className="py-4">
      <h2 className="mb-4">Shortlisted Candidates</h2>
      {error && <Alert variant="danger">{error}</Alert>}
      {success && <Alert variant="success">{success}</Alert>}

      {applications.length === 0 ? (
        <Alert variant="info">No shortlisted candidates found.</Alert>
      ) : (
        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>Candidate Name</th>
              <th>Job Title</th>
              <th>Application Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {applications.map((application) => (
              <tr key={application.applicationId}>
                <td>{application.candidateName}</td>
                <td>{application.jobTitle}</td>
                <td>{new Date(application.applicationDate).toLocaleDateString()}</td>
                <td>
                  <Badge bg="success">{application.status}</Badge>
                </td>
                <td>
                  <div className="d-flex gap-2">
                    <Button
                      size="sm"
                      variant="primary"
                      onClick={() => handleStatusChange(application.applicationId, 'SELECTED')}
                    >
                      Select
                    </Button>
                    <Button
                      size="sm"
                      variant="danger"
                      onClick={() => handleStatusChange(application.applicationId, 'REJECTED')}
                    >
                      Reject
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </Container>
  );
};

export default HRShortlist;
