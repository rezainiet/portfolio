const write = (level, message, details) => {
  const entry = {
    level,
    message,
    timestamp: new Date().toISOString(),
    ...(details ? { details } : {}),
  };

  const line = JSON.stringify(entry);
  if (level === 'error') {
    console.error(line);
    return;
  }

  console.log(line);
};

export const logger = Object.freeze({
  info: (message, details) => write('info', message, details),
  warn: (message, details) => write('warn', message, details),
  error: (message, details) => write('error', message, details),
});
