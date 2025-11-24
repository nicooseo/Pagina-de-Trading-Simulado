export class Position {
  constructor(asset, quantity, avgPrice) {

    this.asset = asset;
    this.quantity = quantity;
    this.avgPrice = avgPrice;
  }


  getPnL() {
    if (
      !this.asset ||
      this.quantity === undefined ||
      this.avgPrice === undefined
    ) {
      throw new Error("La posición no está correctamente inicializada");
    }

    return (this.asset.price - this.avgPrice) * this.quantity;
  }


  applyBuy(quantity, price) {
    if (quantity <= 0 || price <= 0) {
      throw new Error(
        "La cantidad y el precio de compra deben ser mayores a 0",
      );
    }

    const totalActual = this.quantity * this.avgPrice;
    const totalNueva = quantity * price;
    const nuevaCantidad = this.quantity + quantity;
    const nuevoPromedio = (totalActual + totalNueva) / nuevaCantidad;

    this.quantity = nuevaCantidad;
    this.avgPrice = nuevoPromedio;
  }


  applySell(quantity) {
    if (quantity <= 0) {
      throw new Error("La cantidad a vender debe ser mayor a 0");
    }

    if (quantity > this.quantity) {
      throw new Error("No se puede vender más cantidad de la que se tiene");
    }

    this.quantity = this.quantity - quantity;
  }
}
