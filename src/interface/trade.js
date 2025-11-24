import { Account } from "../domain/account.js";
import { Asset } from "../domain/asset.js";


var assetNameEl = document.getElementById("asset-name");
var assetDetailEl = document.getElementById("asset-detail");
var balanceEl = document.getElementById("balance");
var topBalanceEl = document.getElementById("top-balance");
var portfolioValueEl = document.getElementById("portfolio-value");
var positionsList = document.getElementById("positions-list");
var tradesList = document.getElementById("trades-list");
var alerts = document.getElementById("alerts");
var assetListEl = document.getElementById("asset-list");
var assetSearchEl = document.getElementById("asset-search");
var compareSection = document.getElementById("compare-section");
var btnClearCompare = document.getElementById("btn-clear-compare");
var assetPriceMainEl = document.getElementById("asset-price-main");
var fundsAmountEl = document.getElementById("funds-amount");
var btnDeposit = document.getElementById("btn-deposit");
var btnWithdraw = document.getElementById("btn-withdraw");
var btnExportCsv = document.getElementById("btn-export-csv");


var cryptoAssets = [
  { symbol: "BTC", name: "Bitcoin", type: "CRYPTO", price: 60000 },
  { symbol: "ETH", name: "Ethereum", type: "CRYPTO", price: 3500 },
  { symbol: "LTC", name: "Litecoin", type: "CRYPTO", price: 85 },
  { symbol: "XRP", name: "Ripple", type: "CRYPTO", price: 0.6 },
  { symbol: "ADA", name: "Cardano", type: "CRYPTO", price: 0.95 },
  { symbol: "DOGE", name: "Dogecoin", type: "CRYPTO", price: 0.08 }
];


var compareList = [];


var rawSelected = localStorage.getItem("selectedInstrument");
var selected = null;
if (rawSelected) {
  try { selected = JSON.parse(rawSelected); } catch (e) { selected = null; }
}


var DEFAULT_BALANCE = 10000;
var ACCOUNT_STORAGE_KEY = "simAccount";
var account = null;


function formatCurrency(v) {
  return "$ " + Number(v).toFixed(2);
}

function appendAlert(message, type) {
  var wrapper = document.createElement("div");
  wrapper.innerHTML = [
    '<div class="alert alert-' + type + ' alert-dismissible fade show" role="alert">',
    "  <div>" + message + "</div>",
    '  <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>',
    "</div>"
  ].join("");
  var alertEl = wrapper.firstChild;
  alerts.appendChild(alertEl);
  setTimeout(function () {
    alertEl.classList.add("fade-out");
    setTimeout(function () {
      if (alertEl.parentNode) alertEl.parentNode.removeChild(alertEl);
    }, 600);
  }, 2500);
}


function saveAccountToStorage() {
  try {
    var plain = {
      name: account.name,
      mode: account.mode,
      balance: account.balance,
      positions: account.getPositions().map(function (p) {
        return {
          asset: {
            symbol: p.asset.symbol,
            name: p.asset.name,
            type: p.asset.type,
            price: p.asset.price
          },
          quantity: p.quantity,
          avgPrice: p.avgPrice
        };
      }),
      trades: account.getTrades().map(function (t) {
        return {
          assetSymbol: t.assetSymbol,
          type: t.type,
          quantity: t.quantity,
          price: t.price,
          total: t.total,
          timestamp: t.timestamp
        };
      })
    };
    localStorage.setItem(ACCOUNT_STORAGE_KEY, JSON.stringify(plain));
  } catch (e) {
    console.error("Error guardando cuenta en storage", e);
  }
}

function loadAccountFromStorage() {
  var raw = localStorage.getItem(ACCOUNT_STORAGE_KEY);
  if (!raw) {
    var iniRaw = localStorage.getItem("initialSimBalance");
    var ini = parseFloat(iniRaw);
    if (isNaN(ini) || ini <= 0) {
      ini = DEFAULT_BALANCE;
    }
    account = new Account("Cuenta", "SIMULADO", ini);
    saveAccountToStorage();
    return;
  }
  try {
    var obj = JSON.parse(raw);
    var bal = typeof obj.balance === "number" ? obj.balance : DEFAULT_BALANCE;
    account = new Account(obj.name || "Cuenta", obj.mode || "SIMULADO", bal);

    if (Array.isArray(obj.positions)) {
      obj.positions.forEach(function (p) {
        var a = new Asset(p.asset.symbol, p.asset.name, p.asset.type, p.asset.price);
        var pos = {
          asset: a,
          quantity: p.quantity,
          avgPrice: p.avgPrice,
          getPnL: function () {
            return (this.asset.price - this.avgPrice) * this.quantity;
          },
          applyBuy: function (q, price) {
            var totalAct = this.quantity * this.avgPrice;
            var totalNew = q * price;
            var newQty = this.quantity + q;
            this.avgPrice = (totalAct + totalNew) / newQty;
            this.quantity = newQty;
          },
          applySell: function (q) {
            this.quantity = this.quantity - q;
          }
        };
        account.getPositions().push(pos);
      });
    }
    if (Array.isArray(obj.trades)) {
      obj.trades.forEach(function (t) {
        account.getTrades().push(t);
      });
    }
  } catch (e) {
    console.error("Error leyendo cuenta de storage, creando nueva", e);
    var ini2Raw = localStorage.getItem("initialSimBalance");
    var ini2 = parseFloat(ini2Raw);
    if (isNaN(ini2) || ini2 <= 0) {
      ini2 = DEFAULT_BALANCE;
    }
    account = new Account("Cuenta", "SIMULADO", ini2);
    saveAccountToStorage();
  }
}


var currentAsset = null;


function renderAssetList(filter) {
  assetListEl.innerHTML = "";
  var arr = cryptoAssets.slice();
  if (filter) {
    var f = filter.toLowerCase();
    var tmp = [];
    arr.forEach(function (a) {
      if (
        a.symbol.toLowerCase().indexOf(f) !== -1 ||
        a.name.toLowerCase().indexOf(f) !== -1
      ) {
        tmp.push(a);
      }
    });
    arr = tmp;
  }

  if (arr.length === 0) {
    var liEmpty = document.createElement("li");
    liEmpty.className = "list-group-item text-muted";
    liEmpty.innerText = "No se encontraron activos.";
    assetListEl.appendChild(liEmpty);
    return;
  }

  arr.forEach(function (a) {
    var li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between align-items-start";
    li.innerHTML =
      '<div>' +
      '<div class="fw-semibold">' + a.symbol + " — " + a.name + "</div>" +
      '<div class="small-muted">Precio: ' + formatCurrency(a.price) + "</div>" +
      "</div>";

    var actions = document.createElement("div");

    var btnBuyLocal = document.createElement("button");
    btnBuyLocal.className = "btn btn-sm btn-success me-1";
    btnBuyLocal.innerHTML = '<span class="bi bi-cart-plus"></span> Comprar';
    btnBuyLocal.addEventListener("click", function () {
      buyAsset(a.symbol);
    });

    var btnSellLocal = document.createElement("button");
    btnSellLocal.className = "btn btn-sm btn-danger me-1";
    btnSellLocal.innerHTML = '<span class="bi bi-cash-coin"></span> Vender';
    btnSellLocal.addEventListener("click", function () {
      sellAsset(a.symbol);
    });

    var btnCmp = document.createElement("button");
    btnCmp.className = "btn btn-sm btn-outline-secondary";
    btnCmp.innerHTML = '<span class="bi bi-bar-chart"></span> Comparar';
    btnCmp.addEventListener("click", function () {
      addToCompare(a.symbol);
    });

    actions.appendChild(btnBuyLocal);
    actions.appendChild(btnSellLocal);
    actions.appendChild(btnCmp);
    li.appendChild(actions);
    assetListEl.appendChild(li);
  });
}


function selectAsset(sym) {
  var found = null;
  for (var i = 0; i < cryptoAssets.length; i++) {
    if (cryptoAssets[i].symbol === sym) {
      found = cryptoAssets[i];
      break;
    }
  }
  if (!found) {
    appendAlert("Activo no encontrado: " + sym, "danger");
    return;
  }

  currentAsset = new Asset(found.symbol, found.name, found.type, found.price);
  assetNameEl.innerText = currentAsset.symbol + " — " + currentAsset.name;
  assetDetailEl.innerText = "Criptomoneda utilizada para simulación de operaciones.";
  if (assetPriceMainEl) {
    assetPriceMainEl.innerText = formatCurrency(currentAsset.price);
  }
}


function addToCompare(sym) {
  if (compareList.indexOf(sym) !== -1) {
    appendAlert(sym + " ya está en la lista de comparación", "info");
    return;
  }
  if (compareList.length >= 2) {
    appendAlert("Máximo 2 activos para comparar. Limpiar para agregar otros.", "warning");
    return;
  }
  compareList.push(sym);
  renderCompare();
}

function clearCompare() {
  compareList = [];
  renderCompare();
}

function renderCompare() {
  compareSection.innerHTML = "";
  if (compareList.length === 0) {
    compareSection.innerHTML =
      '<div class="small-muted">No hay activos seleccionados para comparar.</div>';
    return;
  }

  var items = [];
  compareList.forEach(function (s) {
    for (var i = 0; i < cryptoAssets.length; i++) {
      if (cryptoAssets[i].symbol === s) {
        items.push(cryptoAssets[i]);
        break;
      }
    }
  });

  items.forEach(function (it) {
    var card = document.createElement("div");
    card.className = "card p-2";
    card.style.minWidth = "140px";
    card.innerHTML =
      '<div class="fw-semibold">' + it.symbol + "</div>" +
      '<div class="small-muted">' + it.name + "</div>" +
      '<div class="mt-2">' + formatCurrency(it.price) + "</div>";
    compareSection.appendChild(card);
  });

  if (items.length === 2) {
    var ratio = items[0].price / items[1].price;
    var rdiv = document.createElement("div");
    rdiv.className = "mt-2 w-100";
    rdiv.innerHTML =
      '<div class="small-muted">Relación ' +
      items[0].symbol +
      "/" +
      items[1].symbol +
      ": <strong>" +
      ratio.toFixed(4) +
      "</strong></div>";
    compareSection.appendChild(rdiv);
  }
}


function buyAsset(sym) {
  var found = null;
  for (var i = 0; i < cryptoAssets.length; i++) {
    if (cryptoAssets[i].symbol === sym) { found = cryptoAssets[i]; break; }
  }
  if (!found) {
    appendAlert("Activo no encontrado: " + sym, "danger");
    return;
  }
  var req = { action: "BUY", symbol: found.symbol, name: found.name, price: found.price };
  localStorage.setItem("orderRequest", JSON.stringify(req));
  window.location.href = "./order.html";
}

function sellAsset(sym) {
  var found = null;
  for (var i = 0; i < cryptoAssets.length; i++) {
    if (cryptoAssets[i].symbol === sym) { found = cryptoAssets[i]; break; }
  }
  if (!found) {
    appendAlert("Activo no encontrado: " + sym, "danger");
    return;
  }
  var req = { action: "SELL", symbol: found.symbol, name: found.name, price: found.price };
  localStorage.setItem("orderRequest", JSON.stringify(req));
  window.location.href = "./order.html";
}


function renderPositions() {
  positionsList.innerHTML = "";
  var pos = account.getPositions();
  var total = 0;

  if (pos.length === 0) {
    var li0 = document.createElement("li");
    li0.className = "list-group-item text-muted";
    li0.innerText = "No hay posiciones abiertas.";
    positionsList.appendChild(li0);
    portfolioValueEl.innerText = formatCurrency(0);
    return;
  }

  pos.forEach(function (p) {
    var value = p.asset.price * p.quantity;
    total += value;
    var li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between align-items-start";
    li.innerHTML =
      '<div>' +
      '<div class="fw-semibold">' + p.asset.symbol + " — " + p.asset.name + "</div>" +
      '<div class="small-muted">Cantidad: ' + p.quantity +
      " · Costo promedio: $ " + p.avgPrice.toFixed(2) + "</div>" +
      "</div>" +
      '<div class="text-end">' +
      "<div>" + formatCurrency(value) + "</div>" +
      '<div class="small-muted">P&L: $ ' + p.getPnL().toFixed(2) + "</div>" +
      "</div>";
    positionsList.appendChild(li);
  });

  portfolioValueEl.innerText = formatCurrency(total);
}

function renderTrades() {
  tradesList.innerHTML = "";
  var trades = account.getTrades();
  if (trades.length === 0) {
    var li0 = document.createElement("li");
    li0.className = "list-group-item text-muted";
    li0.innerText = "No hay operaciones registradas.";
    tradesList.appendChild(li0);
    return;
  }

  for (var i = trades.length - 1; i >= 0; i--) {
    var t = trades[i];
    var li = document.createElement("li");
    li.className = "list-group-item";
    var ts = new Date(t.timestamp).toLocaleString();
    li.innerHTML =
      '<div class="d-flex justify-content-between">' +
      '<div>' +
      "<div><strong>" + t.type + "</strong> " + (t.assetSymbol || "-") + "</div>" +
      '<div class="small-muted">Cantidad: ' + (t.quantity || 0) +
      " · Precio: $ " + (t.price ? t.price.toFixed(2) : "0.00") + "</div>" +
      "</div>" +
      '<div class="text-end small-muted">' +
      ts +
      "<div>" + formatCurrency(t.total || 0) + "</div>" +
      "</div>" +
      "</div>";
    tradesList.appendChild(li);
  }
}

function renderBalance() {
  var v = formatCurrency(account.getBalance());
  if (balanceEl) { balanceEl.innerText = v; }
  if (topBalanceEl) { topBalanceEl.innerText = v; }
}


function depositFunds() {
  var vRaw = fundsAmountEl.value.trim();
  var v = parseFloat(vRaw);
  if (isNaN(v) || v <= 0) {
    appendAlert("Ingrese un monto válido para depositar.", "danger");
    return;
  }
  account.balance = account.balance + v;
  var trade = {
    assetSymbol: "-",
    type: "DEPOSITO",
    quantity: 0,
    price: 0,
    total: v,
    timestamp: new Date()
  };
  account.getTrades().push(trade);
  saveAccountToStorage();
  renderBalance();
  renderTrades();
  fundsAmountEl.value = "";
  appendAlert("Depósito registrado correctamente.", "success");
}

function withdrawFunds() {
  var vRaw = fundsAmountEl.value.trim();
  var v = parseFloat(vRaw);
  if (isNaN(v) || v <= 0) {
    appendAlert("Ingrese un monto válido para retirar.", "danger");
    return;
  }
  if (v > account.getBalance()) {
    appendAlert("Saldo insuficiente para realizar el retiro.", "danger");
    return;
  }
  account.balance = account.balance - v;
  var trade = {
    assetSymbol: "-",
    type: "RETIRO",
    quantity: 0,
    price: 0,
    total: v,
    timestamp: new Date()
  };
  account.getTrades().push(trade);
  saveAccountToStorage();
  renderBalance();
  renderTrades();
  fundsAmountEl.value = "";
  appendAlert("Retiro registrado correctamente.", "success");
}


function exportTradesToCsv() {
  var trades = account.getTrades();
  if (!trades || trades.length === 0) {
    appendAlert("No hay operaciones para exportar.", "info");
    return;
  }

  var lines = [];
  lines.push("tipo,activo,cantidad,precio,total,fecha");
  trades.forEach(function (t) {
    var tipo = t.type || "";
    var act = t.assetSymbol || "";
    var qty = t.quantity || 0;
    var price = t.price || 0;
    var total = t.total || 0;
    var fecha = t.timestamp ? new Date(t.timestamp).toISOString() : "";
    var line =
      tipo + "," +
      act + "," +
      qty + "," +
      price + "," +
      total + "," +
      fecha;
    lines.push(line);
  });

  var csvContent = lines.join("\n");
  var blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  var url = URL.createObjectURL(blob);
  var link = document.createElement("a");
  link.href = url;
  link.download = "historial_operaciones.csv";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}


assetSearchEl.addEventListener("input", function () {
  var v = assetSearchEl.value.trim();
  renderAssetList(v);
});


function init() {
  loadAccountFromStorage();

  if (selected && selected.name) {
    var foundSym = null;
    for (var i = 0; i < cryptoAssets.length; i++) {
      if (
        cryptoAssets[i].name.toLowerCase() === selected.name.toLowerCase() ||
        cryptoAssets[i].symbol.toLowerCase() === selected.name.toLowerCase()
      ) {
        foundSym = cryptoAssets[i].symbol;
        break;
      }
    }
    if (foundSym) {
      selectAsset(foundSym);
    }
  }

  renderAssetList();
  renderBalance();
  renderPositions();
  renderTrades();
  renderCompare();

  btnClearCompare.addEventListener("click", function () {
    clearCompare();
  });

  if (btnDeposit) {
    btnDeposit.addEventListener("click", function () {
      depositFunds();
    });
  }
  if (btnWithdraw) {
    btnWithdraw.addEventListener("click", function () {
      withdrawFunds();
    });
  }
  if (btnExportCsv) {
    btnExportCsv.addEventListener("click", function () {
      exportTradesToCsv();
    });
  }
}

init();
