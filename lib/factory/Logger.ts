import * as winston from 'winston';

// Logger used for logging through application
export const logger = winston.createLogger({
  level: 'warn',
  format: winston.format.simple(),
  transports: [new winston.transports.Console()],
});

/** Enable or disable the informational progress messages. */
export function setInfoLoggingEnabled(enabled: boolean): void {
  logger.level = enabled ? 'info' : 'warn';
}
