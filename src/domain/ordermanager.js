export class OrderManager {
  constructor() {
    this._orders = [];
  }

  addOrder(order) {
    this._orders.push(order);
  }

  getOrders() {
    return this._orders;
  }

  getCurrentOrder() {
    return this._orders.length > 0 ? this._orders[0] : null;
  }

  clearCurrentOrder() {
    if (this._orders.length > 0) {
      this._orders.shift();
    }
  }

  clearAll() {
    this._orders = [];
  }

  hasOrders() {
    return this._orders.length > 0;
  }

  serialize() {
    return this._orders.map((order) => ({
      action: order.action,
      symbol: order.symbol,
      name: order.name,
      price: order.price,
      type: order.type,
    }));
  }

  deserialize(data) {
    if (!Array.isArray(data)) {
      return;
    }
    this._orders = data.map((order) => ({
      action: order.action || "BUY",
      symbol: order.symbol || "",
      name: order.name || "",
      price: order.price || 0,
      type: order.type || "CRYPTO",
    }));
  }
}
