export class DiscountStrategy {
  calculate(amount) {
    if (amount) {
      throw new Error("El método calculate() debe ser implementado.");
    }
    throw new Error("El método calculate() debe ser implementado.");
  }

  getDescription() {
    throw new Error("El método getDescription() debe ser implementado.");
  }
}
