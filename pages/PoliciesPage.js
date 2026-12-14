const { BaseClass } = require('../base/BaseClass');
class PoliciesPage extends BaseClass {
  constructor(page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'My policies' });
    this.raiseClaim = page.getByTestId('raise-claim').first();
  }
  async openClaimForm() { await this.raiseClaim.click(); }
}
module.exports = { PoliciesPage };
