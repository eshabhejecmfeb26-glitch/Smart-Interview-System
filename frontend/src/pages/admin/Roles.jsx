import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { userService } from '../../services/userService';
import Loading from '../../components/Loading';

const AdminRoles = () => {
  const [roleStats, setRoleStats] = useState({
    ADMIN: 0,
    HR: 0,
    INTERVIEWER: 0,
    CANDIDATE: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadRoleStats();
  }, []);

  const loadRoleStats = async () => {
    try {
      const response = await userService.getAllUsers();
      if (response.success) {
        const users = response.data;
        setRoleStats({
          ADMIN: users.filter((u) => u.role === 'ADMIN').length,
          HR: users.filter((u) => u.role === 'HR').length,
          INTERVIEWER: users.filter((u) => u.role === 'INTERVIEWER').length,
          CANDIDATE: users.filter((u) => u.role === 'CANDIDATE').length,
        });
      }
    } catch (error) {
      console.error('Error loading role stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const getRoleColor = (role) => {
    const colorMap = {
      ADMIN: '#dc3545',
      HR: '#28a745',
      INTERVIEWER: '#17a2b8',
      CANDIDATE: '#ffc107',
    };
    return colorMap[role] || '#007bff';
  };

  const getRoleDescription = (role) => {
    const descriptions = {
      ADMIN: 'Full system access, manage users and settings',
      HR: 'Create jobs, manage applications, schedule interviews',
      INTERVIEWER: 'View assigned interviews and candidate details',
      CANDIDATE: 'Apply for jobs, view application status',
    };
    return descriptions[role] || '';
  };

  if (loading) return <Loading />;

  return (
    <Container className="py-4">
      <h2 className="mb-4">Manage Roles</h2>
      <Row>
        {Object.entries(roleStats).map(([role, count]) => (
          <Col key={role} md={6} className="mb-4">
            <Card className="h-100">
              <Card.Body>
                <div className="d-flex align-items-center mb-3">
                  <div
                    className="rounded-circle me-3"
                    style={{
                      width: '60px',
                      height: '60px',
                      backgroundColor: getRoleColor(role),
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                      fontSize: '1.5rem',
                      fontWeight: 'bold',
                    }}
                  >
                    {count}
                  </div>
                  <div>
                    <Card.Title>{role}</Card.Title>
                    <Card.Text className="text-muted">{count} users</Card.Text>
                  </div>
                </div>
                <Card.Text>{getRoleDescription(role)}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default AdminRoles;
