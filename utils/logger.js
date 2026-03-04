const fs = require('fs-extra');
const path = require('path');
const dayjs = require('dayjs');
const { FRAMEWORK_CONSTANTS } = require('../constants/frameworkConstants');

class Logger {
  constructor() {
    this.logsDir = FRAMEWORK_CONSTANTS.REPORTING.LOGS_DIR;
    fs.ensureDirSync(this.logsDir);
    this.logFile = path.join(this.logsDir, `execution_${dayjs().format(FRAMEWORK_CONSTANTS.REPORTING.TIMESTAMP_FORMAT)}.log`);
  }

  write(level, message, metadata = {}) {
    const payload = {
      timestamp: dayjs().toISOString(),
      level,
      message,
      metadata
    };

    const line = `${JSON.stringify(payload)}\n`;
    fs.appendFileSync(this.logFile, line);

    const pretty = `[${payload.timestamp}] [${level}] ${message}`;
    if (level === 'ERROR') {
      console.error(pretty, metadata);
    } else {
      console.log(pretty, metadata);
    }
  }

  info(message, metadata) { this.write('INFO', message, metadata); }

  warn(message, metadata) { this.write('WARN', message, metadata); }

  error(message, metadata) { this.write('ERROR', message, metadata); }

  getCurrentLogFile() { return this.logFile; }
}

const logger = new Logger();

module.exports = { logger };
