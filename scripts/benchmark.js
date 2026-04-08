/**
 * Executar no console do navegador:
 *
 * BEFORE:
 *   cole este arquivo e adapte a coleta manual
 *
 * AFTER:
 *   window.__CASE_AFTER__.getMetrics()
 *
 * Ou adapte para leitura automatizada conforme seu ambiente.
 */

(function () {
  function printHeader(title) {
    console.log("=".repeat(70));
    console.log(title);
    console.log("=".repeat(70));
  }

  function printMetric(name, value) {
    console.log(name + ":", value);
  }

  function runAfterSnapshot() {
    if (!window.__CASE_AFTER__) {
      console.warn("window.__CASE_AFTER__ não encontrado.");
      return;
    }

    const metrics = window.__CASE_AFTER__.getMetrics();

    printHeader("Snapshot de benchmark - AFTER");
    printMetric("fetchCount", metrics.fetchCount);
    printMetric("renderCount", metrics.renderCount);
    printMetric("incrementalPatchedNodes", metrics.incrementalPatchedNodes);
    printMetric("errors", metrics.errors);
    printMetric("retries", metrics.retries);
    printMetric("staleResponsesDiscarded", metrics.staleResponsesDiscarded);
    printMetric("activeListeners", metrics.activeListeners);
    printMetric("lastFetchMs", metrics.lastFetchMs);
    printMetric("lastRenderMs", metrics.lastRenderMs);
    printMetric("logsSize", metrics.logs.length);
  }

  window.__CASE_BENCHMARK__ = {
    runAfterSnapshot
  };

  window.__CASE_DEBUG__ = {
    metrics: () => window.__CASE_AFTER__.getMetrics(),
    cards: () => document.querySelectorAll('.card').length,
    refresh: () => document.getElementById('refreshBtn')?.click(),
    search: (value) => {
      const input = document.getElementById('search');
      if (!input) return;
      input.value = value;
      input.dispatchEvent(new Event('input', { bubbles: true }));
    },
    status: (value) => {
      const select = document.getElementById('statusFilter');
      if (!select) return;
      select.value = value;
      select.dispatchEvent(new Event('change', { bubbles: true }));
    }
  };

  printHeader("Benchmark carregado");
  console.log("Use: window.__CASE_BENCHMARK__.runAfterSnapshot()");
})();