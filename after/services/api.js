import { increment, track } from "./metrics.js";

function randomStatus() {
  const statuses = ["pending", "processing", "completed", "canceled"];
  return statuses[Math.floor(Math.random() * statuses.length)];
}

function createFakeOrders(size) {
  const orders = [];
  for (let i = 1; i <= size; i++) {
    orders.push({
      id: i,
      customer: `Cliente ${i}`,
      total: Math.floor(Math.random() * 900) + 100,
      status: randomStatus(),
      updatedAt: Date.now() - Math.floor(Math.random() * 1000000)
    });
  }
  return orders;
}

export async function fetchOrders({ signal, timeoutMs = 4000 } = {}) {
  increment("fetchCount", 1);

  const startedAt = performance.now();

  return new Promise((resolve, reject) => {
    const latency = Math.floor(Math.random() * 1200) + 150;
    const shouldFail = Math.random() < 0.18;

    const timeoutId = setTimeout(() => {
      reject(new Error("Timeout ao carregar pedidos."));
    }, timeoutMs);

    const responseId = setTimeout(() => {
      clearTimeout(timeoutId);

      if (shouldFail) {
        return reject(new Error("Falha transitória na API"));
      }

      resolve(createFakeOrders(300));
    }, latency);

    if (signal) {
      signal.addEventListener("abort", () => {
        clearTimeout(timeoutId);
        clearTimeout(responseId);
        reject(new Error("Requisição abortada."));
      }, { once: true });
    }
  }).finally(() => {
    track("lastFetchMs", Math.round(performance.now() - startedAt));
  });
}