import { DiscountStrategy } from './DiscountStrategy';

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
