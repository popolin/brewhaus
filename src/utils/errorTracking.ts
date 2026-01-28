export type TrackEErrorType = "API";
/**
 * Simple error tracking utility (simulates Sentry/Datadog).
 * Centralized error tracking makes it easy to swap in a real service later.
 */
export const trackError = (
  type: TrackEErrorType,
  error: Error,
  context?: Record<string, unknown>
) => {
  console.error(`[${type} Error]`, {
    message: error.message,
    name: error.name,
    stack: error.stack,
    context,
    timestamp: new Date().toISOString(),
  });
};
