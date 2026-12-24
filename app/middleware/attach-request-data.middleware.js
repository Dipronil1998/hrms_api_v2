const dd = require('dd-trace');
const { hostname } = require('node:os');
const { getStorage } = require('./async-local-storage.middleware');

module.exports = (req, res, next) => {
  const requestLocals = getStorage();
  const currentSpan = dd.tracer.scope().active();
  const traceId = currentSpan?.context().toTraceId();

  const requestId = requestLocals?.get('requestId');
  const userId = requestLocals?.get('userId');

  req.log = req.log.child({
    context: {
      applicationName: 'HRMS',
      environment: process.env.NODE_ENV,
      hostname: hostname(),
      requestId,
      userId,
      trace_id: traceId,
    },
  });

  next();
};
