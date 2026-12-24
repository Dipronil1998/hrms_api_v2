# HRMS Project Troubleshooting Guide

This guide provides solutions to common issues you might encounter while working on the HRMS project.

## Table of Contents

1. [Environment Setup Issues](#environment-setup-issues)
2. [Database Connection Problems](#database-connection-problems)
3. [API Errors](#api-errors)
4. [Testing Issues](#testing-issues)
5. [Performance Problems](#performance-problems)
6. [Deployment Failures](#deployment-failures)

## Environment Setup Issues

### Node.js version mismatch

**Problem**: `Error: The engine "node" is incompatible with this module`

**Solution**:

1. Check the required Node.js version in `package.json`
2. Install the correct version using NVM (Node Version Manager)
   ```
   nvm install <required_version>
   nvm use <required_version>
   ```

### Missing dependencies

**Problem**: `Error: Cannot find module 'some-module'`

**Solution**:

1. Run `npm install` to install all dependencies
2. If the issue persists, delete `node_modules` folder and `package-lock.json`, then run `npm install` again

## Database Connection Problems

### Unable to connect to the database

**Problem**: `Error: connect ECONNREFUSED 127.0.0.1:5432`

**Solution**:

1. Ensure PostgreSQL is running
2. Check if the database credentials in `.env` file are correct
3. Verify that the database exists and is accessible

## API Errors

### 404 Not Found errors

**Problem**: API endpoints returning 404 errors

**Solution**:

1. Check if the route is correctly defined in `src/api/employee.routes.js`
2. Ensure the controller function is exported and imported correctly
3. Verify the API base path in the client-side code

### 500 Internal Server Error

**Problem**: Unexpected 500 errors from API

**Solution**:

1. Check the server logs for detailed error messages
2. Use try-catch blocks in controller functions to handle and log errors
3. Verify that all required environment variables are set

## Testing Issues

### Tests failing unexpectedly

**Problem**: Previously passing tests now failing

**Solution**:

1. Ensure the test database is set up correctly
2. Check if any recent changes might have affected the test cases
3. Run tests with `--verbose` flag for more detailed output
4. Update test cases if the expected behavior has changed

## Performance Problems

### Slow API responses

**Problem**: API endpoints taking too long to respond

**Solution**:

1. Use database indexing for frequently queried fields
2. Implement caching for expensive operations
3. Optimize database queries (use EXPLAIN ANALYZE)
4. Consider pagination for large data sets

## Deployment Failures

### Build failures in CI/CD pipeline

**Problem**: Builds failing in the CI environment but passing locally

**Solution**:

1. Check if all dependencies are correctly listed in `package.json`
2. Ensure that the Node.js version in CI matches the local development version
3. Verify that all required environment variables are set in the CI environment

### Application crashes after deployment

**Problem**: Application stops working after a new deployment

**Solution**:

1. Check application logs for error messages
2. Ensure all migrations have run successfully
3. Verify that the production environment variables are correctly set
4. Consider rolling back to the previous stable version if needed

Remember to update this guide as new issues are discovered and resolved. If you encounter a problem not listed here, please document the issue and its solution, then add it to this guide.
