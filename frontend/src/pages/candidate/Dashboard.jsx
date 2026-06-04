import React, { useEffect, useState } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { useAuth } from '../../context/AuthContext';
import StatCard from '../../components/StatCard';
import { applicationService } from '../../services/applicationService';
import Loading from '../../components/Loading';

const CandidateDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalApplications: 0,
    shortlisted: 0,
    selected: 0,
    interviews: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const response = await applicationService.getApplicationsByCandidateId(user.userId);
      if (response.success) {
        const applications = response.data;
        setStats({
          totalApplications: applications.length,
          shortlisted: applications.filter((a) => a.status === 'SHORTLISTED').length,
          selected: applications.filter((a) => a.status === 'SELECTED').length,
          interviews: applications.filter((a) => a.status === 'SHORTLISTED').length,
        });
      }
    } catch (error) {
      console.error('Error loading stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loading />;

  return (
    <Container className="py-4">
      <h2 className="mb-4">Candidate Dashboard</h2>
      <p className="mb-4">Welcome, {user?.fullName}!</p>
      <Row>
        <Col md={3}>
          <StatCard title="Total Applications" value={stats.totalApplications} icon="applications" />
        </Col>
        <Col md={3}>
          <StatCard title="Shortlisted" value={stats.shortlisted} icon="applications" color="#28a745" />
        </Col>
        <Col md={3}>
          <StatCard title="Selected" value={stats.selected} icon="applications" color="#007bff" />
        </Col>
        <Col md={3}>
          <StatCard title="Interviews" value={stats.interviews} icon="interviews" color="#ffc107" />
        </Col>
      </Row>
    </Container>
  );
};

export default CandidateDashboard;
