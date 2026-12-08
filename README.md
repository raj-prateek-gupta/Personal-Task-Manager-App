# Personal Task Manager API

A RESTful API built with **Node.js, Express.js, MySQL, and Sequelize ORM** to manage personal tasks efficiently. It provides secure user authentication, task management, filtering, sorting, and user-specific task access.

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Task Filtering and Sorting](#task-filtering-and-sorting)
- [Error Handling](#error-handling)
- [Security](#security)
- [Future Improvements](#future-improvements)

---

## Overview

The Personal Task Manager API allows users to create and manage their daily tasks through a RESTful interface.

Users can register and log in securely, create tasks, update task information, delete tasks, and retrieve their tasks based on different filters and sorting options.

The application uses **JWT (JSON Web Tokens)** for authentication and **Sequelize ORM** to interact with a MySQL database.

Each user can access and manage only their own tasks.

---

## Features

### Authentication and Authorization

- User registration with username, email, and password.
- Secure password hashing using bcrypt.
- User login with email and password.
- JWT-based authentication.
- Protected routes for task operations.
- User-specific task access and ownership verification.

### Task Management

- Create new tasks.
- Retrieve all tasks belonging to the authenticated user.
- Retrieve a specific task by its ID.
- Update existing tasks.
- Delete tasks.
- Associate tasks with their respective users.

### Task Attributes

Each task contains the following attributes:

| Field | Description |
|---|---|
| `id` | Unique task identifier |
| `title` | Task title |
| `description` | Optional task description |
| `priority` | Task priority: low, medium, or high |
| `dueDate` | Task deadline |
| `status` | Task status: pending or completed |
| `userId` | ID of the user who owns the task |

### Filtering and Sorting

- Filter tasks by priority.
- Filter tasks by completion status.
- Filter tasks within a due-date range.
- Sort tasks by due date.
- Sort tasks by priority.
- Support ascending and descending order.

### Validation and Error Handling

- Request validation using Joi.
- Centralized error-handling middleware.
- Appropriate HTTP status codes.
- Validation of incoming request data.

---

## Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime environment |
| Express.js | Backend framework |
| MySQL | Relational database |
| Sequelize | Object Relational Mapping (ORM) |
| JWT | Authentication and authorization |
| bcrypt | Password hashing |
| Joi | Request validation |
| dotenv | Environment variable management |
| Nodemon | Automatic server restarting during development |

---

## Project Structure

```text
personal-task-manager-api/
│
├── config/
│   └── database.js
│
├── controllers/
│   ├── auth.controller.js
│   └── task.controller.js
│
├── middleware/
│   ├── auth.middleware.js
│   └── error.middleware.js
│
├── models/
│   ├── index.js
│   ├── user.model.js
│   └── task.model.js
│
├── routes/
│   ├── auth.routes.js
│   └── task.routes.js
│
├── validators/
│   ├── auth.validator.js
│   └── task.validator.js
│
├── .env
├── .env.example
├── .gitignore
├── app.js
├── server.js
└── package.json
```

---

## Getting Started

Follow these steps to run the project locally.

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/)
- [npm](https://www.npmjs.com/)
- [MySQL](https://www.mysql.com/)
- [Postman](https://www.postman.com/) (for API testing)

### 1. Clone the Repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
```

### 2. Navigate to the Project Directory

```bash
cd personal-task-manager-api
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Create the Database

Create a MySQL database:

```sql
CREATE DATABASE task_manager_db;
```

### 5. Configure Environment Variables

Create a `.env` file in the root directory and configure the required variables.

Refer to the [Environment Variables](#environment-variables) section.

### 6. Start the Application

For development:

```bash
npx nodemon server.js
```

Alternatively:

```bash
node server.js
```

The server will start on the configured port.

---

## Environment Variables

Create a `.env` file in the project root:

```env
PORT=5000

DB_HOST=localhost
DB_PORT=3306
DB_NAME=task_manager_db
DB_USER=your_database_username
DB_PASSWORD=your_database_password

JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=1d
```

**Important:** Never commit your actual `.env` file or expose your database credentials and JWT secret.

A `.env.example` file should be included in the repository with placeholder values.

---

## API Documentation

Base URL:

```text
http://localhost:5000
```

The following endpoint paths assume that authentication routes are mounted at `/auth` and task routes at `/api/tasks`.

### Authentication Endpoints

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| POST | `/auth/register` | Register a new user | Not required |
| POST | `/auth/login` | Log in an existing user | required |

#### Register User

**Endpoint**

```http
POST /auth/register
```

**Request Body**

```json
{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Successful Response**

```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "id": 1,
    "username": "john_doe",
    "email": "john@example.com"
  }
}
```

#### Login User

**Endpoint**

```http
POST /auth/login
```

**Request Body**

```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Successful Response**

```json
{
  "success": true,
  "message": "Login successful",
  "token": "<JWT_TOKEN>",
  "user": {
    "id": 1,
    "username": "john_doe",
    "email": "john@example.com"
  }
}
```

---

### Task Endpoints

All task endpoints require JWT authentication.

Include the JWT token in the request header:

```http
Authorization: Bearer <JWT_TOKEN>
```

| Method | Endpoint | Description |
|---|---|---|
| POST | `/tasks` | Create a new task |
| GET | `/tasks` | Retrieve all user's tasks |
| GET | `/tasks/:id` | Retrieve a task by ID |
| PUT | `/tasks/:id` | Update a task |
| DELETE | `/tasks/:id` | Delete a task |

#### Create Task

**Endpoint**

```http
POST /tasks
```

**Request Body**

```json
{
  "title": "Learn Sequelize",
  "description": "Understand Sequelize associations",
  "priority": "high",
  "dueDate": "2026-12-10",
  "status": "pending"
}
```

The `userId` is obtained from the authenticated user's JWT token and should not be supplied by the client.

#### Get All Tasks

**Endpoint**

```http
GET /tasks
```

Returns all tasks belonging to the authenticated user.

#### Get Task By ID

**Endpoint**

```http
GET /tasks/1
```

Returns the requested task if it belongs to the authenticated user.

#### Update Task

**Endpoint**

```http
PUT /tasks/1
```

**Example Request Body**

```json
{
  "title": "Complete Sequelize",
  "description": "Finish Sequelize associations and queries",
  "priority": "medium",
  "dueDate": "2026-12-15",
  "status": "completed"
}
```

Only the task owner can update the task.

#### Delete Task

**Endpoint**

```http
DELETE /tasks/1
```

Deletes the specified task if it belongs to the authenticated user.

---

## Task Filtering and Sorting

The API supports filtering and sorting through query parameters.

### Filter by Priority

```http
GET /tasks?priority=high
```

Available values:

- `low`
- `medium`
- `high`

### Filter by Status

```http
GET /tasks?status=pending
```

Available values:

- `pending`
- `completed`

### Filter by Due Date Range

```http
GET /tasks?startDate=2026-12-01&endDate=2026-12-31
```

Retrieves tasks whose due dates fall within the specified range.

### Sort by Due Date

Ascending order:

```http
GET /tasks?sortBy=dueDate&order=ASC
```

Descending order:

```http
GET /tasks?sortBy=dueDate&order=DESC
```

### Sort by Priority

```http
GET /tasks?sortBy=priority&order=ASC
```

### Combine Filters and Sorting

You can combine multiple query parameters:

```http
GET /tasks?priority=high&status=pending&sortBy=dueDate&order=ASC
```

This retrieves pending high-priority tasks sorted by due date in ascending order.

---

## Error Handling

The application uses centralized error-handling middleware to manage errors consistently.

Example error response:

```json
{
  "success": false,
  "message": "Task not found"
}
```

Common HTTP status codes:

| Status Code | Description |
|---|---|
| 200 | Request successful |
| 201 | Resource created successfully |
| 400 | Bad request or validation error |
| 401 | Unauthorized or invalid authentication |
| 404 | Resource not found |
| 409 | Resource conflict, such as duplicate registration |
| 500 | Internal server error |

---

## Security

The application follows these security practices:

- Passwords are hashed using bcrypt before being stored.
- JWT tokens are used to authenticate protected routes.
- Task ownership is verified before retrieving, updating, or deleting tasks.
- User IDs are obtained from authenticated request data rather than trusted from the request body.
- Joi validates incoming request data.
- Environment variables are used to store sensitive configuration.

---

## Author

**Prateek Raj Gupta**

GitHub: (<https://gitlab.com/RajPrateekGupta>)

---
