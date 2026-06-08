import React, { useEffect, useState } from 'react';
import { Container, Table, Button, Badge, Alert, Modal, Form } from 'react-bootstrap';
import { userService } from '../../services/userService';
import Loading from '../../components/Loading';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    phone: '',
    role: 'HR',
  });

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      const response = await userService.getAllUsers();
      if (response.success) {
        setUsers(response.data);
      }
    } catch (error) {
      setError('Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  const handleShowModal = (user = null) => {
    setError('');
    setSuccess('');

    if (user) {
      setEditingUser(user);
      setFormData({
        fullName: user.fullName || '',
        email: user.email || '',
        password: '',
        phone: user.phone || '',
        role: user.role || 'HR',
      });
    } else {
      setEditingUser(null);
      setFormData({
        fullName: '',
        email: '',
        password: '',
        phone: '',
        role: 'HR',
      });
    }

    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingUser(null);
    setError('');
  };

  const handleChange = (e) => {
    setFormData({ 
      ...formData, 
      [e.target.name]: e.target.value 
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setSubmitting(true);

    try {
      let response;

      if (editingUser) {
        response = await userService.updateUser(editingUser.userId, {
          fullName: formData.fullName,
          phone: formData.phone,
          role: formData.role,
        });
      } else {
        response = await userService.createUser({
          fullName: formData.fullName,
          email: formData.email,
          password: formData.password,
          phone: formData.phone,
          role: formData.role,
        });
      }

      if (response.success) {
        setSuccess(editingUser ? 'User updated successfully!' : 'User created successfully!');
        await loadUsers();
        handleCloseModal();
      } else {
        setError(response.message || 'Failed to save user');
      }
    } catch (error) {
      setError(error.response?.data?.message || 'An error occurred');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;

    try {
      const response = await userService.deleteUser(userId);
      if (response.success) {
        setSuccess('User deleted successfully!');
        loadUsers();
      } else {
        setError(response.message || 'Failed to delete user');
      }
    } catch (error) {
      setError(error.response?.data?.message || 'An error occurred while deleting user');
    }
  };

  const getRoleBadge = (role) => {
    const variantMap = {
      ADMIN: 'danger',
      HR: 'success',
      INTERVIEWER: 'info',
      CANDIDATE: 'warning',
    };
    return <Badge bg={variantMap[role] || 'secondary'}>{role}</Badge>;
  };

  if (loading) return <Loading />;

  return (
    <Container className="py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="mb-0">Manage Users</h2>

        <Button variant="success" onClick={() => handleShowModal()}>
          Add HR / Interviewer
        </Button>
      </div>

      {error && <Alert variant="danger">{error}</Alert>}
      {success && <Alert variant="success">{success}</Alert>}

      {users.length === 0 ? (
        <Alert variant="info">No users found.</Alert>
      ) : (
        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Role</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr key={user.userId}>
                <td>{user.fullName}</td>
                <td>{user.email}</td>
                <td>{user.phone || 'N/A'}</td>
                <td>{getRoleBadge(user.role)}</td>
                <td>
                  <div className="d-flex gap-2">
                    <Button 
                      size="sm" 
                      variant="primary" 
                      onClick={() => handleShowModal(user)}
                    >
                      Edit
                    </Button>

                    <Button 
                      size="sm" 
                      variant="danger" 
                      onClick={() => handleDelete(user.userId)}
                    >
                      Delete
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}

      <Modal show={showModal} onHide={handleCloseModal}>
        <Modal.Header closeButton>
          <Modal.Title>
            {editingUser ? 'Edit User' : 'Add HR / Interviewer'}
          </Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Full Name</Form.Label>
              <Form.Control
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                required
              />
            </Form.Group>

            {!editingUser && (
              <>
                <Form.Group className="mb-3">
                  <Form.Label>Email</Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Password</Form.Label>
                  <Form.Control
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    minLength={8}
                  />
                </Form.Group>
              </>
            )}

            <Form.Group className="mb-3">
              <Form.Label>Phone</Form.Label>
              <Form.Control
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Role</Form.Label>
              <Form.Select 
                name="role" 
                value={formData.role} 
                onChange={handleChange} 
                required
              >
                {!editingUser ? (
                  <>
                    <option value="HR">HR</option>
                    <option value="INTERVIEWER">Interviewer</option>
                  </>
                ) : (
                  <>
                    <option value="ADMIN">Admin</option>
                    <option value="HR">HR</option>
                    <option value="INTERVIEWER">Interviewer</option>
                    <option value="CANDIDATE">Candidate</option>
                  </>
                )}
              </Form.Select>
            </Form.Group>

            <Button 
              variant="primary" 
              type="submit" 
              className="w-100" 
              disabled={submitting}
            >
              {submitting
                ? editingUser
                  ? 'Updating...'
                  : 'Creating...'
                : editingUser
                  ? 'Update User'
                  : 'Create User'}
            </Button>
          </Form>
        </Modal.Body>
      </Modal>
    </Container>
  );
};

export default AdminUsers;