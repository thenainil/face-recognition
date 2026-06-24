# Face Recognition Attendance System

A full-stack attendance tracking application that uses facial recognition to onboard users, verify check-ins, and record check-outs. The project combines a Spring Boot backend, PostgreSQL persistence, AWS Rekognition face indexing/search, and a React webcam-based frontend.

This was built as a personal project to explore production-style backend design, cloud computer vision APIs, and end-to-end form/file upload workflows.

## Features

- User onboarding with name, company, license number, and multiple face captures
- AWS Rekognition collection management and face indexing
- Face-based identity lookup during check-in and check-out
- Attendance records with check-in time, check-out time, location, minutes worked, and attestation status
- Validation for duplicate open shifts and mismatched check-out locations
- React frontend with webcam capture for onboarding and attendance flows
- REST API built with Spring Boot and multipart form uploads

## Tech Stack

**Backend**

- Java 17
- Spring Boot 3
- Spring Web
- Spring Data JPA
- Spring Security
- PostgreSQL
- AWS SDK for Java v2
- AWS Rekognition
- Maven

**Frontend**

- React
- TypeScript
- Vite
- React Router
- react-webcam

## Architecture

```text
React + Vite frontend
        |
        | multipart/form-data requests
        v
Spring Boot REST API
        |
        | user and attendance records
        v
PostgreSQL
        |
        | face indexing and face search
        v
AWS Rekognition Collection
```

The backend creates or reuses a Rekognition collection on startup. During onboarding, the application saves the user in PostgreSQL and indexes each submitted face image in Rekognition using the user's database UUID as the external image ID. During check-in and check-out, Rekognition searches for the closest face match and the backend uses that matched UUID to load the user record and update attendance.

## Project Structure

```text
.
├── src/main/java/com/hr/face_recognition
│   ├── config        # AWS, security, datasource, Rekognition collection setup
│   ├── controller    # REST endpoints for onboarding and attendance
│   ├── dto           # Request DTOs
│   ├── entity        # JPA entities
│   ├── repository    # Spring Data repositories
│   └── service       # Business logic and Rekognition integration
├── src/main/resources/application.yaml
├── frontend          # React + Vite client
└── pom.xml           # Maven backend configuration
```

## Getting Started

### Prerequisites

- Java 17+
- Maven
- Node.js and npm
- PostgreSQL
- AWS account with Rekognition permissions
- AWS access key and secret key for local development

### Backend Configuration

Create the following environment variables before starting the backend:

```bash
export POSTGRES_URL=jdbc:postgresql://localhost:5432/face_recognition
export POSTGRES_PASSWORD=your_postgres_password
export AWS_ACCESS_KEY=your_aws_access_key
export AWS_SECRET_KEY=your_aws_secret_key
```

The backend uses these values from `src/main/resources/application.yaml`:

```yaml
aws:
  region: us-east-1
  rekognition:
    collection-id: face-recognition-collection
```

### Run the Backend

```bash
mvn spring-boot:run
```

The API runs on:

```text
http://localhost:8080
```

### Run the Frontend

```bash
cd frontend
npm install
npm run dev
```

The Vite dev server proxies `/api` requests to the Spring Boot backend at `http://localhost:8080`.

## API Endpoints

### Onboard User

```http
POST /api/onboarding
Content-Type: multipart/form-data
```

Form fields:

- `name` - user's full name
- `company` - company name
- `license` - unique license number
- `faceImages` - one or more face image files

### Check In

```http
POST /api/attendance/check-in
Content-Type: multipart/form-data
```

Form fields:

- `faceImage` - face image used for recognition
- `location` - worksite or shift location

### Check Out

```http
POST /api/attendance/check-out
Content-Type: multipart/form-data
```

Form fields:

- `faceImage` - face image used for recognition
- `location` - worksite or shift location
- `attested` - boolean confirmation that the shift information is accurate

## Core Backend Flow

1. A user is onboarded through the React webcam flow.
2. The backend stores the user in PostgreSQL.
3. Each captured face image is indexed in AWS Rekognition.
4. On check-in, the backend identifies the submitted face and opens an attendance record.
5. On check-out, the backend identifies the submitted face, validates the open shift, checks location consistency, records attestation, and calculates total minutes worked.

## Notable Implementation Details

- Uses UUID primary keys for users and attendance records.
- Stores the user UUID as Rekognition's `externalImageId`, creating a direct link between face matches and database records.
- Rejects check-ins when a user already has an open shift.
- Rejects check-outs when no open shift exists or when the location does not match the check-in location.
- Automatically initializes the Rekognition collection during application startup.
- Uses Vite proxy configuration so the frontend can call backend endpoints with relative `/api` paths during development.

## Testing

Run backend tests with:

```bash
mvn test
```

Run frontend linting with:

```bash
cd frontend
npm run lint
```

## Security Notes

This project is configured for local development and demonstration. Before using it in a production environment, the following should be added or hardened:

- Real authentication and authorization
- CSRF/CORS policy appropriate for the deployed frontend
- Secret management through AWS IAM roles, a secrets manager, or environment-specific configuration
- Better error handling for failed Rekognition calls and invalid image uploads
- Audit logging for attendance changes
- Stronger validation around image quality, duplicate users, and face match confidence
