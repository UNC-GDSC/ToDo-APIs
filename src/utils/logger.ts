type LogLevel = 'info' | 'warn' | 'error' | 'debug';

interface LogMessage {
  level: LogLevel;
  message: string;
  timestamp: string;
  data?: any;
}

class Logger {
  private formatMessage(level: LogLevel, message: string, data?: any): LogMessage {
    return {
      level,
      message,
      timestamp: new Date().toISOString(),
      ...(data && { data }),
    };
  }

  info(message: string, data?: any): void {
    const log = this.formatMessage('info', message, data);
    console.log(JSON.stringify(log));
  }

  warn(message: string, data?: any): void {
    const log = this.formatMessage('warn', message, data);
    console.warn(JSON.stringify(log));
  }

  error(message: string, data?: any): void {
    const log = this.formatMessage('error', message, data);
    console.error(JSON.stringify(log));
  }

  debug(message: string, data?: any): void {
    if (process.env.NODE_ENV !== 'production') {
      const log = this.formatMessage('debug', message, data);
      console.debug(JSON.stringify(log));
    }
  }
}

export const logger = new Logger();
