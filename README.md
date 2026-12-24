# HRMS Platform

Welcome to the Human Resource Management System (HRMS) Platform documentation. This comprehensive system is designed to streamline HR processes for startups and small businesses, with the potential to scale for larger organizations.

## Table of Contents

1. [Project Overview](#project-overview)
2. [Architecture](#architecture)
3. [API Documentation](#api-documentation)
4. [Development Guides](#development-guides)
5. [Getting Started](#getting-started)
6. [Contributing](#contributing)
7. [Support](#support)
8. [License](#license)

## Project Overview

The HRMS Platform is a personal project aimed at creating a modular monolith application to handle various aspects of human resource management, including:

- Employee management
- Time and attendance tracking
- Payroll processing
- Performance management
- Recruitment and onboarding
- Learning and development
- Compliance management
- Reporting and analytics

Our system is built with scalability in mind, supporting multi-tenant deployments and offering a path to future microservices architecture.

## Architecture

Detailed architecture documentation can be found in the following files:

- [Overall System Architecture](docs/architecture/overall-system-architecture.md)
- [Data Flow Diagrams](docs/architecture/data-flow-diagrams.md)
- [Database Schemas](docs/architecture/database-schemas.md)
- [Security Architecture](docs/architecture/security-architecture.md)

## API Documentation

Our API is RESTful and uses JSON for request and response payloads. Comprehensive API documentation is available:

- [API Documentation Overview](docs/api/api-overview.md)
- [Authentication Service](docs/api/auth-service.md)
- [Employee Service](docs/api/employee-service.md)
- [Attendance Service](docs/api/attendance-service.md)

## Development Guides

To maintain consistency and quality in our development process, please refer to the following guides:

- [Setup Guide](docs/development-guides/setup-guide.md)
- [Coding Standards](docs/development-guides/coding-standards.md)
- [Testing Guidelines](docs/development-guides/testing-guidelines.md)
- [CI/CD Workflow](docs/development-guides/ci-cd-workflow.md)
- [Troubleshooting](docs/development-guides/troubleshooting.md)

## Getting Started

To set up the HRMS Platform for development:

1. Clone the repository:

   ```
   git clone https://github.com/Techwens/hrms_api_v2.git
   cd hrms_api_v2
   ```

2. Install dependencies:

   ```
   npm install
   ```

3. Set up environment variables:

   ```
   cp .env.example .env
   ```

   Edit the `.env` file with your local configuration.

4. Run database migrations:

   ```
   npm run db:migrate
   ```

5. Start the development server:
   ```
   npm run dev
   ```

For more detailed instructions, please refer to the [Setup Guide](docs/development-guides/setup-guide.md).

## Contributing

As this is a personal project, contributions are not currently being accepted. However, feedback and suggestions are always welcome. Please feel free to open an issue for any ideas or improvements you'd like to share.

## Support

If you have any questions or need clarification about any part of this project, please:

1. Check the [Troubleshooting Guide](docs/development-guides/troubleshooting.md)
2. Search for existing issues on the [Issue Tracker](https://github.com/Techwens/hrms_api_v2/issues)
3. If your question isn't addressed, feel free to open a new issue with a clear description of your query

## License

The HRMS Platform is a personal project and is not open for use, modification, or distribution without explicit permission. All rights reserved.
