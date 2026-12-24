/* eslint-disable */

const { PrismaClient } = require('@prisma/client');

// Configuration constants
const SLOW_QUERY_THRESHOLD = 1000; // milliseconds
const MAX_RETRIES = 3;
const RETRY_DELAY = 1000; // milliseconds

// Custom error class for Prisma operations
class PrismaOperationError extends Error {
  constructor(message, params, originalError) {
    super(message);
    this.name = 'PrismaOperationError';
    this.params = params;
    this.originalError = originalError;
  }
}

// Retry helper function with exponential backoff
const retry = async (fn, retries = MAX_RETRIES, delay = RETRY_DELAY) => {
  try {
    return await fn();
  } catch (error) {
    if (retries === 0) throw error;

    // Check if error is retryable
    if (!isRetryableError(error)) throw error;

    await new Promise(resolve => setTimeout(resolve, delay));
    return retry(fn, retries - 1, delay * 2);
  }
};

// Helper to determine if an error is retryable
const isRetryableError = (error) => {
  const retryableCodes = ['P1002', 'P1008', 'P1017', 'P1024']; // Prisma connection errors
  return retryableCodes.includes(error?.code) || error.message.includes('Connection lost');
};

// Custom Prisma Client Configuration
const prismaClientSingleton = () => {
  return new PrismaClient({
    log: [
      { emit: 'event', level: 'query' },
      { emit: 'stdout', level: 'error' },
      { emit: 'stdout', level: 'info' },
      { emit: 'stdout', level: 'warn' },
    ],
    errorFormat: 'pretty',
    // Connection configuration should be in the URL or environment variables
    datasources: {
      db: {
        url: process.env.DATABASE_URL
      }
    }
  });
};


// Ensure single instance of PrismaClient
const globalForPrisma = globalThis;
const prisma = globalForPrisma.prisma ?? prismaClientSingleton();

// Query logging middleware with query plan analysis
prisma.$on('query', (e) => {
  const queryComplexity = analyzeQueryComplexity(e.query);

  console.log({
    timestamp: new Date().toISOString(),
    query: e.query,
    params: e.params,
    duration: e.duration,
    complexity: queryComplexity,
  });

  // Alert on potentially problematic queries
  if (queryComplexity > 5) {
    console.warn('High complexity query detected:', e.query);
  }
});

// Simple query complexity analyzer
function analyzeQueryComplexity(query) {
  let complexity = 1;

  // Check for joins
  if (query.toLowerCase().includes('inner join') ||
    query.toLowerCase().includes('left join')) {
    complexity += 2;
  }

  // Check for aggregations
  if (query.toLowerCase().includes('group by') ||
    query.toLowerCase().includes('count(')) {
    complexity += 2;
  }

  // Check for sorting
  if (query.toLowerCase().includes('order by')) {
    complexity += 1;
  }

  return complexity;
}

// Transaction middleware with automatic retries
prisma.$use(async (params, next) => {
  if (params.action === 'executeRaw' || params.action === 'queryRaw') {
    return retry(async () => next(params));
  }
  return next(params);
});

// Performance and error handling middleware
prisma.$use(async (params, next) => {
  const startTime = process.hrtime();
  const context = {
    model: params.model,
    action: params.action,
    args: params.args,
    timestamp: new Date().toISOString(),
  };

  try {
    // Add query timeout
    const timeoutPromise = new Promise((_, reject) => {
      setTimeout(() => reject(new Error('Query timeout')), 30000);
    });

    const result = await Promise.race([
      next(params),
      timeoutPromise
    ]);

    const [seconds, nanoseconds] = process.hrtime(startTime);
    const duration = seconds * 1000 + nanoseconds / 1000000;

    // Log slow queries
    if (duration > SLOW_QUERY_THRESHOLD) {
      console.warn('Slow query detected:', {
        ...context,
        duration: `${duration}ms`,
      });
    }

    return result;
  } catch (error) {
    const [seconds, nanoseconds] = process.hrtime(startTime);
    const duration = seconds * 1000 + nanoseconds / 1000000;

    // Enhanced error logging
    console.error('Prisma Client Error:', {
      ...context,
      duration: `${duration}ms`,
      error: {
        message: error.message,
        code: error.code,
        stack: error.stack,
        meta: error.meta,
      },
    });

    // Throw custom error with context
    throw new PrismaOperationError(
      `Database operation failed: ${error.message}`,
      params,
      error
    );
  }
});

// Soft delete middleware with data validation
// prisma.$use(async (params, next) => {
//   // Handle soft deletes
//   if (params.action === 'delete' || params.action === 'deleteMany') {
//     const softDeleteData = {
//       deletedAt: new Date(),
//       deletedBy: params.args?.data?.userId || 'system',
//     };

//     if (params.action === 'delete') {
//       params.action = 'update';
//       params.args.data = softDeleteData;
//     } else {
//       params.action = 'updateMany';
//       params.args.data = softDeleteData;
//     }

//     // Add condition to prevent modifying already deleted records
//     if (params.args.where) {
//       params.args.where = {
//         AND: [
//           params.args.where,
//           { deletedAt: null }
//         ]
//       };
//     }
//   }

//   // Filter out soft-deleted records from queries
//   if (params.action === 'findMany' || params.action === 'findFirst') {
//     if (!params.args.where) {
//       params.args.where = {};
//     }

//     // Only include non-deleted records unless explicitly requested
//     if (!params.args.includeDeleted) {
//       params.args.where.deletedAt = null;
//     }
//   }

//   return next(params);
// });

// Health check method
prisma.healthCheck = async () => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return { status: 'healthy', timestamp: new Date().toISOString() };
  } catch (error) {
    return {
      status: 'unhealthy',
      error: error.message,
      timestamp: new Date().toISOString()
    };
  }
};

// Cleanup method for graceful shutdown
prisma.cleanup = async () => {
  try {
    await prisma.$disconnect();
    console.log('Prisma Client disconnected successfully');
  } catch (error) {
    console.error('Error disconnecting Prisma Client:', error);
    throw error;
  }
};

// Module exports
module.exports = prisma;
if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;

// Handle process termination
process.on('SIGINT', async () => {
  try {
    await prisma.cleanup();
    process.exit(0);
  } catch (error) {
    console.error('Error during cleanup:', error);
    process.exit(1);
  }
});
