# Todo Full-Stack Web Application Constitution

## Core Principles

### I. Spec-Driven Development
All implementations must be based on formal specifications using Claude Code and Spec-Kit Plus. No manual coding is allowed; all development follows the Write spec → Generate plan → Break into tasks → Implement workflow.

### II. RESTful Standards Compliance
Strict adherence to HTTP methods and status codes for all API endpoints. All endpoints must follow RESTful conventions with proper GET, POST, PUT, DELETE, and PATCH operations implemented consistently.

### III. Type Safety Through SQLModel
Full use of SQLModel for unified Schema/ORM definitions across all database interactions. All data models must be strongly typed with proper validation and relationship mapping.

### IV. Security-First Architecture
Authentication and authorization must be implemented using Better Auth with JWT tokens. All API endpoints require valid JWT tokens and enforce user isolation through {user_id} path parameters.

### V. Full-Stack Integration
Seamless integration between Next.js frontend and FastAPI backend with consistent data flow. All API calls must include proper JWT token headers and handle authentication errors gracefully.

### VI. Multi-Tenancy by Design
Every API endpoint must include {user_id} in the path to ensure proper user data isolation. All database queries must be filtered by the authenticated user's ID to prevent unauthorized data access.

## Technology Stack Requirements

- Frontend: Next.js 16+ (App Router) with responsive design
- Backend: Python FastAPI with async support
- ORM: SQLModel with Neon Serverless PostgreSQL
- Authentication: Better Auth with JWT integration
- Database: Neon Serverless PostgreSQL with environment variable connections
- API: RESTful endpoints with proper error handling and documentation

## Development Workflow

- All endpoints must include {user_id} in the path for user isolation
- Response format: JSON only for all API communications
- Environment variables: NEON_DATABASE_URL for database connection, BETTER_AUTH_SECRET for JWT signing
- API endpoints must implement: GET /api/{user_id}/tasks, POST /api/{user_id}/tasks, GET /api/{user_id}/tasks/{id}, PUT /api/{user_id}/tasks/{id}, DELETE /api/{user_id}/tasks/{id}, PATCH /api/{user_id}/tasks/{id}/complete
- All endpoints must require valid JWT tokens and return 401 Unauthorized for invalid requests

## Governance

All implementations must follow the Agentic Dev Stack workflow and achieve zero manual code edits. All changes must be agent-generated via Claude Code. Code quality must maintain PEP 8 compliance with descriptive docstrings. Auto-generated OpenAPI documentation must be fully annotated for all endpoints.

**Version**: 1.0.0 | **Ratified**: 2026-01-09 | **Last Amended**: 2026-01-09
