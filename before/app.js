(function () {
  var orderListEl = document.getElementById("orderList");
  var statsEl = document.getElementById("stats");
  var searchEl = document.getElementById("search");
  var statusFilterEl = document.getElementById("statusFilter");
  var refreshBtnEl = document.getElementById("refreshBtn");
  var logsEl = document.getElementById("logs");

  var allOrders = [];
  var currentQuery = "";
  var currentStatus = "all";
  var activeIntervals = [];
  var metrics = {
    fetchCount: 0,
    renderCount: 0,
    clickHandlersBound: 0,
    lastRenderMs: 0,
    errors: 0
  };

  function log(message) {
    var line = "[" + new Date().toLocaleTimeString("pt-BR") + "] " + message;
    logsEl.innerHTML += line + "<br>";
    logsEl.scrollTop = logsEl.scrollHeight;
  }

  function randomStatus() {
    var statuses = ["pending", "processing", "completed", "canceled"];
    return statuses[Math.floor(Math.random() * statuses.length)];
  }

  function createFakeOrders(size) {
    var orders = [];
    for (var i = 1; i <= size; i++) {
      orders.push({
        id: i,
        customer: "Cliente " + i,
        total: Math.floor(Math.random() * 900) + 100,
        status: randomStatus(),
        updatedAt: Date.now() - Math.floor(Math.random() * 1000000)
      });
    }
    return orders;
  }

  // Situação de API ruim: latência variável, erro intermitente e respostas fora de ordem
  function fakeFetchOrders() {
    metrics.fetchCount++;

    return new Promise(function (resolve, reject) {
      var latency = Math.floor(Math.random() * 1200) + 150;
      var shouldFail = Math.random() < 0.18;

      setTimeout(function () {
        if (shouldFail) {
          return reject(new Error("Falha transitória na API"));
        }

        // Gera novo payload sempre, aumentando instabilidade
        resolve(createFakeOrders(300));
      }, latency);
    });
  }

  function renderStats(filtered) {
    statsEl.innerHTML =
      "Pedidos carregados: <strong>" + allOrders.length + "</strong> | " +
      "Visíveis: <strong>" + filtered.length + "</strong> | " +
      "Fetches: <strong>" + metrics.fetchCount + "</strong> | " +
      "Renders: <strong>" + metrics.renderCount + "</strong> | " +
      "Handlers: <strong>" + metrics.clickHandlersBound + "</strong> | " +
      "Erros: <strong>" + metrics.errors + "</strong> | " +
      "Último render: <strong>" + metrics.lastRenderMs + "ms</strong>";
  }

  function renderOrders() {
    var start = performance.now();
    metrics.renderCount++;

    var filtered = allOrders.filter(function (order) {
      var matchQuery = order.customer.toLowerCase().indexOf(currentQuery.toLowerCase()) !== -1;
      var matchStatus = currentStatus === "all" || order.status === currentStatus;
      return matchQuery && matchStatus;
    });

    // Re-render completo sempre
    var html = "";
    for (var i = 0; i < filtered.length; i++) {
      var item = filtered[i];
      html +=
        '<div class="card">' +
          '<div>' +
            "<div><strong>#" + item.id + "</strong> - " + item.customer + "</div>" +
            '<div class="small">Total: R$ ' + item.total + " | Atualizado: " + new Date(item.updatedAt).toLocaleTimeString("pt-BR") + "</div>" +
          "</div>" +
          '<div>' +
            '<span class="status ' + item.status + '">' + item.status + "</span> " +
            '<button class="details-btn" data-id="' + item.id + '">Detalhes</button> ' +
            '<button class="status-btn" data-id="' + item.id + '">Próximo status</button>' +
          "</div>" +
        "</div>";
    }

    orderListEl.innerHTML = html;

    // Erro clássico: rebinda listeners a cada render
    var detailsButtons = document.querySelectorAll(".details-btn");
    var statusButtons = document.querySelectorAll(".status-btn");

    for (var j = 0; j < detailsButtons.length; j++) {
      metrics.clickHandlersBound++;
      detailsButtons[j].addEventListener("click", function (event) {
        var id = Number(event.target.getAttribute("data-id"));
        var order = allOrders.find(function (o) { return o.id === id; });
        alert("Pedido #" + id + " | Cliente: " + order.customer + " | Status: " + order.status);
      });
    }

    for (var k = 0; k < statusButtons.length; k++) {
      metrics.clickHandlersBound++;
      statusButtons[k].addEventListener("click", function (event) {
        var id = Number(event.target.getAttribute("data-id"));
        var order = allOrders.find(function (o) { return o.id === id; });
        if (!order) return;

        var nextMap = {
          pending: "processing",
          processing: "completed",
          completed: "completed",
          canceled: "pending"
        };

        order.status = nextMap[order.status] || "pending";
        order.updatedAt = Date.now();
        renderOrders();
      });
    }

    metrics.lastRenderMs = Math.round(performance.now() - start);
    renderStats(filtered);
  }

  function loadOrders() {
    // Sem controle de concorrência: chamadas podem se atropelar
    fakeFetchOrders()
      .then(function (orders) {
        allOrders = orders;
        renderOrders();
        log("Pedidos carregados com sucesso.");
      })
      .catch(function (error) {
        metrics.errors++;
        log("Erro ao carregar pedidos: " + error.message);
      });
  }

  // Busca sem debounce
  searchEl.addEventListener("input", function () {
    currentQuery = searchEl.value;
    renderOrders();
    loadOrders(); // piora: busca aciona render e fetch
  });

  statusFilterEl.addEventListener("change", function () {
    currentStatus = statusFilterEl.value;
    renderOrders();
  });

  refreshBtnEl.addEventListener("click", function () {
    loadOrders();
  });

  function startPolling() {
    // Erro clássico: múltiplos intervalos sem proteção
    var intervalId = setInterval(function () {
      loadOrders();
    }, 5000);

    activeIntervals.push(intervalId);
    log("Polling iniciado. Total de intervalos: " + activeIntervals.length);
  }

  function boot() {
    allOrders = createFakeOrders(300);
    renderOrders();
    loadOrders();
    startPolling();

    // Erro intencional: outro polling concorrente
    setTimeout(function () {
      startPolling();
    }, 8000);
  }

  boot();
})();