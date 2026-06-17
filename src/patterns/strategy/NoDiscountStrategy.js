import { DiscountStrategy } from './DiscountStrategy';

export class NoDiscountStrategy extends DiscountStrategy {
  calculate(amount) {
    return amount;
  }

  getDescription() {
    return "Sin Descuento (0%)";
  }
}
