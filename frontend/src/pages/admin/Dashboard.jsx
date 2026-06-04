import React, { useEffect, useState } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { useAuth } from '../../context/AuthContext';
import StatCard from '../../components/StatCard';
import { userService } from '../../services/userService';
import { jobService } from '../../services/jobService';
import { applicationService } from '../../services/applicationService';
import { interviewService } from '../../services/interviewService';
import Loading from '../../components/Loading';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalCandidates: 0,
    totalJobs: 0,
    totalApplications: 0,
    totalInterviews: 0,
    selectedCandidates: 0,
    rejectedCandidates: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const [usersRes, jobsRes, appsRes, interviewsRes] = await Promise.all([
        userService.getAllUsers(),
        jobService.getAllJobs(),
        applicationService.getAllApplications(),
        interviewService.getAllInterviews(),
      ]);

      if (usersRes.success) {
        const users = usersRes.data;
        setStats((prev) => ({
          ...prev,
          totalUsers: users.length,
          totalCandidates: users.filter((u) => u.role === 'CANDIDATE').length,
        }));
      }
      if (jobsRes.success) {
        setStats((prev) => ({ ...prev, totalJobs: jobsRes.data.length }));
      }
      if (appsRes.success) {
        const applications = appsRes.data;
        setStats((prev) => ({
          ...prev,
          totalApplications: applications.length,
          selectedCandidates: applications.filter((a) => a.status === 'SELECTED').length,
          rejectedCandidates: applications.filter((a) => a.status === 'REJECTED').length,
        }));
      }
      if (interviewsRes.success) {
        setStats((prev) => ({ ...prev, totalInterviews: interviewsRes.data.length }));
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
      <h2 className="mb-4">Admin Dashboard</h2>
      <p className="mb-4">Welcome, {user?.fullName}!</p>
      <Row>
        <Col md={3}>
          <StatCard title="Total Users" value={stats.totalUsers} icon="users" />
        </Col>
        <Col md={3}>
          <StatCard title="Total Candidates" value={stats.totalCandidates} icon="users" color="#28a745" />
        </Col>
        <Col md={3}>
          <StatCard title="Total Jobs" value={stats.totalJobs} icon="jobs" />
        </Col>
        <Col md={3}>
          <StatCard title="Total Applications" value={stats.totalApplications} icon="applications" />
        </Col>
      </Row>
      <Row className="mt-4">
        <Col md={4}>
          <StatCard title="Total Interviews" value={stats.totalInterviews} icon="interviews" />
        </Col>
        <Col md={4}>
          <StatCard title="Selected Candidates" value={stats.selectedCandidates} icon="applications" color="#007bff" />
        </Col>
        <Col md={4}>
          <StatCard title="Rejected Candidates" value={stats.rejectedCandidates} icon="applications" color="#dc3545" />
        </Col>
      </Row>
    </Container>
  );
};

export default AdminDashboard;
