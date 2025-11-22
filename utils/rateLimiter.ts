/**
 * Client-side Rate Limiter
 * Prevents excessive login/register attempts
 */

interface RateLimitConfig {
  maxAttempts: number;
  windowMs: number; // Time window in milliseconds
  blockDurationMs: number; // How long to block after limit exceeded
}

interface AttemptRecord {
  count: number;
  firstAttempt: number;
  blockedUntil?: number;
}

class RateLimiter {
  private attempts: Map<string, AttemptRecord> = new Map();

  constructor(private config: RateLimitConfig) {
    // Clean up old attempts every minute
    setInterval(() => this.cleanup(), 60000);
  }

  /**
   * Check if an action is allowed
   * @param key - Unique identifier (e.g., 'login:email@example.com')
   * @returns Object with allowed status and remaining attempts
   */
  checkLimit(key: string): { allowed: boolean; remainingAttempts: number; blockedFor?: number } {
    const now = Date.now();
    const record = this.attempts.get(key);

    // No previous attempts
    if (!record) {
      this.attempts.set(key, {
        count: 1,
        firstAttempt: now,
      });
      return {
        allowed: true,
        remainingAttempts: this.config.maxAttempts - 1,
      };
    }

    // Check if currently blocked
    if (record.blockedUntil && now < record.blockedUntil) {
      const blockedFor = Math.ceil((record.blockedUntil - now) / 1000);
      return {
        allowed: false,
        remainingAttempts: 0,
        blockedFor,
      };
    }

    // Check if window has expired
    const windowExpired = now - record.firstAttempt > this.config.windowMs;
    if (windowExpired) {
      // Reset the window
      this.attempts.set(key, {
        count: 1,
        firstAttempt: now,
      });
      return {
        allowed: true,
        remainingAttempts: this.config.maxAttempts - 1,
      };
    }

    // Increment attempt count
    record.count++;
    
    // Check if limit exceeded
    if (record.count > this.config.maxAttempts) {
      record.blockedUntil = now + this.config.blockDurationMs;
      const blockedFor = Math.ceil(this.config.blockDurationMs / 1000);
      return {
        allowed: false,
        remainingAttempts: 0,
        blockedFor,
      };
    }

    return {
      allowed: true,
      remainingAttempts: this.config.maxAttempts - record.count,
    };
  }

  /**
   * Reset attempts for a key (e.g., after successful login)
   */
  reset(key: string): void {
    this.attempts.delete(key);
  }

  /**
   * Clean up old attempts
   */
  private cleanup(): void {
    const now = Date.now();
    for (const [key, record] of this.attempts.entries()) {
      // Remove if window expired and not blocked
      if (!record.blockedUntil && now - record.firstAttempt > this.config.windowMs) {
        this.attempts.delete(key);
      }
      // Remove if block expired
      if (record.blockedUntil && now > record.blockedUntil) {
        this.attempts.delete(key);
      }
    }
  }

  /**
   * Get current status for a key
   */
  getStatus(key: string): AttemptRecord | null {
    return this.attempts.get(key) || null;
  }
}

// Login rate limiter: 5 attempts per 15 minutes
export const loginRateLimiter = new RateLimiter({
  maxAttempts: 5,
  windowMs: 15 * 60 * 1000, // 15 minutes
  blockDurationMs: 30 * 60 * 1000, // 30 minutes block
});

// Register rate limiter: 3 attempts per hour
export const registerRateLimiter = new RateLimiter({
  maxAttempts: 3,
  windowMs: 60 * 60 * 1000, // 1 hour
  blockDurationMs: 2 * 60 * 60 * 1000, // 2 hours block
});

// Password reset rate limiter: 3 attempts per hour
export const passwordResetRateLimiter = new RateLimiter({
  maxAttempts: 3,
  windowMs: 60 * 60 * 1000, // 1 hour
  blockDurationMs: 60 * 60 * 1000, // 1 hour block
});

