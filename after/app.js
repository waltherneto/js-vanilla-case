import { state, setOrders, computeVisibleOrders } from "./core/state.js";
import { fetchOrders } from "./services/api.js";
import { metrics, increment, pushLog, getMetricsSnapshot } from "./services/metrics.js";
import { bindEvents, refreshUi } from "./ui/events.js";
import { renderOrders, renderStats, renderLogs } from "./ui/renderer.js";
import { isCircuitOpen, registerFailure, registerSuccess, withRetry } from "./core/resilience.js";

let cleanupEvents = null;
let currentAbortController = null;
let pollingInFlight = false;

function bootstrapLocalOrders() {
  const fallback = [];
  for (let i = 1; i <= 300; i++) {
    fallback.push({
      id: i,
      customer: `Cliente ${i}`,
      total: Math.floor(Math.random() * 900) + 100,
      status: ["pending", "processing", "completed", "canceled"][Math.floor(Math.random() * 4)],
      updatedAt: Date.now() - Math.floor(Math.random() * 1000000)
    });
  }
  setOrders(fallback);
}

function renderAll() {
  const visible = computeVisibleOrders();
  renderOrders(visible);
  renderStats(getMetricsSnapshot(), state.orders.length, visible.length);
  renderLogs(getMetricsSnapshot().logs);
}

async function loadOrders(source = "system") {
  if (isCircuitOpen()) {
    pushLog("Carga bloqueada: circuit breaker aberto.");
    renderAll();
    return;
  }

  const requestId = ++state.latestRequestId;
  state.activeRequestId = requestId;

  if (currentAbortController) {
    currentAbortController.abort();
  }

  currentAbortController = "AbortController" in window ? new AbortController() : null;

  try {
    const orders = await withRetry(() => {
      return fetchOrders({
        signal: currentAbortController ? currentAbortController.signal : undefined,
        timeoutMs: 4000
      });
    }, {
      retries: 2,
      baseDelay: 200
    });

    if (requestId !== state.activeRequestId) {
      increment("staleResponsesDiscarded", 1);
      pushLog(`Resposta obsoleta descartada (${source}).`);
      return;
    }

    setOrders(orders);
    registerSuccess();
    pushLog(`Pedidos atualizados com sucesso (${source}).`);
    renderAll();
  } catch (error) {
    if (error && error.message === "Requisição abortada.") {
      pushLog("Requisição anterior abortada por atualização mais recente.");
      return;
    }

    increment("errors", 1);
    registerFailure();
    pushLog(`Erro ao carregar pedidos (${source}): ${error.message}`);
    renderAll();
  }
}

function startPolling() {
  if (state.pollingId) {
    clearInterval(state.pollingId);
  }

  state.pollingId = setInterval(async () => {
    if (pollingInFlight) {
      pushLog("Polling ignorado para evitar concorrência.");
      return;
    }

    pollingInFlight = true;
    try {
      await loadOrders("polling");
    } finally {
      pollingInFlight = false;
    }
  }, 5000);

  pushLog("Polling iniciado com proteção de concorrência.");
}

function boot() {
  bootstrapLocalOrders();
  renderAll();

  cleanupEvents = bindEvents({
    onManualRefresh: () => loadOrders("manual")
  });

  loadOrders("boot");
  startPolling();

  window.__CASE_AFTER__ = {
    getMetrics: getMetricsSnapshot,
    destroy() {
      if (cleanupEvents) cleanupEvents();
      if (state.pollingId) clearInterval(state.pollingId);
      if (currentAbortController) currentAbortController.abort();
      pushLog("Aplicação encerrada com cleanup explícito.");
      renderAll();
    }
  };
}

boot();