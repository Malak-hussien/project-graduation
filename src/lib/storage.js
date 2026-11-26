// ─────────────────────────────────────────────────────────────────────────────
// Guarded storage helper — HARD REQUIREMENT for this project.
//
// Why: an earlier version of this app read localStorage directly during the
// first render. In browsers that block storage inside sandboxed iframes
// (third-party storage blocked), localStorage.getItem throws a SecurityError,
// React never mounts, and the user sees a blank dark page. That bug actually
// shipped once — never again: EVERY storage access in this codebase goes
// through these helpers, which fall back to defaults / in-memory values.
// ─────────────────────────────────────────────────────────────────────────────

const memoryFallback = new Map();

export const store = {
  get(key, fallback = null) {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw === null || raw === undefined) return fallback;
      try {
        return JSON.parse(raw);
      } catch {
        return raw; // plain string value stored without JSON
      }
    } catch {
      return memoryFallback.has(key) ? memoryFallback.get(key) : fallback;
    }
  },
  set(key, value) {
    memoryFallback.set(key, value);
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage unavailable (private mode / sandboxed iframe) — the in-memory
      // fallback above keeps the app working for this session.
    }
  },
  remove(key) {
    memoryFallback.delete(key);
    try {
      window.localStorage.removeItem(key);
    } catch {
      /* ignore — nothing else we can do */
    }
  },
};

export default store;
