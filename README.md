# Syncra — Task Management Platform

A full-stack task management application built with **React**, **Node.js/Express**, and **PostgreSQL**. Syncra enables teams to organize projects, assign tasks, and track progress with role-based access control for Admins and Members.

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
  - [1. Clone the repository](#1-clone-the-repository)
  - [2. Server setup](#2-server-setup)
  - [3. Client setup](#3-client-setup)
- [Environment Variables](#environment-variables)
- [Database Schema](#database-schema)
- [API Reference](#api-reference)
- [Seed Data](#seed-data)
- [Available Scripts](#available-scripts)

---

## Features

- **Authentication** — Register, login, and JWT-based session management.
- **Role-Based Access Control** — Two roles: `ADMIN` (full CRUD) and `MEMBER` (view + update assigned tasks).
- **Project Management** — Create, view, edit, and delete projects (Admin only).
- **Task Management** — Create and assign tasks with status tracking (`Pending`, `In Progress`, `Completed`) and priority levels (`Low`, `Medium`, `High`, `Urgent`).
- **Dashboard** — Overview of project/task statistics with real-time data.
- **Member Management** — Admin panel to manage team members.
- **Responsive UI** — Works across desktop and mobile viewports.

---

## Tech Stack

### Frontend

| Technology          | Purpose                        |
| ------------------- | ------------------------------ |
| React 19            | UI library                     |
| TypeScript           | Type safety                    |
| Vite                | Build tool & dev server        |
| TailwindCSS 4       | Utility-first styling          |
| React Router 7      | Client-side routing            |
| TanStack React Query | Server-state management        |
| Axios               | HTTP client                    |
| Lucide React        | Icon library                   |
| dnd-kit             | Drag-and-drop interactions     |
| date-fns            | Date formatting                |

### Backend

| Technology       | Purpose                     |
| ---------------- | --------------------------- |
| Node.js          | Runtime                     |
| Express 4        | HTTP framework              |
| TypeScript       | Type safety                 |
| Prisma 6         | ORM & database migrations   |
| PostgreSQL       | Relational database         |
| JSON Web Tokens  | Authentication              |
| bcryptjs         | Password hashing            |

---

## Project Structure

```
├── client/                    # React frontend
│   ├── src/
│   │   ├── api/               # Axios API service modules
│   │   │   ├── auth.api.ts
│   │   │   ├── axios.ts       # Axios instance with interceptors
│   │   │   ├── projects.api.ts
│   │   │   ├── tasks.api.ts
│   │   │   └── users.api.ts
│   │   ├── components/
│   │   │   ├── layout/        # App shell & navigation
│   │   │   └── shared/        # Reusable UI components
│   │   ├── context/
│   │   │   └── AuthContext.tsx # Auth state provider
│   │   ├── hooks/             # Custom React Query hooks
│   │   │   ├── useMembers.ts
│   │   │   ├── useProjects.ts
│   │   │   └── useTasks.ts
│   │   ├── pages/             # Route-level page components
│   │   │   ├── DashboardPage.tsx
│   │   │   ├── LoginPage.tsx
│   │   │   ├── SignupPage.tsx
│   │   │   ├── ProjectsPage.tsx
│   │   │   ├── ProjectDetailPage.tsx
│   │   │   ├── TasksPage.tsx
│   │   │   ├── TaskDetailPage.tsx
│   │   │   ├── MembersPage.tsx
│   │   │   └── SettingsPage.tsx
│   │   ├── types/             # TypeScript type definitions
│   │   ├── lib/               # Utility functions
│   │   ├── App.tsx            # Root component with routing
│   │   ├── main.tsx           # Entry point
│   │   └── index.css          # Global styles
│   ├── vite.config.ts
│   ├── tsconfig.json
│   └── package.json
│
├── server/                    # Express backend
│   ├── src/
│   │   ├── config/
│   │   │   ├── env.ts         # Environment variable loader
│   │   │   └── prisma.ts      # Prisma client instance
│   │   ├── features/
│   │   │   ├── auth/          # Register, login, session
│   │   │   ├── projects/      # Project CRUD
│   │   │   ├── tasks/         # Task CRUD
│   │   │   └── users/         # User management (Admin)
│   │   ├── middlewares/
│   │   │   ├── auth.middleware.ts   # JWT verification
│   │   │   ├── role.middleware.ts   # Role guard
│   │   │   └── error.middleware.ts  # Global error handler
│   │   ├── utils/
│   │   ├── app.ts             # Express app configuration
│   │   └── server.ts          # Server bootstrap
│   ├── prisma/
│   │   ├── schema.prisma      # Database schema
│   │   ├── seed.ts            # Seed script
│   │   └── migrations/        # Migration history
│   ├── tsconfig.json
│   └── package.json
│
└── README.md
```

---

## Prerequisites

- **Node.js** ≥ 18
- **npm** ≥ 9
- **PostgreSQL** database (local or hosted, e.g. [Neon](https://neon.tech), [Supabase](https://supabase.com))

---

## Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
cd Assignment
```

### 2. Server setup

```bash
cd server
npm install
```

Create a `.env` file in the `server/` directory (see [Environment Variables](#environment-variables)), then run:

```bash
# Generate Prisma client
npm run prisma:generate

# Run database migrations
npm run prisma:migrate

# (Optional) Seed the database with sample data
npm run prisma:seed

# Start the dev server
npm run dev
```

The API server will start on **http://localhost:5000**.

### 3. Client setup

```bash
cd client
npm install
```

Create a `.env` file in the `client/` directory:

```env
VITE_API_URL=http://localhost:5000
```

Then start the dev server:

```bash
npm run dev
```

The frontend will be available at **http://localhost:5173**.

---

## Environment Variables

### Server (`server/.env`)

| Variable       | Description                   | Default                  |
| -------------- | ----------------------------- | ------------------------ |
| `DATABASE_URL` | PostgreSQL connection string  | —                        |
| `JWT_SECRET`   | Secret key for JWT signing    | `fallback-secret`        |
| `JWT_EXPIRES_IN` | Token expiration duration   | `7d`                     |
| `PORT`         | Server port                   | `5000`                   |
| `CLIENT_URL`   | Frontend origin (for CORS)    | `http://localhost:5173`  |

### Client (`client/.env`)

| Variable       | Description           | Default                  |
| -------------- | --------------------- | ------------------------ |
| `VITE_API_URL` | Backend API base URL  | `http://localhost:5000`  |

---

## Database Schema

The application uses three core models:

### User
| Field      | Type     | Notes                        |
| ---------- | -------- | ---------------------------- |
| id         | String   | CUID, primary key            |
| name       | String   |                              |
| email      | String   | Unique                       |
| password   | String   | Hashed with bcrypt           |
| role       | Enum     | `ADMIN` or `MEMBER`          |
| createdAt  | DateTime | Auto-generated               |
| updatedAt  | DateTime | Auto-updated                 |

### Project
| Field       | Type     | Notes                       |
| ----------- | -------- | --------------------------- |
| id          | String   | CUID, primary key           |
| title       | String   |                             |
| description | String?  | Optional                    |
| createdById | String   | FK → User                   |
| createdAt   | DateTime | Auto-generated              |
| updatedAt   | DateTime | Auto-updated                |

### Task
| Field        | Type       | Notes                                      |
| ------------ | ---------- | ------------------------------------------ |
| id           | String     | CUID, primary key                          |
| title        | String     |                                            |
| description  | String?    | Optional                                   |
| status       | Enum       | `PENDING`, `IN_PROGRESS`, `COMPLETED`      |
| priority     | Enum       | `LOW`, `MEDIUM`, `HIGH`, `URGENT`          |
| dueDate      | DateTime?  | Optional                                   |
| assignedToId | String?    | FK → User (optional)                       |
| projectId    | String     | FK → Project (cascade delete)              |
| createdAt    | DateTime   | Auto-generated                             |
| updatedAt    | DateTime   | Auto-updated                               |

---

## API Reference

All endpoints are prefixed with `/api`. Protected routes require a `Bearer` token in the `Authorization` header.

### Authentication

| Method | Endpoint         | Auth | Description              |
| ------ | ---------------- | ---- | ------------------------ |
| POST   | `/api/auth/register` | No   | Register a new user      |
| POST   | `/api/auth/login`    | No   | Login & receive JWT      |
| GET    | `/api/auth/me`       | Yes  | Get current user profile |

### Projects

| Method | Endpoint             | Auth  | Role  | Description          |
| ------ | -------------------- | ----- | ----- | -------------------- |
| GET    | `/api/projects`      | Yes   | Any   | List all projects    |
| GET    | `/api/projects/:id`  | Yes   | Any   | Get project by ID    |
| POST   | `/api/projects`      | Yes   | Admin | Create a project     |
| PUT    | `/api/projects/:id`  | Yes   | Admin | Update a project     |
| DELETE | `/api/projects/:id`  | Yes   | Admin | Delete a project     |

### Tasks

| Method | Endpoint          | Auth  | Role  | Description          |
| ------ | ----------------- | ----- | ----- | -------------------- |
| GET    | `/api/tasks`      | Yes   | Any   | List all tasks       |
| GET    | `/api/tasks/:id`  | Yes   | Any   | Get task by ID       |
| POST   | `/api/tasks`      | Yes   | Admin | Create a task        |
| PUT    | `/api/tasks/:id`  | Yes   | Any   | Update a task        |
| DELETE | `/api/tasks/:id`  | Yes   | Admin | Delete a task        |

### Users (Admin only)

| Method | Endpoint          | Auth  | Role  | Description          |
| ------ | ----------------- | ----- | ----- | -------------------- |
| GET    | `/api/users`      | Yes   | Admin | List all users       |
| GET    | `/api/users/:id`  | Yes   | Admin | Get user by ID       |
| PUT    | `/api/users/:id`  | Yes   | Admin | Update a user        |
| DELETE | `/api/users/:id`  | Yes   | Admin | Delete a user        |

### Health Check

| Method | Endpoint       | Auth | Description            |
| ------ | -------------- | ---- | ---------------------- |
| GET    | `/api/health`  | No   | API status check       |

---

## Seed Data

Running `npm run prisma:seed` populates the database with sample data:

| Role   | Email                  | Password     |
| ------ | ---------------------- | ------------ |
| Admin  | `admin@flowbit.com`    | `admin123`   |
| Member | `alice@flowbit.com`    | `member123`  |
| Member | `bob@flowbit.com`      | `member123`  |
| Member | `charlie@flowbit.com`  | `member123`  |

The seed also creates 3 sample projects and 10 tasks across various statuses and priorities.

---

## Available Scripts

### Server

| Command                  | Description                              |
| ------------------------ | ---------------------------------------- |
| `npm run dev`            | Start dev server with hot-reload         |
| `npm run build`          | Compile TypeScript to `dist/`            |
| `npm start`              | Run compiled production server           |
| `npm run prisma:generate`| Generate Prisma client                   |
| `npm run prisma:migrate` | Run database migrations                  |
| `npm run prisma:studio`  | Open Prisma Studio (database GUI)        |
| `npm run prisma:seed`    | Seed the database                        |

### Client

| Command           | Description                           |
| ----------------- | ------------------------------------- |
| `npm run dev`     | Start Vite dev server on port 5173    |
| `npm run build`   | Type-check & build for production     |
| `npm run preview` | Preview production build locally      |
