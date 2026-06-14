/**
 * Patrón Strategy - Interfaz Estrategia de Descuento
 */
export class DiscountStrategy {
  /**
   * Calcula el monto con el descuento aplicado.
   * @param {number} amount - El monto subtotal de la compra.
   * @returns {number} El monto final después de aplicar el descuento.
   */
  calculate(amount) {
    throw new Error("El método calculate() debe ser implementado.");
  }

  /**
   * Obtiene la descripción textual de la estrategia.
   * @returns {string} Nombre/descripción de la estrategia.
   */
  getDescription() {
    throw new Error("El método getDescription() debe ser implementado.");
  }
}

/**
 * Estrategia Concreta: Sin Descuento
 */
export class NoDiscountStrategy extends DiscountStrategy {
  calculate(amount) {
    return amount;
  }

  getDescription() {
    return "Sin Descuento (0%)";
  }
}

/**
 * Estrategia Concreta: Descuento de Temporada (10%)
 */
export class SeasonalDiscountStrategy extends DiscountStrategy {
  calculate(amount) {
    return amount * 0.90; // 10% de descuento
  }

  getDescription() {
    return "Descuento de Temporada (10%)";
  }
}

/**
 * Estrategia Concreta: Descuento VIP (20%)
 */
export class VIPDiscountStrategy extends DiscountStrategy {
  calculate(amount) {
    return amount * 0.80; // 20% de descuento
  }

  getDescription() {
    return "Descuento de Cliente VIP (20%)";
  }
}

/**
 * Estrategia Concreta: Cupón Fijo
 * Resta $15 si la compra es mayor o igual a $100
 */
export class CouponDiscountStrategy extends DiscountStrategy {
  constructor(couponCode = "SAVE15", minAmount = 100, discountValue = 15) {
    super();
    this.couponCode = couponCode;
    this.minAmount = minAmount;
    this.discountValue = discountValue;
  }

  calculate(amount) {
    if (amount >= this.minAmount) {
      return amount - this.discountValue;
    }
    return amount;
  }

  getDescription() {
    return `Cupón ${this.couponCode} (-Bs. ${this.discountValue} si compra >= Bs. ${this.minAmount})`;
  }
}
