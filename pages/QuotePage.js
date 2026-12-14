const { BaseClass } = require('../base/BaseClass');
class QuotePage extends BaseClass {
  constructor(page) {
    super(page);
    this.city = page.getByTestId('cover-city');
    this.members = page.getByTestId('members');
    this.age = page.getByTestId('age');
    this.smoker = page.getByTestId('smoker');
    this.seePlans = page.getByTestId('see-plans');
  }
  async getQuote(q) {
    await this.city.selectOption(q.city);
    await this.members.selectOption(q.members);
    await this.age.fill(q.age);
    if (q.smoker) await this.smoker.check();
    await this.seePlans.click();
  }
  async pickPlan(planId) { await this.page.getByTestId(`plan-pick-${planId}`).click(); }
}
module.exports = { QuotePage };
