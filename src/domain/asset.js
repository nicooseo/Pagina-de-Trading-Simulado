export class Asset {
  constructor(symbol, name, type, price) {
    this._symbol = symbol;
    this._name = name;
    this._type = type;
    this._price = price;
  }

  getSymbol() {
    return this._symbol;
  }

  setSymbol(symbol) {
    this._symbol = symbol;
  }

  getName() {
    return this._name;
  }

  setName(name) {
    this._name = name;
  }

  getType() {
    return this._type;
  }

  setType(type) {
    this._type = type;
  }

  getPrice() {
    return this._price;
  }

  setPrice(price) {
    this._price = price;
  }

  isValid() {
    if (!this.getSymbol() || !this.getName()) {
      throw new Error("El símbolo y el nombre del activo no pueden ser vacíos");
    }

    if (
      this.getPrice() === undefined ||
      this.getPrice() === null ||
      this.getPrice() <= 0
    ) {
      throw new Error("El precio del activo debe ser mayor a 0");
    }

    return true;
  }
}
