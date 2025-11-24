export class Asset {
  constructor(symbol, name, type, price) {
    this.symbol = symbol; 
    this.name = name; 
    this.type = type; 
    this.price = price; 
  }

  isValid() {
    if (!this.symbol || !this.name) {
      throw new Error("El símbolo y el nombre del activo no pueden ser vacíos");
    }

    if (this.price === undefined || this.price === null || this.price <= 0) {
      throw new Error("El precio del activo debe ser mayor a 0");
    }

    return true;
  }
}
