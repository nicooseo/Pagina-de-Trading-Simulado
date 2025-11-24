import { Account } from "../domain/account.js";
import { Asset } from "../domain/asset.js";

var assetSymbolEl = document.getElementById("asset-symbol");
var assetNameEl = document.getElementById("asset-name");
var assetPriceEl = document.getElementById("asset-price");
var qtyInput = document.getElementById("qty-input");
var orderTotalEl = document.getElementById("order-total");
var orderCostsEl = document.getElementById("order-costs");
var orderEstimatedBalanceEl = document.getElementById("order-estimated-balance");
var btnConfirm = document.getElementById("btn-confirm");
var btnCancel = document.getElementById("btn-cancel");
var alerts = document.getElementById("alerts");
var topBalanceEl = document.getElementById("top-balance-order");
var pageTitleEl = document.getElementById("page-title");

var ORDER_KEY = "orderRequest";
var ACCOUNT_STORAGE_KEY = "simAccount";
var DEFAULT_BALANCE = 10000;

var order = null;
var account = null;

function appendAlert(message, type) {
  var w = document.createElement("div");
  w.innerHTML =
    '<div class="alert alert-' +
    type +
    ' alert-dismissible" role="alert">' +
    message +
    '<button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>' +
    "</div>";
  alerts.appendChild(w);
}

function formatCurrency(v) {
  return "$ " + Number(v).toFixed(2);
}

function loadOrder() {
  var raw = localStorage.getItem(ORDER_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch (e) {
    return null;
  }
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
        return t;
      })
    };
    localStorage.setItem(ACCOUNT_STORAGE_KEY, JSON.stringify(plain));
  } catch (e) {
    console.error("save account", e);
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
    console.error("load account", e);
    var ini2Raw = localStorage.getItem("initialSimBalance");
    var ini2 = parseFloat(ini2Raw);
    if (isNaN(ini2) || ini2 <= 0) {
      ini2 = DEFAULT_BALANCE;
    }
    account = new Account("Cuenta", "SIMULADO", ini2);
    saveAccountToStorage();
  }
}

function updateTotals() {
  var q = parseFloat(qtyInput.value) || 0;
  var price = order ? order.price : 0;
  var total = q * price;
  var balance = account ? account.getBalance() : 0;

  orderTotalEl.innerText = formatCurrency(total);

  var costs = total * 0.015; 
  orderCostsEl.innerText = formatCurrency(costs);

  var est = balance;
  if (order) {
    if (order.action === "BUY") {
      est = balance - total;
    } else if (order.action === "SELL") {
      est = balance + total;
    }
  }
  orderEstimatedBalanceEl.innerText = formatCurrency(est);
}

function init() {
  order = loadOrder();
  if (!order) {
    window.location.href = "./trade.html";
    return;
  }

  loadAccountFromStorage();

  assetSymbolEl.innerText = order.symbol;
  assetNameEl.innerText = order.name;
  assetPriceEl.innerText = formatCurrency(order.price);
  topBalanceEl.innerText = formatCurrency(account.getBalance());

  if (pageTitleEl) {
    if (order.action === "BUY") {
      pageTitleEl.innerText = "Orden de compra";
    } else if (order.action === "SELL") {
      pageTitleEl.innerText = "Orden de venta";
    }
  }

  updateTotals();

  qtyInput.addEventListener("input", updateTotals);
  btnCancel.addEventListener("click", function () {
    window.location.href = "./trade.html";
  });
  btnConfirm.addEventListener("click", onConfirm);
}

function onConfirm() {
  var q = parseFloat(qtyInput.value);
  if (isNaN(q) || q <= 0) {
    appendAlert("Cantidad inválida", "danger");
    return;
  }
  try {
    var a = new Asset(order.symbol, order.name, order.type || "CRYPTO", order.price);
    if (order.action === "BUY") {
      account.buy(a, q);
      appendAlert(
        "Compra ejecutada: " +
          q +
          " " +
          a.symbol +
          " a " +
          formatCurrency(a.price),
        "success"
      );
    } else if (order.action === "SELL") {
      var pos = account.findPositionBySymbol(order.symbol);
      if (!pos) {
        appendAlert("No existe posición para vender", "danger");
        return;
      }
      if (q > pos.quantity) {
        appendAlert("No podés vender más de lo que tenés", "danger");
        return;
      }
      pos.applySell(q);
      var total = q * order.price;
      account.balance = account.balance + total;
      var trade = {
        assetSymbol: order.symbol,
        type: "VENTA",
        quantity: q,
        price: order.price,
        total: total,
        timestamp: new Date()
      };
      account.getTrades().push(trade);
      appendAlert(
        "Venta ejecutada: " +
          q +
          " " +
          order.symbol +
          " a " +
          formatCurrency(order.price),
        "success"
      );
    }
    saveAccountToStorage();
    localStorage.removeItem(ORDER_KEY);
    setTimeout(function () {
      window.location.href = "./trade.html";
    }, 800);
  } catch (e) {
    appendAlert(e.message || e, "danger");
  }
}

init();
