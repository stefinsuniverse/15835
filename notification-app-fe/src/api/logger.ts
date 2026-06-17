import { LOG_ID } from './config';

export type LogLevel = 'info' | 'warning' | 'error';

export type LogEntry = {
  logID: string;
  level: LogLevel;
  message: string;
  timestamp: string;
  context?: Record<string, unknown>;
};

export type LogTransport = (entry: LogEntry) => void;

const logs: LogEntry[] = [];

const browserEventTransport: LogTransport = (entry) => {
  logs.push(entry);
  if (logs.length > 250) {
    logs.shift();
  }

  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('affordmed-log', { detail: entry }));
  }
};

let activeTransport: LogTransport = browserEventTransport;

export const setLoggerTransport = (transport: LogTransport) => {
  activeTransport = transport;
};

export const getLogHistory = () => [...logs];

const writeLog = (level: LogLevel, message: string, context?: Record<string, unknown>) => {
  activeTransport({
    logID: LOG_ID,
    level,
    message,
    context,
    timestamp: new Date().toISOString(),
  });
};

export const logInfo = (message: string, context?: Record<string, unknown>) => writeLog('info', message, context);

export const logWarning = (message: string, context?: Record<string, unknown>) => writeLog('warning', message, context);

export const logError = (message: string, context?: Record<string, unknown>) => writeLog('error', message, context);
