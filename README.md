
# Student Management System

A RESTful Student Management API built using TypeScript, Node.js, and Express.js.

This project demonstrates Object-Oriented Programming, SOLID principles, layered architecture, dependency injection, and TypeScript type safety.

The application supports creating, viewing, updating, and deleting student records using REST API endpoints.

Student data is currently stored in memory using an array.


## Features

- Create new student records.
- Retrieve all students.
- Retrieve a student by ID.
- Update student information.
- Delete student records.
- Validate incoming API request data.
- Handle invalid student IDs and missing records.
- Use TypeScript DTOs for request and response structures.
- Store student data using an in-memory repository.
- Manual dependency injection.
- Object-Oriented Programming principles.
- SOLID principles and layered architecture.



## Project Architecture

The project follows a layered architecture to separate responsibilities and improve maintainability.

```text
src/
├── controllers/    # Handles HTTP requests and responses
├── interfaces/     # Defines contracts and DTOs
├── models/         # Defines User, Student, and Admin classes
├── repositories/   # Handles student data storage
├── routes/         # Defines API endpoints
├── services/       # Contains business logic
├── utils/          # Contains validation and response mapping
└── index.ts        # Application entry point and dependency setup
```

### Request Flow

Client → Routes → Controller → Service → Repository → In-memory Storage

The response follows the reverse flow back to the client.
```




## Installation and Setup

### Prerequisites

- Node.js
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Abhin-Atholi/student_management.git
```

### 2. Navigate to the project directory

```bash
cd student_management
```

### 3. Install dependencies

```bash
npm install
```

### 4. Build the TypeScript project

```bash
npm run build
```

### 5. Start the server

```bash
npm start
```

The server will run at:

```text
http://localhost:3000
```


## API Endpoints

Base URL: `http://localhost:3000`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/students` | Register a new student |
| GET | `/students` | Retrieve all students |
| GET | `/students/:id` | Retrieve a student by ID |
| PATCH | `/students/:id` | Update student information |
| DELETE | `/students/:id` | Delete a student |

### 1. Register a Student

**POST** `/students`

Request body:

```json
{
  "name": "Abhin",
  "email": "abhin@gmail.com",
  "course": "Full Stack Development"
}
```

### 2. Get All Students

**GET** `/students`

Returns all registered students.

### 3. Get Student by ID

**GET** `/students/:id`

Example: `/students/1`

### 4. Update Student

**PATCH** `/students/:id`

Request body:

```json
{
  "course": "Backend Development"
}
```

Only the fields that need updating should be provided.

### 5. Delete Student

**DELETE** `/students/:id`

Example: `/students/1`

### HTTP Status Codes

- `200 OK` – Request successful.
- `201 Created` – Student successfully registered.
- `400 Bad Request` – Invalid request data or student ID.
- `404 Not Found` – Student does not exist.




## Technologies Used

- TypeScript
- Node.js
- Express.js
- npm
- Git and GitHub



## Concepts Demonstrated

### Object-Oriented Programming
- Classes and objects
- Inheritance
- Encapsulation
- Abstraction
- Polymorphism

### SOLID Principles
- Single Responsibility Principle (SRP)
- Open/Closed Principle (OCP)
- Liskov Substitution Principle (LSP)
- Interface Segregation Principle (ISP)
- Dependency Inversion Principle (DIP)

### Software Design
- Layered architecture
- Repository pattern
- Service layer
- Dependency injection
- Data Transfer Objects (DTOs)
- Request validation
