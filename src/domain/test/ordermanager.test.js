import { OrderManager } from "../ordermanager.js";

describe("OrderManager", () => {
  let orderManager;

  beforeEach(() => {
    orderManager = new OrderManager();
  });

  test("debe crear una instancia vacía", () => {
    expect(orderManager.hasOrders()).toBe(false);
    expect(orderManager.getCurrentOrder()).toBeNull();
  });

  test("debe agregar una orden", () => {
    const order = {
      action: "BUY",
      symbol: "BTC",
      name: "Bitcoin",
      price: 80000,
      type: "CRYPTO",
    };
    orderManager.addOrder(order);
    expect(orderManager.hasOrders()).toBe(true);
    expect(orderManager.getCurrentOrder()).toEqual(order);
  });

  test("debe obtener la primera orden en la lista", () => {
    const order1 = {
      action: "BUY",
      symbol: "BTC",
      name: "Bitcoin",
      price: 80000,
    };
    const order2 = {
      action: "SELL",
      symbol: "ETH",
      name: "Ethereum",
      price: 3500,
    };
    orderManager.addOrder(order1);
    orderManager.addOrder(order2);
    expect(orderManager.getCurrentOrder()).toEqual(order1);
  });

  test("debe eliminar la orden actual", () => {
    const order1 = {
      action: "BUY",
      symbol: "BTC",
      name: "Bitcoin",
      price: 80000,
    };
    const order2 = {
      action: "SELL",
      symbol: "ETH",
      name: "Ethereum",
      price: 3500,
    };
    orderManager.addOrder(order1);
    orderManager.addOrder(order2);
    orderManager.clearCurrentOrder();
    expect(orderManager.getCurrentOrder()).toEqual(order2);
  });

  test("debe limpiar todas las órdenes", () => {
    orderManager.addOrder({
      action: "BUY",
      symbol: "BTC",
      name: "Bitcoin",
      price: 80000,
    });
    orderManager.clearAll();
    expect(orderManager.hasOrders()).toBe(false);
  });

  test("debe serializar órdenes correctamente", () => {
    const order = {
      action: "BUY",
      symbol: "BTC",
      name: "Bitcoin",
      price: 80000,
      type: "CRYPTO",
    };
    orderManager.addOrder(order);
    const serialized = orderManager.serialize();
    expect(serialized).toEqual([order]);
  });

  test("debe deserializar órdenes correctamente", () => {
    const data = [
      {
        action: "BUY",
        symbol: "BTC",
        name: "Bitcoin",
        price: 80000,
        type: "CRYPTO",
      },
      {
        action: "SELL",
        symbol: "ETH",
        name: "Ethereum",
        price: 3500,
        type: "CRYPTO",
      },
    ];
    orderManager.deserialize(data);
    expect(orderManager.hasOrders()).toBe(true);
    expect(orderManager.getOrders()).toEqual(data);
  });

  test("debe manejar deserialización con datos no-array", () => {
    orderManager.addOrder({
      action: "BUY",
      symbol: "BTC",
      name: "Bitcoin",
      price: 80000,
    });
    orderManager.deserialize(null);
    expect(orderManager.hasOrders()).toBe(true); // No debe cambiar

    orderManager.deserialize("invalid");
    expect(orderManager.hasOrders()).toBe(true); // No debe cambiar

    orderManager.deserialize({});
    expect(orderManager.hasOrders()).toBe(true); // No debe cambiar
  });

  test("debe manejar clearCurrentOrder cuando no hay órdenes", () => {
    expect(orderManager.hasOrders()).toBe(false);
    orderManager.clearCurrentOrder(); // No debería lanzar error
    expect(orderManager.hasOrders()).toBe(false);
  });

  test("debe usar valores por defecto en deserialize cuando faltan propiedades", () => {
    const dataIncompleta = [
      { symbol: "BTC" }, // Faltan action, name, price, type
      { action: "SELL", name: "Ethereum" }, // Faltan symbol, price, type
    ];
    orderManager.deserialize(dataIncompleta);
    const orders = orderManager.getOrders();

    expect(orders[0].action).toBe("BUY"); // valor por defecto
    expect(orders[0].symbol).toBe("BTC");
    expect(orders[0].name).toBe(""); // valor por defecto
    expect(orders[0].price).toBe(0); // valor por defecto
    expect(orders[0].type).toBe("CRYPTO"); // valor por defecto

    expect(orders[1].action).toBe("SELL");
    expect(orders[1].symbol).toBe(""); // valor por defecto
    expect(orders[1].name).toBe("Ethereum");
    expect(orders[1].price).toBe(0); // valor por defecto
    expect(orders[1].type).toBe("CRYPTO"); // valor por defecto
  });
});
