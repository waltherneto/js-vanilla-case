export const state = {
  orders: [],
  visibleOrders: [],
  query: "",
  status: "all",
  pollingId: null,
  latestRequestId: 0,
  activeRequestId: 0,
  consecutiveFailures: 0,
  circuitOpenUntil: 0,
  domNodeById: new Map()
};

export function setOrders(orders) {
  state.orders = orders;
}

export function setQuery(query) {
  state.query = query;
}

export function setStatus(status) {
  state.status = status;
}

export function computeVisibleOrders() {
  const query = state.query.trim().toLowerCase();

  state.visibleOrders = state.orders.filter((order) => {
    const matchQuery = !query || order.customer.toLowerCase().includes(query);
    const matchStatus = state.status === "all" || order.status === state.status;
    return matchQuery && matchStatus;
  });

  return state.visibleOrders;
}