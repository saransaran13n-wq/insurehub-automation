const { BaseClass } = require('../base/BaseClass');
class PaymentPage extends BaseClass {
  constructor(page) {
    super(page);
    this.cardNumber = page.getByTestId('card-number');
    this.cvv = page.getByTestId('card-cvv');
    this.payNow = page.getByTestId('pay-now');
    this.viewPolicies = page.getByTestId('view-policies');
  }
  async pay(card) {
    await this.cardNumber.fill(card.number);
    await this.cvv.fill(card.cvv);
    await this.payNow.click();
  }
  async goToPolicies() { await this.viewPolicies.click(); }
}
module.exports = { PaymentPage };
