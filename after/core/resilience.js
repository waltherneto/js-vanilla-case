import { state } from "./state.js";
import { increment, pushLog } from "../services/metrics.js";

export function isCircuitOpen() {
  return Date.now() < state.circuitOpenUntil;
}

export function registerFailure() {
  state.consecutiveFailures += 1;

  if (state.consecutiveFailures >= 5) {
    state.circuitOpenUntil = Date.now() + 30000;
    pushLog("Circuit breaker aberto por 30s.");
  }
}

export function registerSuccess() {
  state.consecutiveFailures = 0;
  state.circuitOpenUntil = 0;
}

export async function withRetry(task, options = {}) {
  const retries = options.retries ?? 3;
  const baseDelay = options.baseDelay ?? 200;

  let lastError = null;

  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await task();
    } catch (error) {
      lastError = error;

      if (attempt === retries) {
        break;
      }

      increment("retries", 1);
      const delay = baseDelay * Math.pow(2, attempt);
      pushLog(`Retry agendado em ${delay}ms.`);
      await wait(delay);
    }
  }

  throw lastError;
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}