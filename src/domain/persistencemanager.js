import { AccountManager } from "./accountmanager.js";
import { OrderManager } from "./ordermanager.js";
import { StorageManager } from "./storagemanager.js";

export class PersistenceManager {
  constructor() {
    this.accountManager = new AccountManager();
    this.orderManager = new OrderManager();
    this.storageManager = new StorageManager();
  }

  // Métodos para Account
  getAccount() {
    return this.accountManager.getAccount();
  }

  createAccount(name, mode, balance) {
    return this.accountManager.createAccount(name, mode, balance);
  }

  setAccount(account) {
    this.accountManager.setAccount(account);
  }

  // Métodos para Orders
  addOrder(order) {
    this.orderManager.addOrder(order);
  }

  getCurrentOrder() {
    return this.orderManager.getCurrentOrder();
  }

  clearCurrentOrder() {
    this.orderManager.clearCurrentOrder();
  }

  // Métodos para Storage
  setConfig(key, value) {
    this.storageManager.set(key, value);
  }

  getConfig(key, defaultValue = null) {
    return this.storageManager.get(key, defaultValue);
  }

  // Persistencia completa
  save() {
    try {
      const data = {
        account: this.accountManager.hasAccount()
          ? this.accountManager.serialize()
          : null,
        orders: this.orderManager.serialize(),
        config: this.storageManager.serialize(),
      };

      // Guardar en localStorage de forma atómica
      if (data.account) {
        localStorage.setItem("simAccount", JSON.stringify(data.account));
      }

      if (data.orders.length > 0) {
        localStorage.setItem("orderRequest", JSON.stringify(data.orders[0]));
      } else {
        localStorage.removeItem("orderRequest");
      }

      localStorage.setItem("appConfig", JSON.stringify(data.config));
    } catch (e) {
      console.error("Error saving data:", e);
    }
  }

  load() {
    try {
      // Cargar account
      const accountRaw = localStorage.getItem("simAccount");
      if (accountRaw) {
        const accountData = JSON.parse(accountRaw);
        this.accountManager.deserialize(accountData);
      } else {
        // Crear cuenta por defecto
        const initialBalance = this.getInitialBalance();
        this.accountManager.createAccount("Cuenta", "SIMULADO", initialBalance);
      }

      // Cargar orders
      const orderRaw = localStorage.getItem("orderRequest");
      if (orderRaw) {
        const orderData = JSON.parse(orderRaw);
        this.orderManager.deserialize([orderData]);
      }

      // Cargar config
      const configRaw = localStorage.getItem("appConfig");
      if (configRaw) {
        const configData = JSON.parse(configRaw);
        this.storageManager.deserialize(configData);
      }

      // Cargar configuración legacy (initialSimBalance, selectedInstrument)
      const legacyBalance = localStorage.getItem("initialSimBalance");
      if (legacyBalance) {
        this.storageManager.set("initialBalance", parseFloat(legacyBalance));
      }

      const legacyInstrument = localStorage.getItem("selectedInstrument");
      if (legacyInstrument) {
        try {
          this.storageManager.set(
            "selectedInstrument",
            JSON.parse(legacyInstrument),
          );
        } catch {
          // Ignorar si no es JSON válido
        }
      }
    } catch (e) {
      console.error("Error loading data:", e);
      // Crear cuenta por defecto en caso de error
      const defaultBalance = 10000;
      this.accountManager.createAccount("Cuenta", "SIMULADO", defaultBalance);
    }
  }

  getInitialBalance() {
    const fromConfig = this.storageManager.get("initialBalance");
    if (fromConfig && !isNaN(fromConfig) && fromConfig > 0) {
      return fromConfig;
    }

    const fromLegacy = localStorage.getItem("initialSimBalance");
    if (fromLegacy) {
      const value = parseFloat(fromLegacy);
      if (!isNaN(value) && value > 0) {
        return value;
      }
    }

    return 10000; // Default
  }

  reset() {
    this.accountManager.reset();
    this.orderManager.clearAll();
    this.storageManager.clear();
    localStorage.removeItem("simAccount");
    localStorage.removeItem("orderRequest");
    localStorage.removeItem("appConfig");
    localStorage.removeItem("selectedInstrument");
    localStorage.removeItem("initialSimBalance");
  }
}
