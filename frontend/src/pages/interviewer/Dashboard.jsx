import React, { useEffect, useState } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { useAuth } from '../../context/AuthContext';
import StatCard from '../../components/StatCard';
import { interviewService } from '../../services/interviewService';
import Loading from '../../components/Loading';

const InterviewerDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalInterviews: 0,
    scheduled: 0,
    completed: 0,
    cancelled: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const response = await interviewService.getInterviewsByInterviewerId(user.userId);
      if (response.success) {
        const interviews = response.data;
        setStats({
          totalInterviews: interviews.length,
          scheduled: interviews.filter((i) => i.status === 'SCHEDULED').length,
          completed: interviews.filter((i) => i.status === 'COMPLETED').length,
          cancelled: interviews.filter((i) => i.status === 'CANCELLED').length,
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
      <h2 className="mb-4">Interviewer Dashboard</h2>
      <p className="mb-4">Welcome, {user?.fullName}!</p>
      <Row>
        <Col md={3}>
          <StatCard title="Total Interviews" value={stats.totalInterviews} icon="interviews" />
        </Col>
        <Col md={3}>
          <StatCard title="Scheduled" value={stats.scheduled} icon="interviews" color="#ffc107" />
        </Col>
        <Col md={3}>
          <StatCard title="Completed" value={stats.completed} icon="interviews" color="#28a745" />
        </Col>
        <Col md={3}>
          <StatCard title="Cancelled" value={stats.cancelled} icon="interviews" color="#dc3545" />
        </Col>
      </Row>
    </Container>
  );
};

export default InterviewerDashboard;
