# Personal Task Manager

A full-stack task management application with a React frontend and a
RESTful API built using Node.js, Express 5, Sequelize, and MySQL.

The application supports user authentication and personal task
management. Users can create, view, update, delete, search, filter, and
sort their tasks.

## Project Overview

This repository is organized as a monorepo containing two independent
applications:

  Application   Technology                      Directory
  ------------- ------------------------------- --------------------------------
  Frontend      React, Vite, JavaScript, CSS    `frontend/`
  Backend       Node.js, Express 5, Sequelize   `backend/`
  Database      MySQL                           Hosted or local MySQL instance

## Features

### Frontend

-   User registration and login.
-   JWT-based authentication with the backend API.
-   Dashboard with task summaries.
-   Create, edit, delete, and complete tasks.
-   Search tasks by title or description.
-   Filter tasks by priority and status.
-   Sort tasks by due date.
-   Responsive interface for different screen sizes.

### Backend

-   User registration and login.
-   Password hashing with bcrypt.
-   JWT access-token generation and verification.
-   Protected task endpoints.
-   Task CRUD operations.
-   User-specific task ownership checks.
-   Filtering by status, priority, and due-date range.
-   Sorting by due date or priority.
-   Request validation using Joi.
-   Centralized error handling.
-   Interactive API documentation using Swagger UI / OpenAPI.

## Technology Stack

  Technology           Purpose
  -------------------- --------------------------------------------
  React                Frontend UI
  Vite                 Frontend development server and build tool
  JavaScript           Application logic
  CSS                  Styling
  Node.js              Backend JavaScript runtime
  Express 5            REST API and routing
  MySQL                Relational database
  Sequelize 6          ORM and model definitions
  mysql2               MySQL driver
  bcrypt               Password hashing
  jsonwebtoken         JWT creation and verification
  Joi                  Request validation
  dotenv               Environment-variable loading
  cors                 Cross-origin request configuration
  swagger-jsdoc        OpenAPI specification generation
  swagger-ui-express   Interactive API documentation
  ESLint               JavaScript linting
  Prettier             Code formatting

## Repository Structure

``` text
personal-task-manager/
├── backend/
│   ├── config/
│   ├── connection/
│   ├── controllers/
│   ├── docs/
│   │   ├── task/
│   │   └── user/
│   ├── middleware/
│   ├── migrations/
│   ├── models/
│   ├── routes/
│   ├── validators/
│   ├── .env.example
│   ├── app.js
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   ├── public/             
│   ├── .env.example
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

-   Node.js and npm
-   MySQL Server, or access to a hosted MySQL database
-   Git

### 1. Clone the repository

``` bash
git clone https://github.com/raj-prateek-gupta/Personal-Task-Manager-App.git
cd Personal-Task-Manager-App
```

### 2. Set up the backend

``` bash
cd backend
npm install
cp .env.example .env
```

Update `backend/.env` with your local database credentials and a strong
JWT secret.

Create the database in MySQL if it does not already exist:

``` sql
CREATE DATABASE task_manager_db;
```

Start the backend:

``` bash
node server.js
```

The backend's default port is `5000`, unless `PORT` is configured.

### 3. Set up the frontend

Open another terminal from the repository root:

``` bash
cd frontend
npm install
cp .env.example .env
```

Set the API base URL in `frontend/.env`:

``` env
VITE_API_URL=http://localhost:5000
```

Start the frontend:

``` bash
npm run dev
```

Vite prints the local development URL in the terminal (commonly
`http://localhost:5173`).

## Environment Variables

### Backend

The backend environment file is `backend/.env`. The variable names must
match those read by the backend configuration.

  -----------------------------------------------------------------------
  Variable                Description             Local example
  ----------------------- ----------------------- -----------------------
  `PORT`                  HTTP server port        `5000`

  `DB_HOST`               MySQL host              `localhost`

  `DB_PORT`               MySQL port              `3306`

  `DB_NAME`               Database name           `task_manager_db`

  `DB_USER`               MySQL username          Your local MySQL user

  `DB_PASSWORD`           MySQL password          Your local MySQL
                                                  password

  `JWT_SECRET`            Secret used to sign and A long random secret
                          verify JWTs             

  `JWT_EXPIRES_IN`        JWT lifetime            `1d`
  -----------------------------------------------------------------------

Never commit `.env` files or expose database credentials and JWT
secrets.

### Frontend

The frontend uses Vite environment variables:

``` env
VITE_API_URL=http://localhost:5000
```

For production, set `VITE_API_URL` to the deployed backend's HTTPS URL
in the frontend hosting provider's environment settings, then rebuild
and redeploy the frontend.

Only non-secret values should be placed in frontend `VITE_` variables
because they are included in the client-side bundle.

## API

### Local base URL

``` text
http://localhost:5000
```

### Authentication endpoints

Authentication routes are mounted at `/auth`.

  Method   Endpoint           Authentication   Purpose
  -------- ------------------ ---------------- --------------------------
  POST     `/auth/register`   Not required     Register a user
  POST     `/auth/login`      Not required     Log in and receive a JWT

Example registration body:

``` json
{
  "username": "your_username",
  "email": "you@example.com",
  "password": "your_password"
}
```

Example login body:

``` json
{
  "email": "you@example.com",
  "password": "your_password"
}
```

### Task endpoints

Task routes are mounted at `/tasks`. These endpoints require a valid
JWT.

  Method   Endpoint       Purpose
  -------- -------------- ------------------------------------
  POST     `/tasks`       Create a task
  GET      `/tasks`       Get the authenticated user's tasks
  GET      `/tasks/:id`   Get one task
  PUT      `/tasks/:id`   Update one task
  DELETE   `/tasks/:id`   Delete one task

Send the access token in the request header:

``` http
Authorization: Bearer <JWT_TOKEN>
```

Example task body:

``` json
{
  "title": "Learn Sequelize",
  "description": "Understand Sequelize associations",
  "priority": "high",
  "dueDate": "2026-12-30",
  "status": "pending"
}
```

The backend obtains the task owner from the authenticated JWT. Clients
should not provide or control the task's `userId`.

### Filtering and sorting

The `GET /tasks` endpoint supports:

  Parameter     Allowed values / format   Purpose
  ------------- ------------------------- ---------------------------------------
  `status`      `pending`, `completed`    Filter by status
  `priority`    `low`, `medium`, `high`   Filter by priority
  `startDate`   `YYYY-MM-DD`              Include tasks due on/after this date
  `endDate`     `YYYY-MM-DD`              Include tasks due on/before this date
  `sortBy`      `dueDate`, `priority`     Sort field
  `order`       `ASC`, `DESC`             Sort direction

Example:

``` http
GET /tasks?status=pending&priority=high&sortBy=dueDate&order=ASC
```

The API scopes task queries to the authenticated user.

## Authentication Flow

1.  A user registers with a username, email, and password.
2.  The backend hashes the password with bcrypt before storing it.
3.  The user logs in using their email and password.
4.  The backend verifies the password and returns a JWT.
5.  The frontend sends the JWT as a Bearer token for protected task
    requests.
6.  Authentication middleware verifies the token and makes its decoded
    payload available to task controllers.

## Database Design

### User

  Column        Description
  ------------- ----------------------------
  `id`          Auto-increment primary key
  `username`    Required and unique
  `email`       Required and unique
  `password`    Required bcrypt hash
  `createdAt`   Creation timestamp
  `updatedAt`   Update timestamp

### Task

  Column          Description
  --------------- -----------------------------------
  `id`            Auto-increment primary key
  `title`         Required task title
  `description`   Optional task description
  `priority`      `low`, `medium`, or `high`
  `dueDate`       Required due date
  `status`        `pending` or `completed`
  `userId`        Foreign key referencing `User.id`
  `createdAt`     Creation timestamp
  `updatedAt`     Update timestamp

One user can own many tasks. The association is defined using
`User.hasMany(Task)` and `Task.belongsTo(User)`.

## API Documentation

Swagger UI is mounted at:

``` text
http://localhost:5000/api-docs
```

Use the **Authorize** control in Swagger UI to provide a JWT when
testing protected task endpoints.

## Development and Quality Checks

Run backend commands from `backend/` and frontend commands from
`frontend/`.

Backend linting (if configured in the package scripts):

``` bash
cd backend
npm run lint
```

Frontend production build:

``` bash
cd frontend
npm run build
```

Before deploying, verify that both applications install and build
successfully, the backend reads the production environment variables,
and the frontend points to the deployed API URL.

## Deployment

The intended deployment arrangement is:

-   **Frontend:** Vercel
-   **Backend:** Railway or another Node.js hosting provider
-   **Database:** Railway MySQL or another managed MySQL provider

Deployment is not documented as complete yet. Add the public service
URLs here after deployment.

For production deployment:

1.  Provision a MySQL database.
2.  Configure the backend's database and JWT environment variables in
    the hosting provider.
3.  Deploy the backend from the `backend/` directory.
4.  Configure backend CORS to allow the deployed frontend origin.
5.  Deploy the frontend from the `frontend/` directory.
6.  Set `VITE_API_URL` to the deployed backend URL and redeploy the
    frontend.
7.  Test registration, login, protected task routes, and task CRUD
    operations.

Do not place production secrets in GitHub or in frontend environment
variables.

## Author

**Prateek Raj Gupta**

-   GitHub: [raj-prateek-gupta](https://github.com/raj-prateek-gupta)
