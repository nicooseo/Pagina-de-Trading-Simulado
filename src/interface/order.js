import { Asset } from "../domain/asset.js";
import { PersistenceManager } from "../domain/persistencemanager.js";

let assetSymbolEl = document.getElementById("asset-symbol");
let assetNameEl = document.getElementById("asset-name");
let assetPriceEl = document.getElementById("asset-price");
let qtyInput = document.getElementById("qty-input");
let orderTotalEl = document.getElementById("order-total");
let orderCostsEl = document.getElementById("order-costs");
let orderEstimatedBalanceEl = document.getElementById(
  "order-estimated-balance",
);
let btnConfirm = document.getElementById("btn-confirm");
let btnCancel = document.getElementById("btn-cancel");
let alerts = document.getElementById("alerts");
let topBalanceEl = document.getElementById("top-balance-order");
let pageTitleEl = document.getElementById("page-title");

let persistenceManager = new PersistenceManager();
let order = null;
let account = null;

function appendAlert(message, type) {
  let w = document.createElement("div");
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

function updateTotals() {
  let q = parseFloat(qtyInput.value) || 0;
  let price = order ? order.price : 0;
  let total = q * price;
  let balance = account ? account.getBalance() : 0;

  orderTotalEl.innerText = formatCurrency(total);

  let costs = total * 0.015;
  orderCostsEl.innerText = formatCurrency(costs);

  let est = balance;
  if (order) {
    if (order.action === "BUY") {
      est = balance - total;
    } else if (order.action === "SELL") {
      est = balance + total;
    }
  }
  orderEstimatedBalanceEl.innerText = formatCurrency(est);
}

// eslint-disable-next-line max-statements
function init() {
  persistenceManager.load();
  order = persistenceManager.getCurrentOrder();
  account = persistenceManager.getAccount();

  if (!order) {
    window.location.href = "./trade.html";
    return;
  }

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

// eslint-disable-next-line max-statements
function onConfirm() {
  let q = parseFloat(qtyInput.value);
  if (isNaN(q) || q <= 0) {
    appendAlert("Cantidad inválida", "danger");
    return;
  }
  try {
    let a = new Asset(
      order.symbol,
      order.name,
      order.type || "CRYPTO",
      order.price,
    );
    if (order.action === "BUY") {
      account.buy(a, q);
      appendAlert(
        "Compra ejecutada: " +
          q +
          " " +
          a.symbol +
          " a " +
          formatCurrency(a.price),
        "success",
      );
    } else if (order.action === "SELL") {
      let pos = account.findPositionBySymbol(order.symbol);
      if (!pos) {
        appendAlert("No existe posición para vender", "danger");
        return;
      }
      if (q > pos.getQuantity()) {
        appendAlert("No podés vender más de lo que tenés", "danger");
        return;
      }
      pos.applySell(q);
      let total = q * order.price;
      account.setBalance(account.getBalance() + total);
      let trade = {
        assetSymbol: order.symbol,
        type: "VENTA",
        quantity: q,
        price: order.price,
        total: total,
        timestamp: new Date(),
      };
      account.getTrades().push(trade);
      appendAlert(
        "Venta ejecutada: " +
          q +
          " " +
          order.symbol +
          " a " +
          formatCurrency(order.price),
        "success",
      );
    }
    persistenceManager.setAccount(account);
    persistenceManager.clearCurrentOrder();
    persistenceManager.save();
    setTimeout(function () {
      window.location.href = "./trade.html";
    }, 800);
  } catch (e) {
    appendAlert(e.message || e, "danger");
  }
}

init();
