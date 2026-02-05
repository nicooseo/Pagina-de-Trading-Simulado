export class Position {
  constructor(asset, quantity, avgPrice) {
    this._asset = asset;
    this._quantity = quantity;
    this._avgPrice = avgPrice;
  }

  getAsset() {
    return this._asset;
  }

  setAsset(asset) {
    this._asset = asset;
  }

  getQuantity() {
    return this._quantity;
  }

  setQuantity(quantity) {
    this._quantity = quantity;
  }

  getAvgPrice() {
    return this._avgPrice;
  }

  setAvgPrice(avgPrice) {
    this._avgPrice = avgPrice;
  }

  getPnL() {
    if (
      !this.getAsset() ||
      this.getQuantity() === undefined ||
      this.getAvgPrice() === undefined
    ) {
      throw new Error("La posición no está correctamente inicializada");
    }

    return (
      (this.getAsset().getPrice() - this.getAvgPrice()) * this.getQuantity()
    );
  }

  applyBuy(quantity, price) {
    if (quantity <= 0 || price <= 0) {
      throw new Error(
        "La cantidad y el precio de compra deben ser mayores a 0",
      );
    }

    const totalActual = this.getQuantity() * this.getAvgPrice();
    const totalNueva = quantity * price;
    const nuevaCantidad = this.getQuantity() + quantity;
    const nuevoPromedio = (totalActual + totalNueva) / nuevaCantidad;

    this.setQuantity(nuevaCantidad);
    this.setAvgPrice(nuevoPromedio);
  }

  applySell(quantity) {
    if (quantity <= 0) {
      throw new Error("La cantidad a vender debe ser mayor a 0");
    }

    if (quantity > this.getQuantity()) {
      throw new Error("No se puede vender más cantidad de la que se tiene");
    }

    this.setQuantity(this.getQuantity() - quantity);
  }
}
