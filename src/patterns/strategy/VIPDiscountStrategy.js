import { DiscountStrategy } from './DiscountStrategy';

export class VIPDiscountStrategy extends DiscountStrategy {
  calculate(amount) {
    return amount * 0.80;
  }

  getDescription() {
    return "Descuento de Cliente VIP (20%)";
  }
}
