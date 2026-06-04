import React from 'react';
import { Navbar as BootstrapNavbar, Nav, Container, NavDropdown } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getDashboardPath = () => {
    switch (user?.role) {
      case 'ADMIN':
        return '/admin/dashboard';
      case 'HR':
        return '/hr/dashboard';
      case 'INTERVIEWER':
        return '/interviewer/dashboard';
      case 'CANDIDATE':
        return '/candidate/dashboard';
      default:
        return '/dashboard';
    }
  };

  const getNavItems = () => {
    switch (user?.role) {
      case 'ADMIN':
        return [
          { path: '/admin/dashboard', label: 'Dashboard' },
          { path: '/admin/users', label: 'Users' },
          { path: '/admin/roles', label: 'Roles' },
          { path: '/admin/reports', label: 'Reports' },
          { path: '/admin/settings', label: 'Settings' },
        ];
      case 'HR':
        return [
          { path: '/hr/dashboard', label: 'Dashboard' },
          { path: '/hr/jobs', label: 'Jobs' },
          { path: '/hr/applications', label: 'Applications' },
          { path: '/hr/shortlist', label: 'Shortlist' },
          { path: '/hr/schedule', label: 'Schedule Interview' },
        ];
      case 'INTERVIEWER':
        return [
          { path: '/interviewer/dashboard', label: 'Dashboard' },
          { path: '/interviewer/interviews', label: 'Assigned Interviews' },
        ];
      case 'CANDIDATE':
        return [
          { path: '/candidate/dashboard', label: 'Dashboard' },
          { path: '/candidate/profile', label: 'My Profile' },
          { path: '/candidate/jobs', label: 'View Jobs' },
          { path: '/candidate/applications', label: 'My Applications' },
          { path: '/candidate/interviews', label: 'Interview Schedule' },
        ];
      default:
        return [];
    }
  };

  return (
    <BootstrapNavbar bg="dark" variant="dark" expand="lg" className="mb-4">
      <Container>
        <BootstrapNavbar.Brand as={Link} to="/">
          Smart Interview
        </BootstrapNavbar.Brand>
        <BootstrapNavbar.Toggle aria-controls="basic-navbar-nav" />
        <BootstrapNavbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            {getNavItems().map((item) => (
              <Nav.Link as={Link} to={item.path} key={item.path}>
                {item.label}
              </Nav.Link>
            ))}
          </Nav>
          <Nav>
            <NavDropdown title={`Welcome, ${user?.fullName}`} id="user-dropdown">
              <NavDropdown.Item onClick={handleLogout}>Logout</NavDropdown.Item>
            </NavDropdown>
          </Nav>
        </BootstrapNavbar.Collapse>
      </Container>
    </BootstrapNavbar>
  );
};

export default Navbar;
