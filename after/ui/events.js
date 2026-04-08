import { state, setQuery, setStatus, computeVisibleOrders } from "../core/state.js";
import { debounce, throttle, scheduleRender } from "../core/scheduler.js";
import { getMetricsSnapshot, track, increment, pushLog } from "../services/metrics.js";
import { renderOrders, renderStats, renderLogs } from "./renderer.js";

const searchEl = document.getElementById("search");
const statusFilterEl = document.getElementById("statusFilter");
const refreshBtnEl = document.getElementById("refreshBtn");
const orderListEl = document.getElementById("orderList");

const nextMap = {
  pending: "processing",
  processing: "completed",
  completed: "completed",
  canceled: "pending"
};

function updateUi() {
  scheduleRender(() => {
    const visible = computeVisibleOrders();
    renderOrders(visible);
    renderStats(getMetricsSnapshot(), state.orders.length, visible.length);
    renderLogs(getMetricsSnapshot().logs);
  });
}

export function bindEvents({ onManualRefresh }) {
  const onSearchInput = debounce((event) => {
    setQuery(event.target.value);
    pushLog("Busca aplicada com debounce.");
    updateUi();
  }, 300);

  const onStatusChange = (event) => {
    setStatus(event.target.value);
    pushLog(`Filtro alterado para ${event.target.value}.`);
    updateUi();
  };

  const onRefreshClick = throttle(() => {
    pushLog("Refresh manual acionado.");
    onManualRefresh();
  }, 1000);

  const onListClick = (event) => {
    const button = event.target.closest("button[data-action]");
    if (!button) return;

    const id = Number(button.dataset.id);
    const action = button.dataset.action;
    const order = state.orders.find((item) => item.id === id);
    if (!order) return;

    if (action === "details") {
      alert(`Pedido #${id} | Cliente: ${order.customer} | Status: ${order.status}`);
      return;
    }

    if (action === "next-status") {
      order.status = nextMap[order.status] || "pending";
      order.updatedAt = Date.now();
      pushLog(`Status do pedido #${id} alterado localmente para ${order.status}.`);
      updateUi();
    }
  };

  searchEl.addEventListener("input", onSearchInput);
  statusFilterEl.addEventListener("change", onStatusChange);
  refreshBtnEl.addEventListener("click", onRefreshClick);
  orderListEl.addEventListener("click", onListClick);

  track("activeListeners", 4);

  return function cleanup() {
    searchEl.removeEventListener("input", onSearchInput);
    statusFilterEl.removeEventListener("change", onStatusChange);
    refreshBtnEl.removeEventListener("click", onRefreshClick);
    orderListEl.removeEventListener("click", onListClick);
    track("activeListeners", 0);
  };
}

export function refreshUi() {
  updateUi();
}