# Business Services Platform

A comprehensive Java-based business services platform offering software development and cybersecurity services for companies of all sizes.

## Architecture

- **Backend**: Spring Boot 3.1.5 with Java 17
- **Frontend**: React 18 with TypeScript and Vite
- **Database**: H2 (development) / PostgreSQL (production)
- **Authentication**: JWT with Spring Security
- **Styling**: Tailwind CSS with shadcn/ui components

## Services Offered

### Software Development
- Custom Web Development ($5,000 project-based)
- Mobile App Development ($8,000 project-based)

### Cybersecurity
- Security Assessment ($3,000 project-based)
- Cloud Security Solutions ($4,500/month subscription)

### Consulting & Support
- IT Strategy Consulting ($200/hour)
- Application Maintenance & Support ($150/hour)

## Local Development Setup

### Prerequisites
- Java 17 or higher
- Maven 3.6+
- Node.js 18+ with npm
- PostgreSQL (for production setup)

### Backend Setup
```bash
# Development (H2 database)
mvn spring-boot:run

# Production (PostgreSQL)
mvn spring-boot:run -Dspring.profiles.active=prod
```

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

## Database Migration from H2 to PostgreSQL

### 1. Install PostgreSQL
```bash
# Ubuntu/Debian
sudo apt update
sudo apt install postgresql postgresql-contrib

# macOS
brew install postgresql
brew services start postgresql

# Windows
# Download from https://www.postgresql.org/download/windows/
```

### 2. Create Database
```sql
-- Connect to PostgreSQL as superuser
sudo -u postgres psql

-- Create database and user
CREATE DATABASE business_services_db;
CREATE USER business_user WITH PASSWORD 'your_secure_password';
GRANT ALL PRIVILEGES ON DATABASE business_services_db TO business_user;
\q
```

### 3. Update Configuration
Update `src/main/resources/application-prod.properties`:
```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/business_services_db
spring.datasource.username=business_user
spring.datasource.password=your_secure_password
```

### 4. Run with PostgreSQL
```bash
mvn spring-boot:run -Dspring.profiles.active=prod
```

## Deployment Options

### Backend Deployment

#### Option 1: Heroku
```bash
# Install Heroku CLI
# Create Procfile
echo "web: java -jar target/business-services-platform-0.0.1-SNAPSHOT.jar" > Procfile

# Deploy
heroku create your-app-name
heroku addons:create heroku-postgresql:hobby-dev
git push heroku main
```

#### Option 2: Railway
```bash
# Install Railway CLI
npm install -g @railway/cli

# Deploy
railway login
railway init
railway up
```

#### Option 3: AWS Elastic Beanstalk
```bash
# Package application
mvn clean package

# Deploy JAR file to Elastic Beanstalk
# Configure RDS PostgreSQL instance
# Set environment variables for database connection
```

### Frontend Deployment

#### Option 1: Netlify
```bash
cd frontend
npm run build

# Drag and drop dist/ folder to Netlify
# Or connect GitHub repository for automatic deployments
```

#### Option 2: Vercel
```bash
cd frontend
npm install -g vercel
vercel --prod
```

#### Option 3: AWS S3 + CloudFront
```bash
cd frontend
npm run build
aws s3 sync dist/ s3://your-bucket-name
# Configure CloudFront distribution
```

## Environment Variables

### Backend (.env or system environment)
```
DB_USERNAME=business_user
DB_PASSWORD=your_secure_password
JWT_SECRET=your_jwt_secret_key_here
CORS_ORIGINS=https://your-frontend-domain.com
```

### Frontend (.env)
```
VITE_API_URL=https://your-backend-api-url.com/api
```

## IntelliJ IDEA Setup

### 1. Import Project
- File → Open → Select project root directory
- IntelliJ will auto-detect Maven project

### 2. Configure Run Configurations
- **Development**: Main class `BusinessServicesPlatformApplication`
- **Production**: Add VM options `-Dspring.profiles.active=prod`

### 3. Database Configuration
- Install Database plugin if not already installed
- Add PostgreSQL data source in Database tool window
- Test connection with your database credentials

### 4. Frontend Development
- Open terminal in IntelliJ
- Navigate to `frontend/` directory
- Run `npm install` and `npm run dev`

## API Endpoints

### Authentication
- `POST /api/auth/signin` - User login
- `POST /api/auth/signup` - User registration

### Services
- `GET /api/services/public/all` - Get all services
- `GET /api/services/public/category/{category}` - Get services by category
- `GET /api/services/public/{id}` - Get service by ID

## Security Features

- JWT token-based authentication
- Password encryption with BCrypt
- CORS configuration for cross-origin requests
- Protected API endpoints
- Input validation and sanitization

## Production Checklist

- [ ] Switch to PostgreSQL database
- [ ] Set secure JWT secret
- [ ] Configure CORS for production domains
- [ ] Set up SSL/HTTPS
- [ ] Configure environment variables
- [ ] Set up database backups
- [ ] Configure logging
- [ ] Set up monitoring and health checks
- [ ] Configure rate limiting
- [ ] Set up CI/CD pipeline

## Support

For questions or issues, please refer to the documentation or create an issue in the repository.
