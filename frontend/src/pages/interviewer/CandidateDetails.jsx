import React, { useEffect, useState } from 'react';
import { Container, Card, Alert } from 'react-bootstrap';
import { useParams } from 'react-router-dom';
import { profileService } from '../../services/profileService';
import { applicationService } from '../../services/applicationService';
import Loading from '../../components/Loading';

const InterviewerCandidateDetails = () => {
  const { id } = useParams();
  const [candidate, setCandidate] = useState(null);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadCandidateDetails();
  }, [id]);

  const loadCandidateDetails = async () => {
    try {
      const [profileRes, appsRes] = await Promise.all([
        profileService.getProfileByUserId(id),
        applicationService.getApplicationsByCandidateId(id),
      ]);

      if (profileRes.success) {
        setCandidate(profileRes.data);
      }
      if (appsRes.success) {
        setApplications(appsRes.data);
      }
    } catch (error) {
      setError('Failed to load candidate details');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loading />;

  return (
    <Container className="py-4">
      <h2 className="mb-4">Candidate Details</h2>
      {error && <Alert variant="danger">{error}</Alert>}

      {candidate && (
        <>
          <Card className="mb-4">
            <Card.Body>
              <h4>Personal Information</h4>
              <p>
                <strong>Name:</strong> {candidate.fullName}
              </p>
              <p>
                <strong>Email:</strong> {candidate.email}
              </p>
            </Card.Body>
          </Card>

          <Card className="mb-4">
            <Card.Body>
              <h4>Professional Details</h4>
              <p>
                <strong>Qualification:</strong> {candidate.qualification || 'N/A'}
              </p>
              <p>
                <strong>Experience:</strong> {candidate.experience || 'N/A'}
              </p>
              <p>
                <strong>Skills:</strong> {candidate.skills || 'N/A'}
              </p>
              <p>
                <strong>Address:</strong> {candidate.address || 'N/A'}
              </p>
              <p>
                <strong>Resume:</strong> {candidate.resumePath || 'Not uploaded'}
              </p>
            </Card.Body>
          </Card>

          <Card>
            <Card.Body>
              <h4>Application History</h4>
              {applications.length === 0 ? (
                <Alert variant="info">No applications found.</Alert>
              ) : (
                <table className="table">
                  <thead>
                    <tr>
                      <th>Job Title</th>
                      <th>Application Date</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {applications.map((app) => (
                      <tr key={app.applicationId}>
                        <td>{app.jobTitle}</td>
                        <td>{new Date(app.applicationDate).toLocaleDateString()}</td>
                        <td>
                          <span className={`status-badge status-${app.status.toLowerCase()}`}>{app.status}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </Card.Body>
          </Card>
        </>
      )}
    </Container>
  );
};

export default InterviewerCandidateDetails;
