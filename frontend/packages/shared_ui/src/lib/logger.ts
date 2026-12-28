/**
 * DataExtraction — Structured Frontend Logger
 *
 * Environment-aware logger. In development: writes to console.
 * In production: collects to a bounded in-memory diagnostic buffer.
 *
 * PII and credential-like fields are redacted before output.
 */

type LogLevel = "debug" | "info" | "warn" | "error";

interface LogContext {
  [key: string]: unknown;
}

interface LogEntry {
  level: LogLevel;
  message: string;
  context?: LogContext;
  timestamp: string;
  route?: string;
}

// PII patterns — mask before any log output
const PII_PATTERNS: Array<[RegExp, string]> = [
  [/[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}/g, "[email]"],
  [/(\+?1[\s.-]?)?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}/g, "[phone]"],
  [/\+52[\s.-]?\d{2,3}[\s.-]?\d{3,4}[\s.-]?\d{4}/g, "[phone]"],
  [/\bBearer\s+[^\s,;]+/gi, "Bearer [redacted]"],
  [/([?&](?:token|api_key|key|secret|password|code)=)[^&#\s]+/gi, "$1[redacted]"],
  [/\b(api[_-]?key|access[_-]?token|refresh[_-]?token|password|secret)\s*[:=]\s*[^\s,;]+/gi, "$1=[redacted]"],
];
const SENSITIVE_KEY = /(?:password|secret|token|api.?key|authorization|cookie|session|credential|private.?key)/i;
const MAX_DEPTH = 3;
const MAX_ITEMS = 20;
const MAX_TEXT_LENGTH = 500;

function maskPii(value: string): string {
  let result = value;
  for (const [pattern, replacement] of PII_PATTERNS) {
    result = result.replace(pattern, replacement);
  }
  return result.slice(0, MAX_TEXT_LENGTH);
}

function sanitizeValue(value: unknown, depth: number, seen: WeakSet<object>): unknown {
  if (typeof value === "string") return maskPii(value);
  if (typeof value === "number" || typeof value === "boolean" || value === null) return value;
  if (value instanceof Error) return { name: maskPii(value.name) };
  if (typeof value !== "object") return "[unavailable]";
  if (seen.has(value)) return "[circular]";
  if (depth >= MAX_DEPTH) return "[nested]";
  seen.add(value);
  if (Array.isArray(value)) {
    return value.slice(0, MAX_ITEMS).map((item) => sanitizeValue(item, depth + 1, seen));
  }
  return Object.fromEntries(Object.entries(value).slice(0, MAX_ITEMS).map(([key, item]) => [
    key,
    SENSITIVE_KEY.test(key) ? "[redacted]" : sanitizeValue(item, depth + 1, seen),
  ]));
}

function sanitizeContext(ctx?: LogContext): LogContext | undefined {
  return ctx ? sanitizeValue(ctx, 0, new WeakSet()) as LogContext : undefined;
}

function getRoute(): string {
  if (typeof window === "undefined") return "server";
  return window.location.pathname;
}

const isDev = typeof process !== "undefined" && process.env.NODE_ENV !== "production";

// In-memory ring buffer for production (max 200 entries)
const RING_BUFFER_SIZE = 200;
const buffer: LogEntry[] = [];

function push(entry: LogEntry): void {
  buffer.push(entry);
  if (buffer.length > RING_BUFFER_SIZE) {
    buffer.shift();
  }
}

function write(level: LogLevel, message: string, context?: LogContext): void {
  const sanitized = sanitizeContext(context);
  const entry: LogEntry = {
    level,
    message: maskPii(message),
    context: sanitized,
    timestamp: new Date().toISOString(),
    route: getRoute(),
  };

  push(entry);

  if (isDev) {
    const ctx = sanitized ? JSON.stringify(sanitized) : "";
    switch (level) {
      case "debug": console.debug(`[DE] ${entry.message}`, ctx || ""); break;
      case "info":  console.info(`[DE] ${entry.message}`, ctx || ""); break;
      case "warn":  console.warn(`[DE] ${entry.message}`, ctx || ""); break;
      case "error": console.error(`[DE] ${entry.message}`, ctx || ""); break;
    }
  }
}

export const logger = {
  debug: (message: string, context?: LogContext) => {
    if (isDev) write("debug", message, context);
  },
  info:  (message: string, context?: LogContext) => write("info", message, context),
  warn:  (message: string, context?: LogContext) => write("warn", message, context),
  error: (message: string, context?: LogContext) => write("error", message, context),

  /** Extract stable error identity from an unknown thrown value.
   *  Deliberately omits message text: message strings are not a guaranteed-safe
   *  transport for PII, and callers pass their own log message when needed.
   */
  fromError: (err: unknown): LogContext => {
    if (err instanceof Error) return { name: err.name };
    if (typeof err === "string") return { name: "Error" };
    return { name: "UnknownError" };
  },

  /** Returns a copy of the current ring buffer (read-only diagnostic). */
  getBuffer: (): readonly LogEntry[] => [...buffer],
};

export default logger;
