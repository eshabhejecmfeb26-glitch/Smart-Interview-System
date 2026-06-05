# Smart Interview Management System

A production-quality full-stack web application for automating and managing the recruitment and interview process within an organization.

## Technology Stack

### Backend
- **Java 17**
- **Spring Boot 3.2.0**
- **Spring Security** with JWT Authentication
- **Spring Data JPA** with Hibernate
- **MySQL** Database
- **Maven** Build Tool
- **Lombok** for reducing boilerplate code

### Frontend
- **React 18**
- **React Router DOM** for routing
- **Axios** for API calls
- **Bootstrap 5** for styling
- **React Bootstrap** components
- **Recharts** for analytics charts
- **Vite** for build tool

## Features

### User Roles
- **Admin**: Manage users, roles, view reports, system settings
- **HR**: Create jobs, manage applications, shortlist candidates, schedule interviews
- **Interviewer**: View assigned interviews, candidate profiles, interview schedules
- **Candidate**: Register, create profile, upload resume, view jobs, apply for jobs, track applications

### Key Features
- JWT-based authentication and authorization
- Role-based access control
- Job posting and management
- Application tracking system
- Interview scheduling
- Resume upload (PDF/DOCX, max 5MB)
- Dashboard analytics with charts
- Contact form for inquiries
- Responsive design

## Project Structure

```
smart-interview-management/
├── backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/smartinterview/
│   │   │   │   ├── controller/
│   │   │   │   ├── service/
│   │   │   │   ├── repository/
│   │   │   │   ├── entity/
│   │   │   │   ├── dto/
│   │   │   │   ├── security/
│   │   │   │   ├── config/
│   │   │   │   ├── exception/
│   │   │   │   └── util/
│   │   │   └── resources/
│   │   │       └── application.properties
│   │   └── test/
│   └── pom.xml
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   │   ├── public/
│   │   │   ├── candidate/
│   │   │   ├── hr/
│   │   │   ├── interviewer/
│   │   │   └── admin/
│   │   ├── services/
│   │   ├── context/
│   │   ├── routes/
│   │   ├── layouts/
│   │   ├── utils/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   ├── vite.config.js
│   └── index.html
└── database/
    ├── schema.sql
    └── sample_data.sql
```

## Prerequisites

- Java 17 or higher
- Maven 3.6+
- Node.js 18+ and npm
- MySQL 8.0+
- IDE (IntelliJ IDEA, Eclipse, or VS Code)

## Database Setup

1. **Create Database**
   ```sql
   CREATE DATABASE interview_management;
   ```

2. **Run Schema Script**
   ```bash
   mysql -u root -p interview_management < database/schema.sql
   ```

3. **Run Sample Data (Optional)**
   ```bash
   mysql -u root -p interview_management < database/sample_data.sql
   ```

## Backend Setup

1. **Navigate to Backend Directory**
   ```bash
   cd backend
   ```

2. **Configure Database**
   Edit `src/main/resources/application.properties`:
   ```properties
   spring.datasource.url=jdbc:mysql://localhost:3306/interview_management
   spring.datasource.username=your_mysql_username
   spring.datasource.password=your_mysql_password
   ```

3. **Build the Project**
   ```bash
   mvn clean install
   ```

4. **Run the Application**
   ```bash
   mvn spring-boot:run
   ```

   The backend will start on `http://localhost:8080`

## Frontend Setup

1. **Navigate to Frontend Directory**
   ```bash
   cd frontend
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Run the Development Server**
   ```bash
   npm run dev
   ```

   The frontend will start on `http://localhost:3000`

4. **Build for Production**
   ```bash
   npm run build
   ```

## Default Credentials

After running the sample data script, you can use these credentials:

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@test.com | admin123|
| HR | hr@test.com | test1234 |
| Interviewer | interviewer1@test.com | password |
| Candidate | john@test.com | test1234 |

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Users
- `GET /api/users` - Get all users (Admin only)
- `GET /api/users/{id}` - Get user by ID
- `PUT /api/users/{id}` - Update user
- `DELETE /api/users/{id}` - Delete user (Admin only)no

### Jobs
- `GET /api/jobs` - Get all jobs
- `GET /api/jobs/active` - Get active jobs
- `GET /api/jobs/{id}` - Get job by ID
- `POST /api/jobs` - Create job (HR/Admin)
- `PUT /api/jobs/{id}` - Update job (HR/Admin)
- `DELETE /api/jobs/{id}` - Delete job (HR/Admin) no

### Applications
- `GET /api/applications` - Get all applications (HR/Admin)
- `GET /api/applications/candidate/{id}` - Get applications by candidate
- `GET /api/applications/job/{id}` - Get applications by job (HR/Admin)
- `POST /api/applications` - Create application (Candidate)no
- `PUT /api/applications/{id}/status` - Update application status (HR/Admin)NO

### Interviews
- `GET /api/interviews` - Get all interviews (HR/Admin)
- `GET /api/interviews/interviewer/{id}` - Get interviews by interviewer
- `POST /api/interviews` - Schedule interview (HR/Admin)
- `PUT /api/interviews/{id}` - Update interview (HR/Admin)

### Candidate Profile
- `GET /api/profile/user/{id}` - Get profile by user ID
- `POST /api/profile` - Create profile (Candidate)
- `PUT /api/profile/{id}` - Update profile (Candidate)
- `POST /api/profile/{id}/upload-resume` - Upload resume (Candidate)no

### Contact Messages
- `GET /api/contact` - Get all messages (Admin)
- `POST /api/contact` - Send contact message

## Running the Application

### Development Mode

1. Start MySQL database
2. Start backend server:
   ```bash
   cd backend
   mvn spring-boot:run
   ```
3. Start frontend server:
   ```bash
   cd frontend
   npm run dev
   ```
4. Open browser at `http://localhost:3000`

### Production Mode

1. Build backend:
   ```bash
   cd backend
   mvn clean package
   java -jar target/smart-interview-management-1.0.0.jar
   ```

2. Build frontend:
   ```bash
   cd frontend
   npm run build
   ```
   Deploy the `dist` folder to your web server

## Security Features

- JWT token-based authentication
- Password encryption using BCrypt
- Role-based authorization
- CORS configuration
- Input validation
- SQL injection prevention (JPA/Hibernate)

## File Upload Configuration

- Allowed file types: PDF, DOCX
- Maximum file size: 5 MB
- Upload directory: `uploads/resumes/`

## Troubleshooting

### Backend Issues

**Problem**: Database connection error
- **Solution**: Check MySQL is running and credentials in `application.properties` are correct

**Problem**: Port 8080 already in use
- **Solution**: Change port in `application.properties` or stop the process using port 8080

### Frontend Issues

**Problem**: API connection refused
- **Solution**: Ensure backend is running on port 8080

**Problem**: CORS errors
- **Solution**: Check CORS configuration in `SecurityConfig.java`

## Testing

### Backend Tests
```bash
cd backend
mvn test
```

### Frontend Tests
```bash
cd frontend
npm test
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is created for educational purposes as a CDAC Advanced Java Mini Project.

## Contact

For any queries, please use the contact form in the application or reach out to the development team.

## Acknowledgments

- Spring Boot Team
- React Team
- Bootstrap Team
- All open-source contributors
