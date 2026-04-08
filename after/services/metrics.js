export const metrics = {
  fetchCount: 0,
  renderCount: 0,
  incrementalPatchedNodes: 0,
  errors: 0,
  retries: 0,
  staleResponsesDiscarded: 0,
  activeListeners: 0,
  lastRenderMs: 0,
  lastFetchMs: 0,
  logs: []
};

export function track(name, value) {
  if (Object.prototype.hasOwnProperty.call(metrics, name)) {
    metrics[name] = value;
  }
}

export function increment(name, amount = 1) {
  if (Object.prototype.hasOwnProperty.call(metrics, name)) {
    metrics[name] += amount;
  }
}

export function pushLog(message) {
  const line = `[${new Date().toLocaleTimeString("pt-BR")}] ${message}`;
  metrics.logs.push(line);
  if (metrics.logs.length > 200) {
    metrics.logs.shift();
  }
}

export function getMetricsSnapshot() {
  return JSON.parse(JSON.stringify(metrics));
}