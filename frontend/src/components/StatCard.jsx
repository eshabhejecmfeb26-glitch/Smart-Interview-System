import React from 'react';
import { Card } from 'react-bootstrap';
import { FaUsers, FaBriefcase, FaFileAlt, FaCalendarCheck } from 'react-icons/fa';

const StatCard = ({ title, value, icon, color = '#007bff' }) => {
  const getIcon = () => {
    switch (icon) {
      case 'users':
        return <FaUsers size={40} color={color} />;
      case 'jobs':
        return <FaBriefcase size={40} color={color} />;
      case 'applications':
        return <FaFileAlt size={40} color={color} />;
      case 'interviews':
        return <FaCalendarCheck size={40} color={color} />;
      default:
        return null;
    }
  };

  return (
    <Card className="dashboard-card">
      <Card.Body>
        <div className="d-flex justify-content-between align-items-center">
          <div>
            <Card.Text className="text-muted mb-1">{title}</Card.Text>
            <Card.Text className="stat-number">{value}</Card.Text>
          </div>
          <div>{getIcon()}</div>
        </div>
      </Card.Body>
    </Card>
  );
};

export default StatCard;
