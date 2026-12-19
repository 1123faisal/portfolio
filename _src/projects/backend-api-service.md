# Backend API Service — Node.js / NestJS

> **Type:** Backend Service & REST API &nbsp;|&nbsp; **Status:** In progress — content to be filled in  \n> **Tech:** Node.js · NestJS · MongoDB · Docker · CI/CD

---

## Overview

<!-- Describe the service: what it does, who uses it, and why it exists. -->

This case study covers a backend service built with Node.js and NestJS. It exposes a REST API, persists data in MongoDB, and runs in containers behind a CI/CD pipeline.

---

## The Problem

<!-- What problem does this service solve? What was slow, manual, or missing before? -->

- [ ] Describe the problem here.
- [ ] Add the business context and the pain points.

---

## API Design

### Base URL

`https://api.example.com/v1`

### Authentication

- Scheme: Bearer token (JWT)
- Token expiry: 1 hour; refresh token: 7 days

### Endpoints

| Method | Path | Description | Auth |
|--------|------|-------------|------|
| `GET` | `/health` | Health check | Public |
| `POST` | `/auth/login` | Issue access + refresh tokens | Public |
| `POST` | `/auth/refresh` | Rotate refresh token | Public |
| `GET` | `/users/:id` | Get a user profile | Bearer |
| `POST` | `/users` | Create a user | Bearer (admin) |
| `GET` | `/items` | List items (paginated) | Bearer |
| `POST` | `/items` | Create an item | Bearer |
| `GET` | `/items/:id` | Get one item | Bearer |
| `PUT` | `/items/:id` | Update an item | Bearer (owner/admin) |
| `DELETE` | `/items/:id` | Delete an item | Bearer (admin) |

### Pagination & Filtering

- Query params: `page`, `limit`, `sort`, `q`
- Default page size: 20; max: 100
- Responses include `total`, `page`, `limit`, and `data`

### Error Format

```json
{
  "statusCode": 400,
  "message": ["field is required"],
  "error": "Bad Request"
}
```

---

## Data Model

### User

| Field | Type | Notes |
|-------|------|-------|
| `_id` | ObjectId | Primary key |
| `email` | string | Unique, indexed |
| `passwordHash` | string | bcrypt, cost 12 |
| `role` | enum | `user`, `admin` |
| `createdAt` | Date | |
| `updatedAt` | Date | |

### Item

| Field | Type | Notes |
|-------|------|-------|
| `_id` | ObjectId | Primary key |
| `ownerId` | ObjectId | Ref: User |
| `title` | string | Required, max 120 chars |
| `status` | enum | `draft`, `active`, `archived` |
| `createdAt` | Date | |
| `updatedAt` | Date | |

Indexes: `email` (unique), `ownerId`, `status`.

---

## Architecture

- **Framework:** NestJS (modular, dependency-injected)
- **Database:** MongoDB via Mongoose
- **Auth:** JWT access + refresh tokens, role guards
- **Validation:** class-validator + DTOs on every route
- **Logging:** structured JSON logs (pino)
- **Rate limiting:** per-IP on auth routes

### Request Flow

1. Client sends request with Bearer token.
2. Auth guard validates the JWT and loads the user.
3. Role guard checks permissions.
4. Validation pipe checks the DTO.
5. Service runs business logic and talks to MongoDB.
6. Response is serialised and returned.

---

## Deployment

### Container

- Base image: `node:20-alpine`
- Multi-stage build: install deps, build, then copy to a slim runtime image
- Final image size target: under 200 MB

### CI/CD

1. Push to `main` triggers the pipeline.
2. Run lint and unit tests.
3. Build the Docker image.
4. Push the image to the registry.
5. Deploy to the server via SSH or a container platform.
6. Run smoke tests against `/health`.

### Environment Variables

| Variable | Purpose |
|----------|---------|
| `NODE_ENV` | `production` |
| `PORT` | HTTP port (default 3000) |
| `MONGODB_URI` | MongoDB connection string |
| `JWT_SECRET` | Access token signing key |
| `JWT_REFRESH_SECRET` | Refresh token signing key |
| `LOG_LEVEL` | `info` |

### Observability

- `/health` endpoint for load balancer checks
- Structured logs shipped to the host
- Error tracking via Sentry (or similar)

---

## My Role & Contributions

- [ ] Describe your role here.
- [ ] List the key contributions (modules built, endpoints, deploy setup, etc.).

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| **Runtime** | Node.js 20 |
| **Framework** | NestJS |
| **Database** | MongoDB + Mongoose |
| **Auth** | JWT (access + refresh) |
| **Validation** | class-validator |
| **Container** | Docker (multi-stage) |
| **CI/CD** | GitHub Actions (or similar) |
| **Logging** | pino |
| **Hosting** | VPS / container platform |

---

## Outcomes

- [ ] Add outcomes: latency, throughput, uptime, or developer-experience gains.
- [ ] Add lessons learned.

---

*This case study is a work in progress. Details will be filled in with real project data.*