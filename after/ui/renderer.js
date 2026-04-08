import { state } from "../core/state.js";
import { increment, track } from "../services/metrics.js";

const orderListEl = document.getElementById("orderList");
const statsEl = document.getElementById("stats");
const logsEl = document.getElementById("logs");

function formatCurrency(value) {
  return `R$ ${value}`;
}

function formatTime(timestamp) {
  return new Date(timestamp).toLocaleTimeString("pt-BR");
}

function createCard(order) {
  const card = document.createElement("div");
  card.className = "card";
  card.dataset.id = String(order.id);

  const left = document.createElement("div");
  const title = document.createElement("div");
  title.innerHTML = `<strong>#${order.id}</strong> - ${order.customer}`;

  const details = document.createElement("div");
  details.className = "small";
  details.textContent = `Total: ${formatCurrency(order.total)} | Atualizado: ${formatTime(order.updatedAt)}`;

  left.appendChild(title);
  left.appendChild(details);

  const right = document.createElement("div");

  const status = document.createElement("span");
  status.className = `status ${order.status}`;
  status.dataset.role = "status";
  status.textContent = order.status;

  const detailsBtn = document.createElement("button");
  detailsBtn.dataset.action = "details";
  detailsBtn.dataset.id = String(order.id);
  detailsBtn.textContent = "Detalhes";

  const nextBtn = document.createElement("button");
  nextBtn.dataset.action = "next-status";
  nextBtn.dataset.id = String(order.id);
  nextBtn.textContent = "Próximo status";

  right.appendChild(status);
  right.appendChild(document.createTextNode(" "));
  right.appendChild(detailsBtn);
  right.appendChild(document.createTextNode(" "));
  right.appendChild(nextBtn);

  card.appendChild(left);
  card.appendChild(right);

  return card;
}

function patchCard(node, order) {
  const title = node.children[0].children[0];
  const details = node.children[0].children[1];
  const status = node.querySelector('[data-role="status"]');

  title.innerHTML = `<strong>#${order.id}</strong> - ${order.customer}`;
  details.textContent = `Total: ${formatCurrency(order.total)} | Atualizado: ${formatTime(order.updatedAt)}`;
  status.className = `status ${order.status}`;
  status.textContent = order.status;

  increment("incrementalPatchedNodes", 1);
}

export function renderOrders(orders) {
  const startedAt = performance.now();
  increment("renderCount", 1);

  const nextIds = new Set();

  for (const order of orders) {
    nextIds.add(order.id);

    const existingNode = state.domNodeById.get(order.id);

    if (existingNode) {
      patchCard(existingNode, order);
      orderListEl.appendChild(existingNode);
      continue;
    }

    const node = createCard(order);
    state.domNodeById.set(order.id, node);
    orderListEl.appendChild(node);
  }

  for (const [id, node] of state.domNodeById.entries()) {
    if (!nextIds.has(id)) {
      node.remove();
      state.domNodeById.delete(id);
    }
  }

  track("lastRenderMs", Math.round(performance.now() - startedAt));
}

export function renderStats(metrics, totalCount, visibleCount) {
  statsEl.innerHTML =
    `Pedidos carregados: <strong>${totalCount}</strong> | ` +
    `Visíveis: <strong>${visibleCount}</strong> | ` +
    `Fetches: <strong>${metrics.fetchCount}</strong> | ` +
    `Renders: <strong>${metrics.renderCount}</strong> | ` +
    `Patchs: <strong>${metrics.incrementalPatchedNodes}</strong> | ` +
    `Listeners: <strong>${metrics.activeListeners}</strong> | ` +
    `Retries: <strong>${metrics.retries}</strong> | ` +
    `Stale discard: <strong>${metrics.staleResponsesDiscarded}</strong> | ` +
    `Erros: <strong>${metrics.errors}</strong> | ` +
    `Fetch: <strong>${metrics.lastFetchMs}ms</strong> | ` +
    `Render: <strong>${metrics.lastRenderMs}ms</strong>`;
}

export function renderLogs(lines) {
  logsEl.innerHTML = lines.join("<br>");
  logsEl.scrollTop = logsEl.scrollHeight;
}