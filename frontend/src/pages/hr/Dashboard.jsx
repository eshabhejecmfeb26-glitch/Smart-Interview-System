import React, { useEffect, useState } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { useAuth } from '../../context/AuthContext';
import StatCard from '../../components/StatCard';
import { jobService } from '../../services/jobService';
import { applicationService } from '../../services/applicationService';
import { interviewService } from '../../services/interviewService';
import Loading from '../../components/Loading';

const HRDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalJobs: 0,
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
      const [jobsRes, appsRes, interviewsRes] = await Promise.all([
        jobService.getAllJobs(),
        applicationService.getAllApplications(),
        interviewService.getAllInterviews(),
      ]);

      if (jobsRes.success) {
        setStats((prev) => ({ ...prev, totalJobs: jobsRes.data.length }));
      }
      if (appsRes.success) {
        const applications = appsRes.data;
        setStats((prev) => ({
          ...prev,
          totalApplications: applications.length,
          shortlisted: applications.filter((a) => a.status === 'SHORTLISTED').length,
          selected: applications.filter((a) => a.status === 'SELECTED').length,
        }));
      }
      if (interviewsRes.success) {
        setStats((prev) => ({ ...prev, interviews: interviewsRes.data.length }));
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
      <h2 className="mb-4">HR Dashboard</h2>
      <p className="mb-4">Welcome, {user?.fullName}!</p>
      <Row>
        <Col md={3}>
          <StatCard title="Total Jobs" value={stats.totalJobs} icon="jobs" />
        </Col>
        <Col md={3}>
          <StatCard title="Total Applications" value={stats.totalApplications} icon="applications" />
        </Col>
        <Col md={3}>
          <StatCard title="Shortlisted" value={stats.shortlisted} icon="applications" color="#28a745" />
        </Col>
        <Col md={3}>
          <StatCard title="Selected" value={stats.selected} icon="applications" color="#007bff" />
        </Col>
      </Row>
    </Container>
  );
};

export default HRDashboard;
