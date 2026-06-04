import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card, Table } from 'react-bootstrap';
import { userService } from '../../services/userService';
import { jobService } from '../../services/jobService';
import { applicationService } from '../../services/applicationService';
import { interviewService } from '../../services/interviewService';
import Loading from '../../components/Loading';

const AdminReports = () => {
  const [reports, setReports] = useState({
    usersByRole: {},
    jobsByStatus: {},
    applicationsByStatus: {},
    interviewsByStatus: {},
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadReports();
  }, []);

  const loadReports = async () => {
    try {
      const [usersRes, jobsRes, appsRes, interviewsRes] = await Promise.all([
        userService.getAllUsers(),
        jobService.getAllJobs(),
        applicationService.getAllApplications(),
        interviewService.getAllInterviews(),
      ]);

      if (usersRes.success) {
        const users = usersRes.data;
        setReports((prev) => ({
          ...prev,
          usersByRole: {
            ADMIN: users.filter((u) => u.role === 'ADMIN').length,
            HR: users.filter((u) => u.role === 'HR').length,
            INTERVIEWER: users.filter((u) => u.role === 'INTERVIEWER').length,
            CANDIDATE: users.filter((u) => u.role === 'CANDIDATE').length,
          },
        }));
      }

      if (jobsRes.success) {
        const jobs = jobsRes.data;
        setReports((prev) => ({
          ...prev,
          jobsByStatus: {
            ACTIVE: jobs.filter((j) => j.status === 'ACTIVE').length,
            INACTIVE: jobs.filter((j) => j.status === 'INACTIVE').length,
            CLOSED: jobs.filter((j) => j.status === 'CLOSED').length,
          },
        }));
      }

      if (appsRes.success) {
        const applications = appsRes.data;
        setReports((prev) => ({
          ...prev,
          applicationsByStatus: {
            APPLIED: applications.filter((a) => a.status === 'APPLIED').length,
            SHORTLISTED: applications.filter((a) => a.status === 'SHORTLISTED').length,
            REJECTED: applications.filter((a) => a.status === 'REJECTED').length,
            SELECTED: applications.filter((a) => a.status === 'SELECTED').length,
          },
        }));
      }

      if (interviewsRes.success) {
        const interviews = interviewsRes.data;
        setReports((prev) => ({
          ...prev,
          interviewsByStatus: {
            SCHEDULED: interviews.filter((i) => i.status === 'SCHEDULED').length,
            COMPLETED: interviews.filter((i) => i.status === 'COMPLETED').length,
            CANCELLED: interviews.filter((i) => i.status === 'CANCELLED').length,
          },
        }));
      }
    } catch (error) {
      console.error('Error loading reports:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loading />;

  return (
    <Container className="py-4">
      <h2 className="mb-4">Reports & Analytics</h2>

      <Row className="mb-4">
        <Col md={6}>
          <Card>
            <Card.Body>
              <Card.Title>Users by Role</Card.Title>
              <Table striped bordered hover size="sm">
                <thead>
                  <tr>
                    <th>Role</th>
                    <th>Count</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(reports.usersByRole).map(([role, count]) => (
                    <tr key={role}>
                      <td>{role}</td>
                      <td>{count}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6}>
          <Card>
            <Card.Body>
              <Card.Title>Jobs by Status</Card.Title>
              <Table striped bordered hover size="sm">
                <thead>
                  <tr>
                    <th>Status</th>
                    <th>Count</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(reports.jobsByStatus).map(([status, count]) => (
                    <tr key={status}>
                      <td>{status}</td>
                      <td>{count}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row>
        <Col md={6}>
          <Card>
            <Card.Body>
              <Card.Title>Applications by Status</Card.Title>
              <Table striped bordered hover size="sm">
                <thead>
                  <tr>
                    <th>Status</th>
                    <th>Count</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(reports.applicationsByStatus).map(([status, count]) => (
                    <tr key={status}>
                      <td>{status}</td>
                      <td>{count}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6}>
          <Card>
            <Card.Body>
              <Card.Title>Interviews by Status</Card.Title>
              <Table striped bordered hover size="sm">
                <thead>
                  <tr>
                    <th>Status</th>
                    <th>Count</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(reports.interviewsByStatus).map(([status, count]) => (
                    <tr key={status}>
                      <td>{status}</td>
                      <td>{count}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default AdminReports;
