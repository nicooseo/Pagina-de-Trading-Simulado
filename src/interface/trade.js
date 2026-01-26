import { Account } from "../domain/account.js";
import { Asset } from "../domain/asset.js";

let assetNameEl = document.getElementById("asset-name");
let assetDetailEl = document.getElementById("asset-detail");
let balanceEl = document.getElementById("balance");
let topBalanceEl = document.getElementById("top-balance");
let portfolioValueEl = document.getElementById("portfolio-value");
let positionsList = document.getElementById("positions-list");
let tradesList = document.getElementById("trades-list");
let alerts = document.getElementById("alerts");
let assetListEl = document.getElementById("asset-list");
let assetSearchEl = document.getElementById("asset-search");
let compareSection = document.getElementById("compare-section");
let btnClearCompare = document.getElementById("btn-clear-compare");
let assetPriceMainEl = document.getElementById("asset-price-main");
let fundsAmountEl = document.getElementById("funds-amount");
let btnDeposit = document.getElementById("btn-deposit");
let btnWithdraw = document.getElementById("btn-withdraw");
let btnExportCsv = document.getElementById("btn-export-csv");

let cryptoAssets = [
  { symbol: "BTC", name: "Bitcoin", type: "CRYPTO", price: 80000 },
  { symbol: "ETH", name: "Ethereum", type: "CRYPTO", price: 3500 },
  { symbol: "LTC", name: "Litecoin", type: "CRYPTO", price: 85 },
  { symbol: "XRP", name: "Ripple", type: "CRYPTO", price: 0.6 },
  { symbol: "ADA", name: "Cardano", type: "CRYPTO", price: 0.95 },
  { symbol: "DOGE", name: "Dogecoin", type: "CRYPTO", price: 0.08 },
];

let compareList = [];

let rawSelected = localStorage.getItem("selectedInstrument");
let selected = null;
if (rawSelected) {
  try {
    selected = JSON.parse(rawSelected);
  } catch {
    selected = null;
  }
}

let DEFAULT_BALANCE = 10000;
let ACCOUNT_STORAGE_KEY = "simAccount";
let account = null;

function formatCurrency(v) {
  return "$ " + Number(v).toFixed(2);
}

function appendAlert(message, type) {
  let wrapper = document.createElement("div");
  wrapper.innerHTML = [
    '<div class="alert alert-' +
      type +
      ' alert-dismissible fade show" role="alert">',
    "  <div>" + message + "</div>",
    '  <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>',
    "</div>",
  ].join("");
  let alertEl = wrapper.firstChild;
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
    let plain = {
      name: account.name,
      mode: account.mode,
      balance: account.balance,
      positions: account.getPositions().map(function (p) {
        return {
          asset: {
            symbol: p.asset.symbol,
            name: p.asset.name,
            type: p.asset.type,
            price: p.asset.price,
          },
          quantity: p.quantity,
          avgPrice: p.avgPrice,
        };
      }),
      trades: account.getTrades().map(function (t) {
        return {
          assetSymbol: t.assetSymbol,
          type: t.type,
          quantity: t.quantity,
          price: t.price,
          total: t.total,
          timestamp: t.timestamp,
        };
      }),
    };
    localStorage.setItem(ACCOUNT_STORAGE_KEY, JSON.stringify(plain));
  } catch (e) {
    console.error("Error guardando cuenta en storage", e);
  }
}

// eslint-disable-next-line max-statements
function loadAccountFromStorage() {
  let raw = localStorage.getItem(ACCOUNT_STORAGE_KEY);
  if (!raw) {
    let iniRaw = localStorage.getItem("initialSimBalance");
    let ini = parseFloat(iniRaw);
    if (isNaN(ini) || ini <= 0) {
      ini = DEFAULT_BALANCE;
    }
    account = new Account("Cuenta", "SIMULADO", ini);
    saveAccountToStorage();
    return;
  }
  try {
    let obj = JSON.parse(raw);
    let bal = typeof obj.balance === "number" ? obj.balance : DEFAULT_BALANCE;
    account = new Account(obj.name || "Cuenta", obj.mode || "SIMULADO", bal);

    if (Array.isArray(obj.positions)) {
      obj.positions.forEach(function (p) {
        let a = new Asset(
          p.asset.symbol,
          p.asset.name,
          p.asset.type,
          p.asset.price,
        );
        let pos = {
          asset: a,
          quantity: p.quantity,
          avgPrice: p.avgPrice,
          getPnL: function () {
            return (this.asset.price - this.avgPrice) * this.quantity;
          },
          applyBuy: function (q, price) {
            let totalAct = this.quantity * this.avgPrice;
            let totalNew = q * price;
            let newQty = this.quantity + q;
            this.avgPrice = (totalAct + totalNew) / newQty;
            this.quantity = newQty;
          },
          applySell: function (q) {
            this.quantity = this.quantity - q;
          },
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
    let ini2Raw = localStorage.getItem("initialSimBalance");
    let ini2 = parseFloat(ini2Raw);
    if (isNaN(ini2) || ini2 <= 0) {
      ini2 = DEFAULT_BALANCE;
    }
    account = new Account("Cuenta", "SIMULADO", ini2);
    saveAccountToStorage();
  }
}

let currentAsset = null;

function renderAssetList(filter) {
  assetListEl.innerHTML = "";
  let arr = cryptoAssets.slice();
  if (filter) {
    let f = filter.toLowerCase();
    let tmp = [];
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
    let liEmpty = document.createElement("li");
    liEmpty.className = "list-group-item text-muted";
    liEmpty.innerText = "No se encontraron activos.";
    assetListEl.appendChild(liEmpty);
    return;
  }

  // eslint-disable-next-line max-statements
  arr.forEach(function (a) {
    let li = document.createElement("li");
    li.className =
      "list-group-item d-flex justify-content-between align-items-start";
    li.innerHTML =
      "<div>" +
      '<div class="fw-semibold">' +
      a.symbol +
      " — " +
      a.name +
      "</div>" +
      '<div class="small-muted">Precio: ' +
      formatCurrency(a.price) +
      "</div>" +
      "</div>";

    let actions = document.createElement("div");

    let btnBuyLocal = document.createElement("button");
    btnBuyLocal.className = "btn btn-sm btn-success me-1";
    btnBuyLocal.innerHTML = '<span class="bi bi-cart-plus"></span> Comprar';
    btnBuyLocal.addEventListener("click", function () {
      buyAsset(a.symbol);
    });

    let btnSellLocal = document.createElement("button");
    btnSellLocal.className = "btn btn-sm btn-danger me-1";
    btnSellLocal.innerHTML = '<span class="bi bi-cash-coin"></span> Vender';
    btnSellLocal.addEventListener("click", function () {
      sellAsset(a.symbol);
    });

    let btnCmp = document.createElement("button");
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
  let found = null;
  for (let i = 0; i < cryptoAssets.length; i++) {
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
  assetDetailEl.innerText =
    "Criptomoneda utilizada para simulación de operaciones.";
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
    appendAlert(
      "Máximo 2 activos para comparar. Limpiar para agregar otros.",
      "warning",
    );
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

  let items = [];
  compareList.forEach(function (s) {
    for (let i = 0; i < cryptoAssets.length; i++) {
      if (cryptoAssets[i].symbol === s) {
        items.push(cryptoAssets[i]);
        break;
      }
    }
  });

  items.forEach(function (it) {
    let card = document.createElement("div");
    card.className = "card p-2";
    card.style.minWidth = "140px";
    card.innerHTML =
      '<div class="fw-semibold">' +
      it.symbol +
      "</div>" +
      '<div class="small-muted">' +
      it.name +
      "</div>" +
      '<div class="mt-2">' +
      formatCurrency(it.price) +
      "</div>";
    compareSection.appendChild(card);
  });

  if (items.length === 2) {
    let ratio = items[0].price / items[1].price;
    let rdiv = document.createElement("div");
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
  let found = null;
  for (let i = 0; i < cryptoAssets.length; i++) {
    if (cryptoAssets[i].symbol === sym) {
      found = cryptoAssets[i];
      break;
    }
  }
  if (!found) {
    appendAlert("Activo no encontrado: " + sym, "danger");
    return;
  }
  let req = {
    action: "BUY",
    symbol: found.symbol,
    name: found.name,
    price: found.price,
  };
  localStorage.setItem("orderRequest", JSON.stringify(req));
  window.location.href = "./order.html";
}

function sellAsset(sym) {
  let found = null;
  for (let i = 0; i < cryptoAssets.length; i++) {
    if (cryptoAssets[i].symbol === sym) {
      found = cryptoAssets[i];
      break;
    }
  }
  if (!found) {
    appendAlert("Activo no encontrado: " + sym, "danger");
    return;
  }
  let req = {
    action: "SELL",
    symbol: found.symbol,
    name: found.name,
    price: found.price,
  };
  localStorage.setItem("orderRequest", JSON.stringify(req));
  window.location.href = "./order.html";
}

function renderPositions() {
  positionsList.innerHTML = "";
  let pos = account.getPositions();
  let total = 0;

  if (pos.length === 0) {
    let li0 = document.createElement("li");
    li0.className = "list-group-item text-muted";
    li0.innerText = "No hay posiciones abiertas.";
    positionsList.appendChild(li0);
    portfolioValueEl.innerText = formatCurrency(0);
    return;
  }

  pos.forEach(function (p) {
    let value = p.asset.price * p.quantity;
    total += value;
    let li = document.createElement("li");
    li.className =
      "list-group-item d-flex justify-content-between align-items-start";
    li.innerHTML =
      "<div>" +
      '<div class="fw-semibold">' +
      p.asset.symbol +
      " — " +
      p.asset.name +
      "</div>" +
      '<div class="small-muted">Cantidad: ' +
      p.quantity +
      " · Costo promedio: $ " +
      p.avgPrice.toFixed(2) +
      "</div>" +
      "</div>" +
      '<div class="text-end">' +
      "<div>" +
      formatCurrency(value) +
      "</div>" +
      '<div class="small-muted">P&L: $ ' +
      p.getPnL().toFixed(2) +
      "</div>" +
      "</div>";
    positionsList.appendChild(li);
  });

  portfolioValueEl.innerText = formatCurrency(total);
}

function renderTrades() {
  tradesList.innerHTML = "";
  let trades = account.getTrades();
  if (trades.length === 0) {
    let li0 = document.createElement("li");
    li0.className = "list-group-item text-muted";
    li0.innerText = "No hay operaciones registradas.";
    tradesList.appendChild(li0);
    return;
  }

  for (let i = trades.length - 1; i >= 0; i--) {
    let t = trades[i];
    let li = document.createElement("li");
    li.className = "list-group-item";
    let ts = new Date(t.timestamp).toLocaleString();
    li.innerHTML =
      '<div class="d-flex justify-content-between">' +
      "<div>" +
      "<div><strong>" +
      t.type +
      "</strong> " +
      (t.assetSymbol || "-") +
      "</div>" +
      '<div class="small-muted">Cantidad: ' +
      (t.quantity || 0) +
      " · Precio: $ " +
      (t.price ? t.price.toFixed(2) : "0.00") +
      "</div>" +
      "</div>" +
      '<div class="text-end small-muted">' +
      ts +
      "<div>" +
      formatCurrency(t.total || 0) +
      "</div>" +
      "</div>" +
      "</div>";
    tradesList.appendChild(li);
  }
}

// eslint-disable-next-line max-statements
function renderBalance() {
  let v = formatCurrency(account.getBalance());
  if (balanceEl) {
    balanceEl.innerText = v;
  }
  if (topBalanceEl) {
    topBalanceEl.innerText = v;
  }

  let portfolioValueCardEl = document.getElementById("portfolio-value-card");
  let portfolioQtyCardEl = document.getElementById("portfolio-qty-card");
  let tradesCountEl = document.getElementById("trades-count");
  let assetCountCarteraEl = document.getElementById("asset-count-cartera");

  if (portfolioValueCardEl) {
    let total = 0;
    account.getPositions().forEach(function (p) {
      total += p.asset.price * p.quantity;
    });
    portfolioValueCardEl.innerText = formatCurrency(total);
  }

  if (portfolioQtyCardEl) {
    portfolioQtyCardEl.innerText =
      account.getPositions().length + " posiciones";
  }

  if (tradesCountEl) {
    tradesCountEl.innerText = account.getTrades().length;
  }

  if (assetCountCarteraEl) {
    assetCountCarteraEl.innerText = cryptoAssets.length;
  }
}

function depositFunds() {
  let vRaw = fundsAmountEl.value.trim();
  let v = parseFloat(vRaw);
  if (isNaN(v) || v <= 0) {
    appendAlert("Ingrese un monto válido para depositar.", "danger");
    return;
  }
  account.balance = account.balance + v;
  let trade = {
    assetSymbol: "-",
    type: "DEPOSITO",
    quantity: 0,
    price: 0,
    total: v,
    timestamp: new Date(),
  };
  account.getTrades().push(trade);
  saveAccountToStorage();
  renderBalance();
  renderTrades();
  fundsAmountEl.value = "";
  appendAlert("Depósito registrado correctamente.", "success");
}

// eslint-disable-next-line max-statements
function withdrawFunds() {
  let vRaw = fundsAmountEl.value.trim();
  let v = parseFloat(vRaw);
  if (isNaN(v) || v <= 0) {
    appendAlert("Ingrese un monto válido para retirar.", "danger");
    return;
  }
  if (v > account.getBalance()) {
    appendAlert("Saldo insuficiente para realizar el retiro.", "danger");
    return;
  }
  account.balance = account.balance - v;
  let trade = {
    assetSymbol: "-",
    type: "RETIRO",
    quantity: 0,
    price: 0,
    total: v,
    timestamp: new Date(),
  };
  account.getTrades().push(trade);
  saveAccountToStorage();
  renderBalance();
  renderTrades();
  fundsAmountEl.value = "";
  appendAlert("Retiro registrado correctamente.", "success");
}

// eslint-disable-next-line max-statements
function exportTradesToCsv() {
  let trades = account.getTrades();
  if (!trades || trades.length === 0) {
    appendAlert("No hay operaciones para exportar.", "info");
    return;
  }

  let lines = [];
  lines.push("tipo,activo,cantidad,precio,total,fecha");
  trades.forEach(function (t) {
    let tipo = t.type || "";
    let act = t.assetSymbol || "";
    let qty = t.quantity || 0;
    let price = t.price || 0;
    let total = t.total || 0;
    let fecha = t.timestamp ? new Date(t.timestamp).toISOString() : "";
    let line =
      tipo + "," + act + "," + qty + "," + price + "," + total + "," + fecha;
    lines.push(line);
  });

  let csvContent = lines.join("\n");
  let blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  let url = URL.createObjectURL(blob);
  let link = document.createElement("a");
  link.href = url;
  link.download = "historial_operaciones.csv";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

assetSearchEl.addEventListener("input", function () {
  let v = assetSearchEl.value.trim();
  renderAssetList(v);
});

// eslint-disable-next-line max-statements
function init() {
  loadAccountFromStorage();

  if (selected && selected.name) {
    let foundSym = null;
    for (let i = 0; i < cryptoAssets.length; i++) {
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
