/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable no-console */

export const currentLogLevel = 'error';
export const logLevels = {
  TRACE: 'trace',
  DEBUG: 'debug',
  INFO: 'info',
  WARN: 'warn',
  ERROR: 'error',
} as const;

const customConsole = {
  trace: (message: string, ...args: any[]) => {
    console.trace(message, ...args);
  },
  debug: (message: string, ...args: any[]) => {
    console.debug(message, ...args);
  },
  info: (message: string, ...args: any[]) => {
    console.info(message, ...args);
  },
  warn: (message: string, ...args: any[]) => {
    console.warn(message, ...args);
  },
  error: (message: string, ...args: any[]) => {
    console.error(message, ...args);
  },
  log: (message: string, ...args: any[]) => {
    console.log(message, ...args);
  },
};

const serializeParams = (params: any[]): string => {
  if (!params?.length) return '';

  return params
    .map(param => {
      if (param instanceof Error) {
        return param.message;
      }
      try {
        return typeof param === 'object'
          ? JSON.stringify(param, null, 2)
          : String(param);
      } catch (err) {
        return '[Circular or Non-Serializable Object]';
      }
    })
    .join(' ');
};

const log = (
  message: string,
  level: 'trace' | 'debug' | 'info' | 'warn' | 'error',
  ...optionalParams: any[]
) => {
  const levels = Object.values(logLevels);
  const currentLevelIndex = levels.indexOf(currentLogLevel);
  const messageLevelIndex = levels.indexOf(level);

  if (messageLevelIndex >= currentLevelIndex) {
    const serializedParams = serializeParams(optionalParams);
    const fullMessage = `${message}${serializedParams ? ' ' + serializedParams : ''}`;

    switch (level) {
      case 'trace':
        customConsole.trace(message, ...optionalParams);
        break;
      case 'debug':
        customConsole.debug(message, ...optionalParams);
        break;
      case 'info':
        customConsole.info(message, ...optionalParams);
        break;
      case 'warn':
        customConsole.warn(message, ...optionalParams);
        break;
      case 'error':
        customConsole.error(message, ...optionalParams);

        break;
      default:
        customConsole.log(message, ...optionalParams);
        break;
    }
  }
};

const logger = {
  trace: (message: string, ...optionalParams: any[]) =>
    log(message, logLevels.TRACE, ...optionalParams),
  debug: (message: string, ...optionalParams: any[]) =>
    log(message, logLevels.DEBUG, ...optionalParams),
  info: (message: string, ...optionalParams: any[]) =>
    log(message, logLevels.INFO, ...optionalParams),
  warn: (message: string, ...optionalParams: any[]) =>
    log(message, logLevels.WARN, ...optionalParams),
  error: (message: string, ...optionalParams: any[]) =>
    log(message, logLevels.ERROR, ...optionalParams),
};

export {logger};
