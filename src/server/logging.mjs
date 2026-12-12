function formatPayload(level, message, meta) {
  return JSON.stringify({
    ts: new Date().toISOString(),
    level,
    message,
    ...(meta ? { meta } : {}),
  });
}

export function logInfo(message, meta) {
  console.log(formatPayload("info", message, meta));
}

export function logWarn(message, meta) {
  console.warn(formatPayload("warn", message, meta));
}

export function logError(message, error, meta) {
  const payload = {
    ...(meta || {}),
    ...(error
      ? {
          error: {
            name: error.name,
            message: error.message,
            stack: error.stack,
          },
        }
      : {}),
  };
  console.error(formatPayload("error", message, payload));
}
