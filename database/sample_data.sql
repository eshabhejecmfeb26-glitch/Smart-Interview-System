-- Sample Data for Smart Interview Management System
-- Run this after creating the database schema

USE interview_management;

-- Insert Users (Passwords are BCrypt encoded for "password123")
-- Admin: admin@test.com / password123
INSERT INTO users (full_name, email, password, phone, role) VALUES
('Admin User', 'admin@test.com', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iAt6Z5EH', '9876543210', 'ADMIN'),
('HR Manager', 'hr@test.com', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iAt6Z5EH', '9876543211', 'HR'),
('Interviewer One', 'interviewer1@test.com', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iAt6Z5EH', '9876543212', 'INTERVIEWER'),
('Interviewer Two', 'interviewer2@test.com', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iAt6Z5EH', '9876543213', 'INTERVIEWER'),
('John Doe', 'john@test.com', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iAt6Z5EH', '9876543214', 'CANDIDATE'),
('Jane Smith', 'jane@test.com', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iAt6Z5EH', '9876543215', 'CANDIDATE'),
('Bob Johnson', 'bob@test.com', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iAt6Z5EH', '9876543216', 'CANDIDATE');

-- Insert Candidate Profiles
INSERT INTO candidate_profiles (user_id, qualification, experience, skills, address) VALUES
(6, 'B.Tech Computer Science', '2 years', 'Java, React, MySQL', '123 Main St, New York'),
(7, 'MCA', '3 years', 'Python, Django, PostgreSQL', '456 Oak Ave, Los Angeles'),
(8, 'B.Sc Computer Science', '1 year', 'JavaScript, Node.js, MongoDB', '789 Pine Rd, Chicago');

-- Insert Jobs
INSERT INTO jobs (title, description, salary, location, experience_required, status, created_by) VALUES
('Software Engineer', 'Develop and maintain software applications using modern technologies.', '$80,000 - $120,000', 'New York', '2-4 years', 'ACTIVE', 2),
('Full Stack Developer', 'Build both front-end and back-end components of web applications.', '$90,000 - $130,000', 'Los Angeles', '3-5 years', 'ACTIVE', 2),
('Data Analyst', 'Analyze data and create reports to help business decisions.', '$70,000 - $100,000', 'Chicago', '1-3 years', 'ACTIVE', 2),
('DevOps Engineer', 'Manage CI/CD pipelines and cloud infrastructure.', '$95,000 - $140,000', 'New York', '3-6 years', 'ACTIVE', 2);

-- Insert Applications
INSERT INTO applications (candidate_id, job_id, status) VALUES
(1, 1, 'APPLIED'),
(1, 2, 'SHORTLISTED'),
(2, 2, 'APPLIED'),
(2, 3, 'SHORTLISTED'),
(3, 1, 'APPLIED'),
(3, 4, 'APPLIED');

-- Insert Interviews
INSERT INTO interviews (application_id, interviewer_id, interview_date, interview_time, meeting_link, status) VALUES
(2, 3, '2024-07-15', '10:00:00', 'https://meet.google.com/abc-defg-hij', 'SCHEDULED'),
(4, 4, '2024-07-16', '14:00:00', 'https://meet.google.com/xyz-uvwx-yz', 'SCHEDULED');

-- Insert Contact Messages
INSERT INTO contact_messages (name, email, subject, message) VALUES
('Test User', 'test@example.com', 'Question about jobs', 'I have a question about the job openings.'),
('Another User', 'another@example.com', 'Feedback', 'Great platform! Keep up the good work.');
