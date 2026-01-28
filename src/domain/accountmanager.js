import { Account } from "./account.js";
import { Asset } from "./asset.js";
import { Position } from "./position.js";

export class AccountManager {
  constructor() {
    this._account = null;
  }

  getAccount() {
    return this._account;
  }

  createAccount(name, mode, initialBalance) {
    this._account = new Account(name, mode, initialBalance);
    return this._account;
  }

  setAccount(account) {
    if (!(account instanceof Account)) {
      throw new Error("Debe proporcionar una instancia de Account");
    }
    this._account = account;
  }

  hasAccount() {
    return this._account !== null;
  }

  // Serializa la cuenta a un objeto plano para persistencia
  serialize() {
    if (!this._account) {
      return null;
    }

    return {
      name: this._account.getName(),
      mode: this._account.getMode(),
      balance: this._account.getBalance(),
      positions: this._account.getPositions().map((p) => ({
        asset: {
          symbol: p.getAsset().getSymbol(),
          name: p.getAsset().getName(),
          type: p.getAsset().getType(),
          price: p.getAsset().getPrice(),
        },
        quantity: p.getQuantity(),
        avgPrice: p.getAvgPrice(),
      })),
      trades: this._account.getTrades().map((t) => ({
        assetSymbol: t.assetSymbol,
        type: t.type,
        quantity: t.quantity,
        price: t.price,
        total: t.total,
        timestamp: t.timestamp,
      })),
    };
  }

  // Deserializa un objeto plano a una cuenta
  deserialize(data) {
    if (!data) {
      return null;
    }

    const balance =
      typeof data.balance === "number" && data.balance > 0
        ? data.balance
        : 10000;
    const account = new Account(
      data.name || "Cuenta",
      data.mode || "SIMULADO",
      balance,
    );

    // Reconstruir posiciones
    if (Array.isArray(data.positions)) {
      data.positions.forEach((p) => {
        const asset = new Asset(
          p.asset.symbol,
          p.asset.name,
          p.asset.type,
          p.asset.price,
        );
        const position = new Position(asset, p.quantity, p.avgPrice);
        account.getPositions().push(position);
      });
    }

    // Reconstruir trades
    if (Array.isArray(data.trades)) {
      data.trades.forEach((t) => {
        account.getTrades().push({
          assetSymbol: t.assetSymbol,
          type: t.type,
          quantity: t.quantity,
          price: t.price,
          total: t.total,
          timestamp: new Date(t.timestamp),
        });
      });
    }

    this._account = account;
    return account;
  }

  reset() {
    this._account = null;
  }
}
