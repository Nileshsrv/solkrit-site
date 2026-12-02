/** Run `fn` when the browser is idle (or after `fallbackMs`). Returns a cancel function. */
export function whenIdle(fn: () => void, fallbackMs = 1200): () => void {
  if (typeof window.requestIdleCallback === 'function') {
    const id = window.requestIdleCallback(fn, { timeout: fallbackMs * 2 });
    return () => window.cancelIdleCallback(id);
  }
  const id = window.setTimeout(fn, fallbackMs);
  return () => window.clearTimeout(id);
}
