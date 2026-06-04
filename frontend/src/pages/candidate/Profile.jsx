import React, { useEffect, useState } from 'react';
import { Container, Form, Button, Card, Alert } from 'react-bootstrap';
import { useAuth } from '../../context/AuthContext';
import { profileService } from '../../services/profileService';
import Loading from '../../components/Loading';

const CandidateProfile = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [formData, setFormData] = useState({
    qualification: '',
    experience: '',
    skills: '',
    address: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const response = await profileService.getProfileByUserId(user.userId);
      if (response.success) {
        setProfile(response.data);
        setFormData({
          qualification: response.data.qualification || '',
          experience: response.data.experience || '',
          skills: response.data.skills || '',
          address: response.data.address || '',
        });
      }
    } catch (error) {
      setError('Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setSubmitting(true);

    try {
      let response;
      if (profile) {
        response = await profileService.updateProfile(profile.candidateId, formData);
      } else {
        response = await profileService.createProfile({ ...formData, userId: user.userId });
      }

      if (response.success) {
        setSuccess('Profile saved successfully!');
        loadProfile();
      } else {
        setError(response.message || 'Failed to save profile');
      }
    } catch (error) {
      setError('An error occurred while saving profile');
    } finally {
      setSubmitting(false);
    }
  };

  const handleResumeUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setSubmitting(true);
    try {
      if (!profile) {
        setError('Please create your profile first');
        setSubmitting(false);
        return;
      }
      const response = await profileService.uploadResume(profile.candidateId, file);
      if (response.success) {
        setSuccess('Resume uploaded successfully!');
        loadProfile();
      } else {
        setError(response.message || 'Failed to upload resume');
      }
    } catch (error) {
      setError('An error occurred while uploading resume');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Loading />;

  return (
    <Container className="py-4">
      <h2 className="mb-4">My Profile</h2>
      {error && <Alert variant="danger">{error}</Alert>}
      {success && <Alert variant="success">{success}</Alert>}

      <Card className="mb-4">
        <Card.Body>
          <h4>Personal Information</h4>
          <p>
            <strong>Name:</strong> {user?.fullName}
          </p>
          <p>
            <strong>Email:</strong> {user?.email}
          </p>
          <p>
            <strong>Phone:</strong> {user?.phone}
          </p>
        </Card.Body>
      </Card>

      <Card className="mb-4">
        <Card.Body>
          <h4>Professional Details</h4>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Qualification</Form.Label>
              <Form.Control
                type="text"
                name="qualification"
                value={formData.qualification}
                onChange={handleChange}
                placeholder="Enter your qualification"
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Experience</Form.Label>
              <Form.Control
                type="text"
                name="experience"
                value={formData.experience}
                onChange={handleChange}
                placeholder="Enter your experience"
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Skills</Form.Label>
              <Form.Control
                as="textarea"
                name="skills"
                value={formData.skills}
                onChange={handleChange}
                rows={3}
                placeholder="Enter your skills (comma separated)"
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Address</Form.Label>
              <Form.Control
                as="textarea"
                name="address"
                value={formData.address}
                onChange={handleChange}
                rows={3}
                placeholder="Enter your address"
              />
            </Form.Group>
            <Button variant="primary" type="submit" disabled={submitting}>
              {submitting ? 'Saving...' : 'Save Profile'}
            </Button>
          </Form>
        </Card.Body>
      </Card>

      <Card className="mb-4">
        <Card.Body>
          <h4>Resume</h4>
          {profile?.resumePath && (
            <Alert variant="info">Resume uploaded: {profile.resumePath}</Alert>
          )}
          <Form.Group>
            <Form.Label>Upload Resume (PDF/DOCX, Max 5MB)</Form.Label>
            <Form.Control type="file" accept=".pdf,.docx" onChange={handleResumeUpload} disabled={submitting} />
          </Form.Group>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default CandidateProfile;
