# ECA Tracker - Backend (Spring Boot)

## Prerequisites
- Java 17+
- Maven 3.8+
- MySQL 8.0+

## Database Setup
```sql
CREATE DATABASE eca_tracker;
```

Update `src/main/resources/application.properties` with your MySQL credentials.

## Run
```bash
mvn spring-boot:run
```

The server starts on http://localhost:8080

## API Endpoints

### Auth
- POST /api/auth/login - Login
- POST /api/auth/register - Register

### Achievements
- GET /api/achievements - Get all
- GET /api/achievements/student/{studentId} - Get by student
- POST /api/achievements - Create (Admin)
- PUT /api/achievements/{id} - Update (Admin)
- DELETE /api/achievements/{id} - Delete (Admin)

### Leaderboard
- GET /api/leaderboard - Get leaderboard

### Profile
- GET /api/profile - Get profile
- PUT /api/profile - Update profile

## Scoring
- Winner = 5 points
- Runner = 3 points
- Participation = 1 point
