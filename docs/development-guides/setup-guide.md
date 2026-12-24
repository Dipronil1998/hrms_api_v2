# HRMS Project Setup Guide

## Prerequisites

Before you begin, ensure you have the following installed on your system:

- Node.js (v18.x or later)
- npm (v6.x or later)
- Git
- Docker and Docker Compose
- PostgreSQL (if not using Docker)

## Getting Started

1. Clone the repository:

   ```
   git clone https://github.com/Techwens/hrms_api_v2
   cd hrms_api_v2
   ```

2. Install dependencies:

   ```
   npm install
   ```

3. Set up environment variables:

   - Copy `.env.example` to `.env`
   - Update the values in `.env` with your local configuration

4. Set up the database:

   - If using Docker:
     ```
     docker-compose up -d postgres
     ```
   - If using local PostgreSQL, create a new database for the project

5. Run database migrations:

   ```
   npm run db:migrate
   ```

6. (Optional) Seed the database with sample data:

   ```
   npm run db:seed
   ```

7. Start the development server:
   ```
   npm run dev
   ```

The server should now be running at `http://localhost:3000`.

## Running Tests

- Run unit tests:

  ```
  npm run test:unit
  ```

- Run integration tests:

  ```
  npm run test:integration
  ```

- Run all tests:
  ```
  npm test
  ```

## Building for Production

To build the project for production:

```
npm run build
```

This will create a `dist/` directory with the compiled code.

## Additional Resources

- [Coding Standards](./coding-standards.md)
- [Testing Guidelines](./testing-guidelines.md)
- [CI/CD Workflow](./ci-cd-workflow.md)
- [Troubleshooting](./troubleshooting.md)

If you encounter any issues during setup, please refer to the [Troubleshooting](./troubleshooting.md) guide or contact the development team.
