import React, { useEffect, useState } from 'react';
import { Container, Table, Badge, Button, Alert } from 'react-bootstrap';
import { applicationService } from '../../services/applicationService';
import Loading from '../../components/Loading';

const HRApplications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    loadApplications();
  }, []);

  const loadApplications = async () => {
    try {
      const response = await applicationService.getAllApplications();
      if (response.success) {
        setApplications(response.data);
      }
    } catch (error) {
      setError('Failed to load applications');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (applicationId, newStatus) => {
    try {
      const response = await applicationService.updateApplicationStatus(applicationId, newStatus);
      if (response.success) {
        setSuccess('Application status updated successfully!');
        loadApplications();
      } else {
        setError(response.message || 'Failed to update status');
      }
    } catch (error) {
      setError('An error occurred while updating status');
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
      <h2 className="mb-4">All Applications</h2>
      {error && <Alert variant="danger">{error}</Alert>}
      {success && <Alert variant="success">{success}</Alert>}

      {applications.length === 0 ? (
        <Alert variant="info">No applications found.</Alert>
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
                <td>{getStatusBadge(application.status)}</td>
                <td>
                  <div className="d-flex gap-2">
                    {application.status === 'APPLIED' && (
                      <>
                        <Button
                          size="sm"
                          variant="success"
                          onClick={() => handleStatusChange(application.applicationId, 'SHORTLISTED')}
                        >
                          Shortlist
                        </Button>
                        <Button
                          size="sm"
                          variant="danger"
                          onClick={() => handleStatusChange(application.applicationId, 'REJECTED')}
                        >
                          Reject
                        </Button>
                      </>
                    )}
                    {application.status === 'SHORTLISTED' && (
                      <>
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
                      </>
                    )}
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

export default HRApplications;
