# HRMS Project Coding Standards

## General Principles

- Write clean, readable, and self-documenting code
- Follow the DRY (Don't Repeat Yourself) principle
- Keep functions small and focused on a single task
- Use meaningful and descriptive names for variables, functions, and classes

## JavaScript/Node.js Standards

1. Use ES6+ features when possible
2. Use `const` for all of your references; avoid using `var`
3. Use `let` for variables that need to be reassigned
4. Use arrow functions for callbacks
5. Use template strings instead of string concatenation
6. Use destructuring assignment when possible
7. Use async/await for asynchronous operations
8. Use `===` and `!==` over `==` and `!=`

## Naming Conventions

- Use camelCase for variable and function names
- Use PascalCase for class names
- Use UPPERCASE for constants
- Use descriptive names for functions (e.g., `getUserById` instead of `getUser`)
- Prefix boolean variables with "is", "has", or "should" (e.g., `isValid`, `hasPermission`)

## File Structure

- Group related functionality into modules
- Use a consistent file naming convention (e.g., `userService.js`, `authMiddleware.js`)
- Keep files focused on a single responsibility

## Comments and Documentation

- Write self-documenting code where possible
- Use JSDoc comments for functions and classes
- Keep comments up-to-date with code changes
- Avoid commenting out code; use version control instead

## Error Handling

- Use try-catch blocks for error handling
- Create custom error classes for specific error types
- Log errors with appropriate context

## Testing

- Write unit tests for all functions and methods
- Aim for high test coverage (at least 80%)
- Use descriptive test names (e.g., "should return user object when given valid ID")

## Code Formatting

- Use a consistent indentation (2 spaces recommended)
- Limit line length to 100 characters
- Use semicolons at the end of statements
- Use single quotes for strings, unless using string interpolation

## Version Control (Git)

- Write clear, concise commit messages
- Use feature branches for new features or bug fixes
- Squash commits before merging to main branch
- Use Pull Requests for code reviews

## Linting

- Use ESLint with the Airbnb style guide as a base
- Customize rules as needed for the project

Remember to run the linter and fix any issues before committing code:

```
npm run lint
npm run lint:fix
```

By following these standards, we ensure consistency and maintainability across the HRMS project codebase.
