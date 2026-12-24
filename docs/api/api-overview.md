# HRMS API Overview

Welcome to the HRMS (Human Resource Management System) API documentation. This API allows developers to integrate HRMS functionality into their applications, enabling seamless access to HR data and processes.

## Table of Contents

1. [Introduction](#introduction)
2. [API Design Principles](#api-design-principles)
3. [Authentication](#authentication)
4. [Base URL](#base-url)
5. [API Versioning](#api-versioning)
6. [Request/Response Format](#requestresponse-format)
7. [Error Handling](#error-handling)
8. [Rate Limiting](#rate-limiting)
9. [Pagination](#pagination)
10. [Filtering and Sorting](#filtering-and-sorting)
11. [API Services](#api-services)
12. [Webhooks](#webhooks)
13. [API Changelog](#api-changelog)
14. [Support](#support)

## Introduction

The HRMS API is designed to provide comprehensive access to HR functionalities, including employee management, attendance tracking, payroll processing, and more. It's built with RESTful principles and uses JSON for data exchange.

## API Design Principles

Our API adheres to the following design principles:

- RESTful: Uses standard HTTP methods and follows REST architectural style
- Stateless: Each request contains all necessary information
- Secure: Implements robust authentication and authorization
- Scalable: Designed to handle high volume of requests efficiently
- Versioned: Ensures backward compatibility through API versioning

## Authentication

The API uses JWT (JSON Web Tokens) for authentication. Include the JWT in the Authorization header of each request:

```
Authorization: Bearer <your_jwt_token>
```

For more details on obtaining and using JWT tokens, refer to the [Authentication Service Documentation](./auth-service.md).

## Base URL

All API requests should be made to:

```
https://api.hrmsplatform.com/v1
```

## API Versioning

We use URL versioning to ensure backward compatibility. The current version is `v1`. When we release a new version with breaking changes, we'll increment this version number.

## Request/Response Format

All requests and responses are in JSON format. Ensure you set the `Content-Type` header to `application/json` in your requests.

## Error Handling

The API uses standard HTTP status codes and returns error messages in JSON format:

```json
{
  "error": {
    "code": "RESOURCE_NOT_FOUND",
    "message": "The requested resource could not be found"
  }
}
```

Common error codes include:

- 400 Bad Request
- 401 Unauthorized
- 403 Forbidden
- 404 Not Found
- 429 Too Many Requests
- 500 Internal Server Error

## Rate Limiting

To ensure fair usage, API requests are rate-limited to 1000 requests per hour per API key. Rate limit information is included in the response headers:

```
X-RateLimit-Limit: 1000
X-RateLimit-Remaining: 999
X-RateLimit-Reset: 1620000000
```

## Pagination

List endpoints support pagination using `limit` and `offset` query parameters:

```
GET /employees?limit=20&offset=40
```

The response will include pagination metadata:

```json
{
  "data": [...],
  "pagination": {
    "total": 100,
    "limit": 20,
    "offset": 40,
    "next": "/v1/employees?limit=20&offset=60",
    "previous": "/v1/employees?limit=20&offset=20"
  }
}
```

## Filtering and Sorting

Many endpoints support filtering and sorting using query parameters:

```
GET /employees?department=IT&sort=lastName
```

Refer to individual endpoint documentation for specific filtering and sorting options.

## API Services

The HRMS API is divided into the following main services:

1. [Authentication Service](./auth-service.md)
2. [Employee Service](./employee-service.md)
3. [Attendance Service](./attendance-service.md)
4. [Payroll Service](./payroll-service.md)
5. [Performance Service](./performance-service.md)
6. [Recruitment Service](./recruitment-service.md)
7. [Training Service](./training-service.md)
8. [Compliance Service](./compliance-service.md)

Each service has its own dedicated documentation detailing the available endpoints, request/response formats, and examples.

## Webhooks

The HRMS API supports webhooks for real-time notifications of certain events. To set up webhooks, use the Webhook Management endpoints in the respective services.

## API Changelog

We maintain a changelog to keep track of API changes and new features. Please refer to the [API Changelog](./api-changelog.md) for details.

## Support

For API support or to report issues, please open a ticket on our [GitHub Issues](https://github.com/Techwens/hrms_api_v2/issues) page. For general inquiries, you can contact us at api-support@hrmsplatform.com.

Remember to check our [Troubleshooting Guide](../development-guides/troubleshooting.md) for solutions to common problems.

---

This overview provides a starting point for working with the HRMS API. For detailed information about specific endpoints and services, please refer to the individual service documentation linked above.
