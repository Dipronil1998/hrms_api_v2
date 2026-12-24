const pinoPretty = require('pino-pretty');
const pump = require('pump');

const prettyStream = pinoPretty({
  colorize: true,
  levelFirst: true,
  translateTime: 'SYS:standard',
  ignore: 'pid,hostname',
  messageFormat: (log, messageKey) => {
    const level = log.levelLabel || log.level;
    return `[${level.toUpperCase()}] ${log[messageKey]}`;
  },
});

pump(process.stdin, prettyStream, process.stdout);
