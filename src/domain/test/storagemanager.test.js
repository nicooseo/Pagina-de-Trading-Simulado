import { StorageManager } from "../storagemanager.js";

describe("StorageManager", () => {
  let storageManager;

  beforeEach(() => {
    storageManager = new StorageManager();
  });

  test("debe crear una instancia vacía", () => {
    expect(storageManager.has("key")).toBe(false);
    expect(storageManager.get("key")).toBeNull();
  });

  test("debe guardar y recuperar valores", () => {
    storageManager.set("initialBalance", 10000);
    expect(storageManager.get("initialBalance")).toBe(10000);
  });

  test("debe retornar valor por defecto si no existe", () => {
    expect(storageManager.get("nonexistent", "default")).toBe("default");
  });

  test("debe verificar si existe una clave", () => {
    storageManager.set("key", "value");
    expect(storageManager.has("key")).toBe(true);
    expect(storageManager.has("other")).toBe(false);
  });

  test("debe eliminar una clave", () => {
    storageManager.set("key", "value");
    storageManager.remove("key");
    expect(storageManager.has("key")).toBe(false);
  });

  test("debe limpiar todos los datos", () => {
    storageManager.set("key1", "value1");
    storageManager.set("key2", "value2");
    storageManager.clear();
    expect(storageManager.has("key1")).toBe(false);
    expect(storageManager.has("key2")).toBe(false);
  });

  test("debe serializar datos correctamente", () => {
    storageManager.set("initialBalance", 10000);
    storageManager.set("selectedInstrument", { symbol: "BTC" });
    const serialized = storageManager.serialize();
    expect(serialized).toEqual({
      initialBalance: 10000,
      selectedInstrument: { symbol: "BTC" },
    });
  });

  test("debe deserializar datos correctamente", () => {
    const data = {
      initialBalance: 10000,
      selectedInstrument: { symbol: "BTC" },
    };
    storageManager.deserialize(data);
    expect(storageManager.get("initialBalance")).toBe(10000);
    expect(storageManager.get("selectedInstrument")).toEqual({ symbol: "BTC" });
  });

  test("debe manejar deserialización con datos inválidos", () => {
    storageManager.set("key", "value");
    storageManager.deserialize(null);
    expect(storageManager.has("key")).toBe(true); // No debe afectar datos existentes

    storageManager.deserialize("invalid");
    expect(storageManager.has("key")).toBe(true);
  });
});
