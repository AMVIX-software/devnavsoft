import { createHash } from "crypto";

interface RateLimitBucket {
  count: number;
  resetAt: number;
}

const ipBuckets = new Map<string, RateLimitBucket>();
const recentFingerprints = new Map<string, number>();

const WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS_PER_WINDOW = 5;
const DUPLICATE_TTL_MS = 5 * 60 * 1000; // 5 minutes

export function checkRateLimit(
  identifier: string,
  now = Date.now()
): {
  allowed: boolean;
  retryAfterSeconds?: number;
} {
  const existing = ipBuckets.get(identifier);

  if (!existing || now >= existing.resetAt) {
    ipBuckets.set(identifier, {
      count: 1,
      resetAt: now + WINDOW_MS,
    });
    return { allowed: true };
  }

  if (existing.count >= MAX_REQUESTS_PER_WINDOW) {
    const retryAfterSeconds = Math.max(1, Math.ceil((existing.resetAt - now) / 1000));
    return { allowed: false, retryAfterSeconds };
  }

  existing.count += 1;
  ipBuckets.set(identifier, existing);
  return { allowed: true };
}

export function createSubmissionFingerprint(
  email: string,
  enquiryType: string,
  projectDescription: string
): string {
  const normalized = `${email.trim().toLowerCase()}|${enquiryType}|${projectDescription
    .trim()
    .toLowerCase()
    .slice(0, 240)}`;
  return createHash("sha256").update(normalized).digest("hex");
}

export function isDuplicateSubmission(fingerprint: string, now = Date.now()): boolean {
  for (const [key, expiresAt] of recentFingerprints.entries()) {
    if (now >= expiresAt) {
      recentFingerprints.delete(key);
    }
  }

  const existing = recentFingerprints.get(fingerprint);
  if (existing && now < existing) {
    return true;
  }

  recentFingerprints.set(fingerprint, now + DUPLICATE_TTL_MS);
  return false;
}

export function resetRateLimiterForTests(): void {
  ipBuckets.clear();
  recentFingerprints.clear();
}
