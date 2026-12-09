# Personal Task Manager API

A RESTful backend API built with **Node.js, Express 5, MySQL, and
Sequelize ORM**. It provides user registration and login, JWT-protected
task endpoints, task filtering and sorting, request validation with Joi,
centralized error handling, and interactive API documentation with
Swagger UI.

> **Repository:** [Personal Task Manager API on
> GitLab](https://gitlab.com/RajPrateekGupta/personal-task-manager-api)

## Contents

-   [Features](#features)
-   [Technology Stack](#technology-stack)
-   [Current Repository Structure](#current-repository-structure)
-   [How the Application Works](#how-the-application-works)
-   [Getting Started](#getting-started)
-   [Environment Variables](#environment-variables)
-   [Running the API](#running-the-api)
-   [API Endpoints](#api-endpoints)
-   [Filtering and Sorting](#filtering-and-sorting)
-   [Authentication](#authentication)
-   [Database Design](#database-design)
-   [API Documentation](#api-documentation)
-   [Validation and Error Handling](#validation-and-error-handling)
-   [Current Implementation Notes](#current-implementation-notes)

## Features

### Authentication

-   Register users with a username, email, and password.
-   Hash passwords using bcrypt before storing them.
-   Log in using email and password.
-   Generate JWT access tokens.
-   Protect task endpoints with JWT authentication.

### Task management

-   Create a task.
-   Retrieve all tasks belonging to the authenticated user.
-   Retrieve a task by ID.
-   Update a task.
-   Delete a task.
-   Associate each task with its owner.

### Filtering and sorting

-   Filter by task status.
-   Filter by priority.
-   Filter by due-date range.
-   Sort by due date or priority.
-   Choose ascending or descending order.

### Developer experience

-   Validate request bodies using Joi.
-   Handle errors through Express error middleware.
-   Explore endpoints through Swagger UI / OpenAPI 3.0.

## Technology Stack

  Technology           Purpose
  -------------------- ----------------------------------------------------
  Node.js              JavaScript runtime
  Express 5            HTTP server and routing
  MySQL                Relational database
  Sequelize 6          ORM and model definitions
  mysql2               MySQL driver used by Sequelize
  bcrypt               Password hashing and comparison
  jsonwebtoken         JWT creation and verification
  Joi                  Request-body validation
  dotenv               Load environment variables
  cors                 Configure cross-origin requests
  swagger-jsdoc        Build an OpenAPI specification from JSDoc comments
  swagger-ui-express   Serve interactive API documentation
  Nodemon              Restart the server during development

## Current Repository Structure

The structure below reflects the repository's current `master` branch:

``` text
personal-task-manager-api/
├── config/
│   ├── index.js
│   └── swagger.js
│
├── connection/
│   └── database.js
│
├── controllers/
│   ├── auth.controller.js
│   └── task.controller.js
│
├── docs/
│   ├── task/
│   │   ├── createTask.js
│   │   ├── deleteTaskById.js
│   │   ├── getTaskById.js
│   │   ├── getTasks.js
│   │   └── updateTaskById.js
│   └── user/
│       ├── login.js
│       └── register.js
│
├── middleware/
│   ├── auth.middleware.js
│   ├── error.middleware.js
│   └── validator.middleware.js
│
├── migrations/
│   ├── 20261203090303-create-users.js
│   └── 20261203090310-create-tasks.js
│
├── models/
│   ├── index.js
│   ├── task.model.js
│   └── user.model.js
│
├── routes/
│   ├── auth.routes.js
│   └── task.routes.js
│
├── validators/
│   ├── auth.validator.js
│   └── task.validator.js
│
├── .env.example
├── .gitignore
├── app.js
├── server.js
└── package.json
```

### Folder responsibilities

-   `config/`: Database configuration values and Swagger/OpenAPI
    configuration.
-   `connection/`: Creates and exports the Sequelize database
    connection.
-   `controllers/`: Contains the registration, login, and task-operation
    logic.
-   `docs/`: Contains OpenAPI JSDoc comments, separated by API resource.
-   `middleware/`: Contains authentication, request-validation, and
    error-handling middleware.
-   `migrations/`: Contains Sequelize CLI migration files. These are
    present in the repository but are not executed by the current
    `server.js` startup flow.
-   `models/`: Defines database tables and the User--Task association.
-   `routes/`: Maps HTTP methods and URL paths to middleware and
    controllers.
-   `validators/`: Defines Joi schemas for authentication and task
    request bodies.

There are currently no `services/` or `utils/` folders in the
repository's root tree.

## How the Application Works

The application follows a layered request flow:

``` text
Client (Postman / Frontend)
        |
        v
     app.js
        |
        v
      Routes
        |
        v
 Authentication / Validation middleware
        |
        v
    Controllers
        |
        v
 Sequelize Models
        |
        v
      MySQL
```

`server.js` starts the application. `app.js` configures Express and
mounts the routers. Routes select the middleware and controller.
Controllers use Sequelize models to access MySQL.

## Getting Started

### Prerequisites

Install the following:

-   Node.js and npm
-   MySQL Server
-   Git
-   Postman (optional, for manual API testing)

### 1. Clone the repository

``` bash
git clone https://gitlab.com/RajPrateekGupta/personal-task-manager-api.git
cd personal-task-manager-api
```

### 2. Install dependencies

``` bash
npm install
```

### 3. Create the MySQL database

Create the database before starting the application:

``` sql
CREATE DATABASE task_manager_db;
```

The application uses Sequelize's `sync()` during startup to synchronize
registered models with the database. The database itself must already
exist.

### 4. Configure environment variables

Copy the example file:

``` bash
cp .env.example .env
```

Edit `.env` and provide your own MySQL username, password, and a strong
JWT secret.

See [Environment Variables](#environment-variables).

### 5. Start the application

Run directly:

``` bash
node server.js
```

Or use Nodemon during development:

``` bash
npx nodemon server.js
```

The default port is `5000`, unless `PORT` is set in `.env`.

## Environment Variables

The repository's `.env.example` defines:

  -----------------------------------------------------------------------
  Variable                Purpose                 Example
  ----------------------- ----------------------- -----------------------
  `PORT`                  Express server port     `5000`

  `DB_HOST`               MySQL host              `localhost`

  `DB_PORT`               MySQL port              `3306`

  `DB_NAME`               Database name           `task_manager_db`

  `DB_USER`               MySQL username          Your local DB user

  `DB_PASSWORD`           MySQL password          Your local DB password

  `JWT_SECRET`            Secret used to sign and A long random secret
                          verify JWTs             

  `JWT_EXPIRES_IN`        Token lifetime          `1d`
  -----------------------------------------------------------------------

## Running the API

Once the server starts, the root health route is:

``` http
GET http://localhost:5000/
```

It returns a simple message indicating that the API is running.

## API Endpoints

Base URL:

``` text
http://localhost:5000
```

### Authentication

Authentication routes are mounted at `/auth`.

  Method   Endpoint           Authentication   Purpose
  -------- ------------------ ---------------- --------------------------
  POST     `/auth/register`   No               Register a user
  POST     `/auth/login`      No               Log in and receive a JWT

#### Register

``` http
POST /auth/register
Content-Type: application/json
```

``` json
{
  "username": "prateek gupta",
  "email": "prateek@example.com",
  "password": "prateek123"
}
```

The controller checks for an existing username or email, hashes the
password with bcrypt, creates the user, and returns the user's public
details (not the password).

#### Login

``` http
POST /auth/login
Content-Type: application/json
```

``` json
{
  "email": "prateek@example.com",
  "password": "prateek123"
}
```

On successful login, the API returns a JWT and basic user details. Use
that token in the `Authorization` header for task routes:

``` http
Authorization: Bearer <JWT_TOKEN>
```

### Tasks

Task routes are mounted at `/tasks`. All task routes are protected by
the authentication middleware.

  -----------------------------------------------------------------------
  Method                  Endpoint                Purpose
  ----------------------- ----------------------- -----------------------
  POST                    `/tasks`                Create a task

  GET                     `/tasks`                Get the authenticated
                                                  user's tasks

  GET                     `/tasks/{id}`           Get one task owned by
                                                  the authenticated user

  PUT                     `/tasks/{id}`           Update one task owned
                                                  by the authenticated
                                                  user

  DELETE                  `/tasks/{id}`           Delete one task owned
                                                  by the authenticated
                                                  user
  -----------------------------------------------------------------------

#### Create a task

``` http
POST /tasks
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json
```

Example body shape:

``` json
{
  "title": "Learn Sequelize",
  "description": "Understand Sequelize associations",
  "priority": "high",
  "dueDate": "2026-12-15",
  "status": "pending"
}
```

The controller obtains `userId` from the verified JWT (`req.user.id`).
The client should not choose the owner ID.

#### Get all tasks

``` http
GET /tasks
Authorization: Bearer <JWT_TOKEN>
```

Optional query parameters:

  -----------------------------------------------------------------------
  Parameter               Allowed values / format Purpose
  ----------------------- ----------------------- -----------------------
  `status`                `pending`, `completed`  Filter by status
                          (model values)          

  `priority`              `low`, `medium`, `high` Filter by priority

  `startDate`             `YYYY-MM-DD`            Include tasks due
                                                  on/after this date

  `endDate`               `YYYY-MM-DD`            Include tasks due
                                                  on/before this date
                                                  (see date-boundary note
                                                  below)

  `sortBy`                `dueDate`, `priority`   Sort field; defaults to
                                                  `dueDate`

  `order`                 `ASC`, `DESC`           Sort direction;
                                                  defaults to `ASC`
  -----------------------------------------------------------------------

Example:

``` http
GET /tasks?status=pending&priority=high&sortBy=dueDate&order=ASC
```

Date-range example:

``` http
GET /tasks?startDate=2026-12-01&endDate=2026-12-31
```

The controller always includes the authenticated user's ID in the query,
so it retrieves only that user's tasks.

#### Get one task

``` http
GET /tasks/1
Authorization: Bearer <JWT_TOKEN>
```

The task is looked up using both the task ID and authenticated user's
ID.

#### Update a task

``` http
PUT /tasks/1
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json
```

The intended update fields are task properties such as title,
description, priority, due date, and status. **Check the implementation
notes below before relying on this endpoint:** the current validator and
controller use different field names and required-field rules.

#### Delete a task

``` http
DELETE /tasks/1
Authorization: Bearer <JWT_TOKEN>
```

The controller checks ownership before deleting the task.

## Filtering and Sorting

The `GET /tasks` endpoint builds a Sequelize `where` condition
dynamically.

-   `priority` and `status` are added only when supplied.
-   `startDate` uses Sequelize's `Op.gte` operator.
-   `endDate` uses Sequelize's `Op.lte` operator.
-   `sortBy` is checked against an allowlist (`dueDate`, `priority`).
-   `order` is checked against `ASC` and `DESC`.
-   The authenticated user's ID is always included.

Example combining all supported parameters:

``` http
GET /tasks?priority=high&status=pending&startDate=2026-12-01&endDate=2026-12-31&sortBy=dueDate&order=ASC
```

## Authentication

The login controller signs a JWT with a payload containing the user's
ID. The task router applies `auth.middleware.js` to all task endpoints.

The middleware:

1.  Reads `Authorization` from the request headers.
2.  Extracts the token after `Bearer`.
3.  Verifies the token using `JWT_SECRET`.
4.  Attaches the decoded payload to `req.user`.
5.  Calls `next()` when verification succeeds.

Task controllers use `req.user.id` to scope database queries to the
authenticated user.

## Database Design

### User

  Column        Description
  ------------- ------------------------------
  `id`          Auto-increment primary key
  `username`    Required and unique
  `email`       Required and unique
  `password`    Required bcrypt hash
  `createdAt`   Sequelize creation timestamp
  `updatedAt`   Sequelize update timestamp

### Task

  Column          Description
  --------------- --------------------------------------
  `id`            Auto-increment primary key
  `title`         Required task title
  `description`   Optional task description
  `priority`      `low`, `medium`, or `high`
  `dueDate`       Required date/time
  `status`        Model enum: `pending` or `completed`
  `userId`        Foreign key referencing `User.id`
  `createdAt`     Sequelize creation timestamp
  `updatedAt`     Sequelize update timestamp

### Relationship

One user can own many tasks:

``` text
User (1) -------- (many) Task
```

The association is defined in `models/index.js` using
`User.hasMany(Task)` and `Task.belongsTo(User)`.

## API Documentation

Swagger UI is mounted at:

``` text
http://localhost:5000/api-docs
```

The OpenAPI configuration is in `config/swagger.js`. The JSDoc endpoint
definitions are kept separately under:

-   `docs/user/`: registration and login.
-   `docs/task/`: create, list, retrieve, update, and delete task
    endpoints.

The specification declares HTTP Bearer authentication with JWT.
Protected task endpoints can be tested in Swagger UI using the
**Authorize** control.

## Validation and Error Handling

Joi schemas are defined in `validators/`. The reusable
`validator.middleware.js` receives a schema, validates `req.body`,
replaces it with Joi's validated `value`, and calls `next()`.

`error.middleware.js` handles errors forwarded with `next(error)` and
returns a JSON error response.

Common status codes used by the application include:

  Code   Meaning
  ------ --------------------------------------------------------
  200    Successful request
  201    Resource created
  400    Validation or request error
  401    Missing, invalid, or expired JWT / invalid credentials
  404    Task not found for the authenticated user
  409    Duplicate username or email
  500    Unexpected server error

## Author

**Prateek Raj Gupta**

-   GitLab: [RajPrateekGupta](https://gitlab.com/RajPrateekGupta)