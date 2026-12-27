import 'server-only';
import fs from 'node:fs';
import path from 'node:path';

const dataDir = path.join(process.cwd(), 'data');

/**
 * Local JSON persistence is strictly permitted in non-production environments only.
 */
export function isLocalJsonFallbackAllowed(): boolean {
  return process.env.NODE_ENV !== 'production';
}

/**
 * Reads a JSON array file safely in development. Never reads local files in production.
 */
export function readJsonArraySafe<T>(filename: string): T[] {
  if (!isLocalJsonFallbackAllowed()) {
    return [];
  }

  try {
    const filePath = path.join(dataDir, filename);
    if (!fs.existsSync(filePath)) return [];
    const raw = fs.readFileSync(filePath, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

/**
 * Best-effort append to a local JSON file in development only.
 * Always returns false in production.
 */
export function appendJsonRecordSafe<T>(filename: string, record: T): boolean {
  if (!isLocalJsonFallbackAllowed()) {
    return false;
  }

  try {
    const filePath = path.join(dataDir, filename);
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    const existing = readJsonArraySafe<T>(filename);
    const next = [...existing, record];
    fs.writeFileSync(filePath, JSON.stringify(next, null, 2), 'utf-8');
    return true;
  } catch (err) {
    console.warn(`[jsonFallback] Non-fatal write skip for ${filename}:`, err instanceof Error ? err.message : err);
    return false;
  }
}

/**
 * Best-effort status update in a local JSON file in development only.
 * Always returns false in production.
 */
export function updateJsonRecordStatusSafe<T extends { id?: string; status?: string }>(
  filename: string,
  matcher: (item: T) => boolean,
  newStatus: string
): boolean {
  if (!isLocalJsonFallbackAllowed()) {
    return false;
  }

  try {
    const filePath = path.join(dataDir, filename);
    if (!fs.existsSync(filePath)) return false;
    const existing = readJsonArraySafe<T>(filename);
    const idx = existing.findIndex(matcher);
    if (idx === -1) return false;
    existing[idx] = { ...existing[idx], status: newStatus };
    fs.writeFileSync(filePath, JSON.stringify(existing, null, 2), 'utf-8');
    return true;
  } catch (err) {
    console.warn(`[jsonFallback] Non-fatal update skip for ${filename}:`, err instanceof Error ? err.message : err);
    return false;
  }
}
