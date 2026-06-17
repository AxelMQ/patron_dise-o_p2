import { DiscountStrategy } from './DiscountStrategy';

export class SeasonalDiscountStrategy extends DiscountStrategy {
  calculate(amount) {
    return amount * 0.90;
  }

  getDescription() {
    return "Descuento de Temporada (10%)";
  }
}
