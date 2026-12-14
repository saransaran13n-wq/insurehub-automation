const { BaseClass } = require('../base/BaseClass');
class HomePage extends BaseClass {
  constructor(page) {
    super(page);
    this.healthCard = page.getByRole('link', { name: /Health Insurance/ });
  }
  async open(url) { await this.navigate(url); }
  async chooseHealthInsurance() { await this.healthCard.click(); }
}
module.exports = { HomePage };
