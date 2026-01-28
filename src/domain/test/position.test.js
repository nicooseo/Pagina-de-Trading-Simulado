import { describe, test, expect } from "@jest/globals";
import { Asset } from "../asset.js";
import { Position } from "../position.js";

describe("Position", () => {
  test("calcula correctamente el P&L positivo", () => {
    const asset = new Asset("UYACC1", "Acción Uruguay 1", "ACCION", 150);
    const position = new Position(asset, 10, 100);

    const pnl = position.getPnL();

    expect(pnl).toBe(500);
  });

  test("lanza error si la posición no está bien inicializada", () => {
    const asset = new Asset("TEST", "Test", "ACCION", 100);
    const position = new Position(asset, undefined, 100);

    expect(() => position.getPnL()).toThrow(
      "La posición no está correctamente inicializada",
    );
  });

  test("actualiza cantidad y costo promedio al comprar más", () => {
    const asset = new Asset("UYACC2", "Acción Uruguay 2", "ACCION", 200);
    const position = new Position(asset, 10, 100);

    position.applyBuy(10, 200);

    expect(position.getQuantity()).toBe(20);

    expect(position.getAvgPrice()).toBe(150);
  });

  test("no permite vender más de lo que se tiene", () => {
    const asset = new Asset("UYACC1", "Acción Uruguay 1", "ACCION", 150);
    const position = new Position(asset, 5, 120);

    expect(() => position.applySell(10)).toThrow(
      "No se puede vender más cantidad de la que se tiene",
    );
  });

  test("reduce cantidad al vender una parte", () => {
    const asset = new Asset("UYACC1", "Acción Uruguay 1", "ACCION", 150);
    const position = new Position(asset, 10, 120);

    position.applySell(4);

    expect(position.getQuantity()).toBe(6);
  });

  test("no permite vender cantidad menor o igual a 0", () => {
    const asset = new Asset("UYACC1", "Acción Uruguay 1", "ACCION", 150);
    const position = new Position(asset, 10, 120);
    expect(() => position.applySell(0)).toThrow(
      "La cantidad a vender debe ser mayor a 0",
    );
    expect(() => position.applySell(-3)).toThrow(
      "La cantidad a vender debe ser mayor a 0",
    );
  });

  test("applyBuy valida cantidad y precio mayores a 0", () => {
    const asset = new Asset("UYACC3", "Acción Uruguay 3", "ACCION", 300);
    const position = new Position(asset, 5, 250);
    expect(() => position.applyBuy(0, 300)).toThrow(
      "La cantidad y el precio de compra deben ser mayores a 0",
    );
    expect(() => position.applyBuy(2, 0)).toThrow(
      "La cantidad y el precio de compra deben ser mayores a 0",
    );
  });

  test("debe usar setters correctamente", () => {
    const asset1 = new Asset("BTC", "Bitcoin", "CRYPTO", 50000);
    const position = new Position(asset1, 10, 45000);

    const asset2 = new Asset("ETH", "Ethereum", "CRYPTO", 3000);
    position.setAsset(asset2);
    expect(position.getAsset()).toBe(asset2);

    position.setQuantity(20);
    expect(position.getQuantity()).toBe(20);

    position.setAvgPrice(2500);
    expect(position.getAvgPrice()).toBe(2500);
  });
});
