import { describe, test, expect } from "@jest/globals";
import { Asset } from "../asset.js";
import { Account } from "../account.js";

describe("Account", () => {
  // eslint-disable-next-line max-statements
  test("realiza una compra simulada y actualiza saldo, posición e historial", () => {
    const account = new Account("Cuenta simulada", "SIMULADO", 100000);

    const asset = new Asset("UYBOND", "Bono Uruguay", "BONO", 1000);
    const quantity = 10;

    account.buy(asset, quantity);

    expect(account.getBalance()).toBe(90000);

    const positions = account.getPositions();
    expect(positions.length).toBe(1);

    const position = positions[0];
    expect(position.getAsset().getSymbol()).toBe("UYBOND");
    expect(position.getQuantity()).toBe(10);
    expect(position.getAvgPrice()).toBe(1000);

    const trades = account.getTrades();
    expect(trades.length).toBe(1);

    const trade = trades[0];
    expect(trade.assetSymbol).toBe("UYBOND");
    expect(trade.type).toBe("COMPRA");
    expect(trade.quantity).toBe(10);
    expect(trade.price).toBe(1000);
    expect(trade.total).toBe(10000);
    expect(trade.timestamp).toBeInstanceOf(Date);
  });

  test("no permite comprar con saldo insuficiente", () => {
    const account = new Account("Cuenta simulada", "SIMULADO", 1000);

    const asset = new Asset("UYACC1", "Acción Uruguay 1", "ACCION", 500);
    const quantity = 5;

    expect(() => account.buy(asset, quantity)).toThrow(
      "Saldo insuficiente para realizar la compra simulada",
    );

    expect(account.getPositions().length).toBe(0);
    expect(account.getTrades().length).toBe(0);
    expect(account.getBalance()).toBe(1000);
  });

  test("no permite comprar cantidad inválida", () => {
    const account = new Account("Cuenta simulada", "SIMULADO", 10000);
    const asset = new Asset("TEST", "Test", "ACCION", 100);

    expect(() => account.buy(asset, 0)).toThrow(
      "La cantidad a comprar debe ser mayor a 0",
    );
    expect(() => account.buy(asset, -5)).toThrow(
      "La cantidad a comprar debe ser mayor a 0",
    );
  });

  test("no permite comprar sin seleccionar activo", () => {
    const account = new Account("Cuenta simulada", "SIMULADO", 10000);
    expect(() => account.buy(null, 1)).toThrow(
      "Debe seleccionar un activo para comprar",
    );
    expect(account.getPositions().length).toBe(0);
    expect(account.getTrades().length).toBe(0);
  });

  test("acumula posición existente usando applyBuy y registra trade", () => {
    const account = new Account("Cuenta simulada", "SIMULADO", 100000);
    const asset = new Asset("UYACC2", "Acción Uruguay 2", "ACCION", 100);

    account.buy(asset, 10); // crea nueva posición

    // cambia el precio del activo y compra nuevamente para acumular
    asset.setPrice(150);
    account.buy(asset, 5);

    const positions = account.getPositions();
    expect(positions.length).toBe(1);
    const position = positions[0];
    expect(position.getQuantity()).toBe(15);
    expect(position.getAvgPrice()).toBeCloseTo((100 * 10 + 150 * 5) / 15, 5);

    const trades = account.getTrades();
    expect(trades.length).toBe(2);
    const lastTrade = trades[1];
    expect(lastTrade.type).toBe("COMPRA");
    expect(lastTrade.quantity).toBe(5);
    expect(lastTrade.price).toBe(150);
  });

  test("debe usar getters y setters correctamente", () => {
    const account = new Account("Mi Cuenta", "SIMULADO", 5000);
    
    expect(account.getName()).toBe("Mi Cuenta");
    account.setName("Nueva Cuenta");
    expect(account.getName()).toBe("Nueva Cuenta");

    expect(account.getMode()).toBe("SIMULADO");
    account.setMode("REAL");
    expect(account.getMode()).toBe("REAL");

    expect(account.getBalance()).toBe(5000);
    account.setBalance(10000);
    expect(account.getBalance()).toBe(10000);
  });

  test("debe retornar las posiciones y trades correctamente", () => {
    const account = new Account("Test", "SIMULADO", 100000);
    
    expect(account.getPositions()).toEqual([]);
    expect(account.getTrades()).toEqual([]);

    const asset = new Asset("BTC", "Bitcoin", "CRYPTO", 50000);
    account.buy(asset, 1);

    expect(account.getPositions().length).toBe(1);
    expect(account.getTrades().length).toBe(1);
  });
});
