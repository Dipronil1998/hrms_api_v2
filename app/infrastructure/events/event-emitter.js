const EventEmitter = require('events');

class HRMSEventEmitter extends EventEmitter {}

const hrmsEventEmitter = new HRMSEventEmitter();

module.exports = hrmsEventEmitter;
