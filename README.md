# Mentora Task - Backend

A simplified backend for platform where parents, students, and mentors interact. Includes an LLM-powered text summarization feature using Google Gemini.

## Features
- **Authentication**: JWT-based login for Parents, Mentors, and Students. Only Parents and Mentors can sign up.
- **Student Management**: Parents create student accounts with login credentials. Students are created by parents only. *student 5<=age<=18* 
- **Lesson Management**: Mentors can create and manage lessons.
- **Booking System**: Parents can assign students to lessons. Students have read-only access to view their bookings.
- **Session Tracking**: Mentors can create specific sessions for lessons. All authenticated users can view sessions.
- **LLM Summarization**: An endpoint to summarize text using Gemini AI (available to all authenticated users).

## Tech Stack
- **Node.js** & **Express**
- **MongoDB** with **Mongoose**
- **JWT** (JSON Web Tokens) for security
- **@google/generative-ai** (Gemini AI SDK)
- **express-rate-limit** for API protection

## Getting Started

### Prerequisites
- Node.js installed
- MongoDB URI (local or MongoDB Atlas)
- Google Gemini API Key (Get it from [Google AI Studio](https://aistudio.google.com/))

### Installation
1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the root directory and add the following variables:
   ```env
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   JWT_EXPIRE=30d
   GEMINI_API_KEY=your_gemini_api_key
   PORT=5000
   NODE_ENV=development
   ```

### Running the App
```bash
# Production mode
npm start

# Development mode (requires nodemon)
npm run dev
```

## API Documentation

### 1. Authentication
- **POST /auth/signup**: Register as a Parent or Mentor (Students are created by parents).
  - Body: `{ "name": "...", "email": "...", "password": "...", "role": "parent/mentor" }`
- **POST /auth/login**: Login to get JWT token (works for all user types: parent, mentor, student).
  - Body: `{ "email": "...", "password": "..." }`
- **GET /me**: Get current user info. (Requires Header: `Authorization: Bearer <TOKEN>`)

### 2. Students (Parent only)
- **POST /students**: Create a student account with login credentials.
  - Body: `{ "name": "...", "email": "...", "password": "...", "age": 12 }`
  - Note: This creates a User account with role 'student' and a Student profile. The student can then login with their email/password.
- **GET /students**: List all students for current parent.

### 3. Lessons (Mentor)
- **POST /lessons**: Create a new lesson.
  - Body: `{ "title": "...", "description": "..." }`
- **GET /lessons**: List all available lessons.

### 4. Bookings (Parent only for creation, Students can view)
- **POST /bookings**: Assign a student to a lesson (Parent only).
  - Body: `{ "studentId": "...", "lessonId": "..." }`
- **GET /bookings**: Get bookings.
  - Parents see all their students' bookings
  - Students see only their own bookings (read-only access)

### 5. Sessions (Mentor creates, All can view)
- **POST /sessions**: Create a session for a lesson (Mentor only).
  - Body: `{ "lessonId": "...", "date": "...", "topic": "...", "summary": "..." }`
- **GET /lessons/{id}/sessions**: Get sessions for a specific lesson (All authenticated users).

### 6. LLM Text Summarization (All authenticated users)
- **POST /llm/summarize**: Summarize text using Gemini (Requires authentication).
  - Body: `{ "text": "..." }`
  - Validation:
    - Text must not be empty.
    - Min 50 characters, Max 10,000 characters.
    - Rate limited to 5 requests per minute per IP.

#### Example Curl Request for LLM:
```bash
curl -X POST http://localhost:5000/llm/summarize \
     -H "Content-Type: application/json" \
     -H "Authorization: Bearer <YOUR_JWT_TOKEN>" \
     -d '{
           "text": "The mentorship platform is designed to connect experienced mentors with eager students, facilitated by their parents. Parents have administrative control to create student profiles and manage lesson bookings. Mentors are responsible for creating lessons and documenting session progress through detailed summaries and topic notes. This three-layered approach ensures safety and transparency in the learning process."
         }'
```

## Security & Reliability
- **Password Hashing**: Uses `bcryptjs` for secure password storage.
- **JWT**: Stateless authentication via JSON Web Tokens.
- **Rate Limiting**: Protects expensive LLM calls from abuse.
- **Error Handling**: Standardized JSON error responses.

## Assumptions & Design Decisions
- **Signup**: Only Parents and Mentors can sign up directly via `/auth/signup`.
- **Student Creation**: Students are created by parents with login credentials (email/password).
- **Student Login**: Students can login independently to view their bookings and lessons.
- **Booking Creation**: Only parents can create bookings (assign students to lessons).
- **Student Access**: Students have read-only access - they can view their bookings, lessons, and sessions but cannot create bookings.
- **Session Creation**: Only mentors can create sessions for their lessons.
- **LLM Access**: All authenticated users (parent, mentor, student) can use the summarization endpoint.
- LLM limit chosen is 10k characters to maintain performance.
- LLM Output is set to 3-6 bullet points or a short paragraph.

## User Flow Example

### Complete Workflow:

1. **Parent Signs Up**
   ```bash
   POST /auth/signup
   Body: { "name": "John Doe", "email": "john@example.com", "password": "pass123", "role": "parent" }
   ```

2. **Parent Creates Student Account**
   ```bash
   POST /students
   Headers: Authorization: Bearer <parent_token>
   Body: { "name": "Alice Doe", "email": "alice@example.com", "password": "alice123", "age": 14 }
   ```

3. **Student Logs In Independently**
   ```bash
   POST /auth/login
   Body: { "email": "alice@example.com", "password": "alice123" }
   ```

4. **Mentor Signs Up and Creates Lesson**
   ```bash
   POST /auth/signup
   Body: { "name": "Prof. Smith", "email": "smith@example.com", "password": "mentor123", "role": "mentor" }
   
   POST /lessons
   Headers: Authorization: Bearer <mentor_token>
   Body: { "title": "Python Basics", "description": "Learn Python fundamentals" }
   ```

5. **Student Books a Lesson**
   ```bash
   # INCORRECT - Students cannot create bookings
   # Only parents can assign students to lessons
   ```

6. **Parent Books Lesson for Student**
   ```bash
   POST /bookings
   Headers: Authorization: Bearer <parent_token>
   Body: { "studentId": "<student_id>", "lessonId": "<lesson_id>" }
   ```

7. **Student Views Their Bookings (Read-Only)**
   ```bash
   GET /bookings
   Headers: Authorization: Bearer <student_token>
   ```

8. **Parent Views All Student Bookings**
   ```bash
   GET /bookings
   Headers: Authorization: Bearer <parent_token>
   ```

7. **Mentor Creates Session and Summarizes Notes**
   ```bash
   POST /sessions
   Headers: Authorization: Bearer <mentor_token>
   Body: { "lessonId": "<lesson_id>", "date": "2024-03-15", "topic": "Variables", "summary": "..." }
   
   POST /llm/summarize
   Headers: Authorization: Bearer <mentor_token>
   Body: { "text": "Today we covered variables in Python..." }
   ```
