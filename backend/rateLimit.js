// Minimal in-memory fixed-window rate limiter (no external deps).
// Suitable for a single-instance deployment. For multi-instance setups,
// swap this for a shared store (Redis) later.

function rateLimit({ windowMs, max, message } = {}) {
  const limit = max || 30;
  const window = windowMs || 60 * 1000;
  const hits = new Map(); // key -> { count, resetAt }

  // Periodically drop expired buckets so the map doesn't grow unbounded.
  const sweeper = setInterval(() => {
    const now = Date.now();
    for (const [key, entry] of hits) {
      if (entry.resetAt <= now) hits.delete(key);
    }
  }, window);
  if (typeof sweeper.unref === "function") sweeper.unref();

  return function rateLimiter(req, res, next) {
    const key = req.ip || req.socket?.remoteAddress || "unknown";
    const now = Date.now();
    let entry = hits.get(key);

    if (!entry || entry.resetAt <= now) {
      entry = { count: 0, resetAt: now + window };
      hits.set(key, entry);
    }

    entry.count += 1;

    const remaining = Math.max(0, limit - entry.count);
    res.setHeader("X-RateLimit-Limit", String(limit));
    res.setHeader("X-RateLimit-Remaining", String(remaining));

    if (entry.count > limit) {
      const retryAfter = Math.ceil((entry.resetAt - now) / 1000);
      res.setHeader("Retry-After", String(retryAfter));
      return res.status(429).json({
        error: message || "Too many requests. Please try again later.",
      });
    }

    next();
  };
}

module.exports = rateLimit;
