import { Position } from "./position.js";

export class Account {
  constructor(name, mode, initialBalance) {
    this._name = name;
    this._mode = mode;
    this._balance = initialBalance;
    this._positions = [];
    this._trades = [];
  }

  getName() {
    return this._name;
  }

  setName(name) {
    this._name = name;
  }

  getMode() {
    return this._mode;
  }

  setMode(mode) {
    this._mode = mode;
  }

  getBalance() {
    return this._balance;
  }

  setBalance(balance) {
    this._balance = balance;
  }

  getPositions() {
    return this._positions;
  }

  getTrades() {
    return this._trades;
  }

  findPositionBySymbol(symbol) {
    return this.getPositions().find((p) => p.getAsset().getSymbol() === symbol);
  }

  buy(asset, quantity) {
    if (!asset) {
      throw new Error("Debe seleccionar un activo para comprar");
    }

    if (quantity === undefined || quantity === null || quantity <= 0) {
      throw new Error("La cantidad a comprar debe ser mayor a 0");
    }

    const total = asset.getPrice() * quantity;

    if (total > this.getBalance()) {
      throw new Error("Saldo insuficiente para realizar la compra simulada");
    }

    this.setBalance(this.getBalance() - total);

    let position = this.findPositionBySymbol(asset.getSymbol());

    if (!position) {
      position = new Position(asset, quantity, asset.getPrice());
      this.getPositions().push(position);
    } else {
      position.applyBuy(quantity, asset.getPrice());
    }

    const trade = {
      assetSymbol: asset.getSymbol(),
      type: "COMPRA",
      quantity: quantity,
      price: asset.getPrice(),
      total: total,
      timestamp: new Date(),
    };

    this.getTrades().push(trade);
  }
}
