/**
 * Request/response logging middleware with response timing and user context.
 */
export function logger(req, res, next) {
  const start = Date.now();

  res.on("finish", () => {
    const durationMs = Date.now() - start;
    const timestamp = new Date().toISOString();
    const userId = req.user?.id ? `user=${req.user.id}` : "guest";
    const ip = req.ip || req.socket?.remoteAddress || "unknown";

    console.log(
      `[${timestamp}] ${req.method} ${req.originalUrl} ${res.statusCode} ${durationMs}ms (${userId}, ${ip})`
    );
  });

  next();
}
