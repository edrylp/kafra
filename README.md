# Kafra

A job application tracker for logging where you applied, how you applied and what happened next.

## Features

- Log in with JWT authentication
- Add, view, edit and delete job applications
- Search and filter by status
- Dashboard with totals, status counts, response rate and results by source

## Tracked fields

Company name, position, status, date applied, source, job posting link, cover letter (yes or no), application method.

## Tech stack

| Part     | Tools                                          |
| -------- | ---------------------------------------------- |
| Frontend | React, React Router, Tailwind CSS, React Icons |
| Backend  | Node.js, Express 5, JWT, bcrypt                |
| Database | MongoDB                                        |

## Project structure

```
kafra/
├── client/   # React app (pages, components, api, utils)
└── server/   # Express API (routes, controllers, models, middleware)
```

The frontend only talks to the backend API. Only the backend accesses the database.

## Getting started

Requirements: Node.js, npm, and a MongoDB database (local or Atlas).

```bash
git clone https://github.com/edrylp/kafra.git
cd kafra
```

**Backend**

```bash
cd server
npm install
cp .env.example .env   # then fill in the values
npm run seed           # create a user account
npm run dev
```

**Frontend**

```bash
cd client
npm install
cp .env.example .env   # then fill in the values
npm run dev
```

### Environment variables

| File          | Variable       | Purpose                      |
| ------------- | -------------- | ---------------------------- |
| `server/.env` | `PORT`         | API port                     |
| `server/.env` | `MONGODB_URI`  | MongoDB connection string    |
| `server/.env` | `JWT_SECRET`   | secret for signing tokens    |
| `server/.env` | `CLIENT_URL`   | frontend URL allowed by CORS |
| `client/.env` | `VITE_API_URL` | backend API URL              |

## API

| Method | Endpoint                | Purpose                    |
| ------ | ----------------------- | -------------------------- |
| POST   | `/api/auth/login`       | log in and receive a token |
| GET    | `/api/applications`     | list your applications     |
| POST   | `/api/applications`     | create an application      |
| GET    | `/api/applications/:id` | get one application        |
| PATCH  | `/api/applications/:id` | update an application      |
| DELETE | `/api/applications/:id` | delete an application      |

