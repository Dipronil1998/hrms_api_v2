const swaggerJsdoc = require('swagger-jsdoc');
const path = require('path');
const authSwagger = require('../app/modules/auth/swagger');
const departmentSwagger = require('../app/modules/department/swagger');
const designationSwagger = require('../app/modules/designation/swagger');
const allowanceSwagger = require('../app/modules/allowance/swagger');
const holidaySwagger = require('../app/modules/holiday/swagger');
const organizationSwagger = require('../app/modules/organization/swagger');
const commonSwagger = require('../app/modules/common/swagger');
const gratuitySwagger = require('../app/modules/gratuity/swagger');
const organizationStatutorySwagger = require('../app/modules/organization-statutory/swagger');
const employeeSwagger = require('../app/modules/employee/swagger');
const adminSwagger = require('../app/modules/admin/swagger')

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'HRMS API',
      version: '1.0.0',
      description: 'API documentation for the HRMS system',
    },
    servers: [
      {
        url: 'http://localhost:8899/v1',
        description: 'Local server',
      },
      {
        url: 'https://api-dev.nouee.com/v1',
        description: 'Development server',
      },
      // {
      //   url: 'http://localhost:8899/v1',
      //   description: 'Production server',
      // },
    ],
    tags: [
      {
        name: 'Auth',
        description: 'Authentication and user management',
      },
      {
        name: 'Department',
        description: 'Department Module',
      },
      {
        name: 'Allowance',
        description: 'Allowance Module',
      },
      {
        name: 'Designation',
        description: 'Designation Module',
      },
      {
        name: 'Holiday',
        description: 'Holiday Module',
      },
      {
        name: 'Organization',
        description: 'Organization Module',
      },
      {
        name: 'Common',
        description: 'Common Module',
      },
      {
        name: 'Gratuity',
        description: 'Gratuity Module',
      },
      {
        name: 'Stratutory',
        description: 'organizationStatutorySwagger Module',
      },
      {
        name: 'Employee',
        description: 'Employee Module',
      },
      {
        name:'Admin',
        description:"Admin Setting",
      },
      // Add tags for other modules here
    ],
    components: {
      schemas: {
        ...departmentSwagger.definitions,
        ...designationSwagger.definitions,
        ...allowanceSwagger.definitions,
        ...authSwagger.definitions,
        ...holidaySwagger.definitions,
        ...organizationSwagger.definitions,
        ...commonSwagger.definitions,
        ...gratuitySwagger.definitions,
        ...organizationStatutorySwagger.definitions,
        ...employeeSwagger.definitions,
        ...adminSwagger.definitions
      },
    },
    paths: {
      ...departmentSwagger.paths,
      ...designationSwagger.paths,
      ...allowanceSwagger.paths,
      ...authSwagger.paths,
      ...holidaySwagger.paths,
      ...organizationSwagger.paths,
      ...commonSwagger.paths,
      ...gratuitySwagger.paths,
      ...organizationStatutorySwagger.paths,
      ...employeeSwagger.paths,
      ...adminSwagger.paths
    },
  },
  apis: [
    path.join(__dirname, '../app/modules/*/routes.js'),
    path.join(__dirname, '../app/modules/*/swagger/paths.yaml'),
  ],
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;
