# HRMS Swagger Configuration and Usage Guide

## Overview

This guide outlines the Swagger setup for our HRMS (Human Resource Management System) project. We use swagger-autogen to automatically generate Swagger documentation from our code comments.

## Setup

1. Install required packages:

```bash
npm install --save-dev swagger-autogen swagger-ui-express
```

2. Create a `swagger` folder in your project root:

```
hrms-platform/
├── swagger/
│   ├── swagger.js
│   └── swagger-output.json (will be generated)
```

3. Create `swagger/swagger.js`:

```javascript
const swaggerAutogen = require('swagger-autogen')();

const doc = {
  info: {
    title: 'HRMS API',
    description: 'API for Human Resource Management System',
    version: '1.0.0',
  },
  host: 'localhost:3000',
  basePath: '/',
  schemes: ['http'],
  securityDefinitions: {
    bearerAuth: {
      type: 'http',
      scheme: 'bearer',
      bearerFormat: 'JWT',
    },
  },
  definitions: {
    Employee: {
      id: 'string',
      firstName: 'string',
      lastName: 'string',
      email: 'string',
      position: 'string',
    },
    NewEmployee: {
      firstName: 'string',
      lastName: 'string',
      email: 'string',
      position: 'string',
    },
  },
};

const outputFile = './swagger/swagger-output.json';
const endpointsFiles = ['./src/app.js'];

swaggerAutogen(outputFile, endpointsFiles, doc);
```

4. Update `package.json` scripts:

```json
"scripts": {
  "start": "node src/app.js",
  "dev": "nodemon src/app.js",
  "swagger-autogen": "node ./swagger/swagger.js"
}
```

5. Update `src/app.js` to use Swagger UI:

```javascript
const express = require('express');
const swaggerUi = require('swagger-ui-express');
const swaggerFile = require('../swagger/swagger-output.json');

const app = express();

// ... other middleware

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerFile));

// ... routes and other configurations

module.exports = app;
```

## Usage

### Documenting Routes

Use swagger-autogen comments to document your routes. Example in `src/modules/employee/employee.routes.js`:

```javascript
const express = require('express');
const router = express.Router();
const employeeController = require('./controllers/employeeController');

// @desc    Get all employees
// @route   GET /api/employees
// @access  Private
router.get('/', (req, res) => {
  /* 
    #swagger.tags = ['Employees']
    #swagger.summary = 'Get all employees'
    #swagger.security = [{
      "bearerAuth": []
    }]
    #swagger.responses[200] = {
      description: 'List of employees',
      schema: { 
        type: 'array',
        items: { $ref: '#/definitions/Employee' }
      }
    }
  */
  employeeController.getAllEmployees(req, res);
});

// @desc    Create a new employee
// @route   POST /api/employees
// @access  Private
router.post('/', (req, res) => {
  /* 
    #swagger.tags = ['Employees']
    #swagger.summary = 'Create a new employee'
    #swagger.security = [{
      "bearerAuth": []
    }]
    #swagger.parameters['obj'] = {
      in: 'body',
      description: 'Employee information',
      required: true,
      schema: { $ref: '#/definitions/NewEmployee' }
    }
    #swagger.responses[201] = {
      description: 'Created employee',
      schema: { $ref: '#/definitions/Employee' }
    }
  */
  employeeController.createEmployee(req, res);
});

module.exports = router;
```

### Generating Documentation

Run the following command to generate or update the Swagger documentation:

```bash
npm run swagger-autogen
```

This will create or update the `swagger/swagger-output.json` file.

### Viewing Documentation

Start your server and navigate to `http://localhost:3000/api-docs` in your browser to view the Swagger UI.

## Best Practices

1. **Consistent Tagging**: Use consistent tags for grouping related endpoints (e.g., 'Employees', 'Auth', 'Tenants').

2. **Security**: Always specify the security requirements for protected routes using `#swagger.security`.

3. **Request Body**: For POST and PUT requests, always document the request body using `#swagger.parameters['obj']`.

4. **Responses**: Document all possible response codes and their corresponding schemas.

5. **Schemas**: Define reusable schemas in the `definitions` section of `swagger.js` and reference them in your route documentation.

6. **Descriptions**: Provide clear and concise descriptions for all endpoints, parameters, and schemas.

7. **Updates**: Re-run the swagger-autogen script after making changes to your API endpoints.

## Troubleshooting

- If your documentation isn't updating, ensure you're running the swagger-autogen script after making changes.
- Check that all your route files are correctly included in the `endpointsFiles` array in `swagger.js`.
- Verify that your Swagger comments are correctly formatted and placed immediately before the route handler.

## Further Resources

- [Swagger-autogen Documentation](https://github.com/davibaltar/swagger-autogen#readme)
- [OpenAPI Specification](https://swagger.io/specification/)
- [Swagger UI Express](https://github.com/scottie1984/swagger-ui-express)
