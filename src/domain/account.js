import { Position } from "./position.js";

export class Account {
  constructor(name, mode, initialBalance) {

    this.name = name;
    this.mode = mode;
    this.balance = initialBalance;
    this.positions = []; 
    this.trades = []; 
  }

  getBalance() {
    return this.balance;
  }

  getPositions() {
    return this.positions;
  }

  getTrades() {
    return this.trades;
  }


  findPositionBySymbol(symbol) {
    return this.positions.find((p) => p.asset.symbol === symbol);
  }


  buy(asset, quantity) {
    if (!asset) {
      throw new Error("Debe seleccionar un activo para comprar");
    }

    if (quantity === undefined || quantity === null || quantity <= 0) {
      throw new Error("La cantidad a comprar debe ser mayor a 0");
    }

    const total = asset.price * quantity;

    if (total > this.balance) {
      throw new Error("Saldo insuficiente para realizar la compra simulada");
    }


    this.balance = this.balance - total;


    let position = this.findPositionBySymbol(asset.symbol);

    if (!position) {
      position = new Position(asset, quantity, asset.price);
      this.positions.push(position);
    } else {
      position.applyBuy(quantity, asset.price);
    }


    const trade = {
      assetSymbol: asset.symbol,
      type: "COMPRA",
      quantity: quantity,
      price: asset.price,
      total: total,
      timestamp: new Date(),
    };

    this.trades.push(trade);
  }
}
