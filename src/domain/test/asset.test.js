import { describe, test, expect } from "@jest/globals";
import { Asset } from "../asset.js";

describe("Asset", () => {
  test("crea un activo válido", () => {
    const asset = new Asset("UYBOND", "Bono Uruguay", "BONO", 1000);

    expect(asset.getSymbol()).toBe("UYBOND");
    expect(asset.getName()).toBe("Bono Uruguay");
    expect(asset.getType()).toBe("BONO");
    expect(asset.getPrice()).toBe(1000);

    expect(asset.isValid()).toBe(true);
  });

  test("lanza error si el precio es menor o igual a 0", () => {
    const asset = new Asset("TEST", "Test", "ACCION", 0);

    expect(() => asset.isValid()).toThrow(
      "El precio del activo debe ser mayor a 0",
    );
  });

  test("lanza error si el símbolo o nombre están vacíos", () => {
    const asset = new Asset("", "", "ACCION", 100);

    expect(() => asset.isValid()).toThrow(
      "El símbolo y el nombre del activo no pueden ser vacíos",
    );
  });

  test("debe usar todos los setters correctamente", () => {
    const asset = new Asset("BTC", "Bitcoin", "CRYPTO", 50000);
    
    asset.setSymbol("ETH");
    expect(asset.getSymbol()).toBe("ETH");

    asset.setName("Ethereum");
    expect(asset.getName()).toBe("Ethereum");

    asset.setType("ALTCOIN");
    expect(asset.getType()).toBe("ALTCOIN");

    asset.setPrice(3000);
    expect(asset.getPrice()).toBe(3000);
  });
});
