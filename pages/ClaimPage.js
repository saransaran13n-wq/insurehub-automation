const { BaseClass } = require('../base/BaseClass');
class ClaimPage extends BaseClass {
  constructor(page) {
    super(page);
    this.reason = page.getByTestId('claim-reason');
    this.date = page.getByTestId('claim-date');
    this.amount = page.getByTestId('claim-amount');
    this.notes = page.getByTestId('claim-notes');
    this.docBill = page.getByTestId('doc-bill');
    this.docId = page.getByTestId('doc-id');
    this.docReport = page.getByTestId('doc-report');
    this.declare = page.getByTestId('claim-declare');
    this.submit = page.getByTestId('submit-claim');
  }
  async raiseClaim(c) {
    await this.reason.selectOption(c.reason);
    await this.date.fill(c.date);
    await this.amount.fill(c.amount);
    await this.notes.fill(c.notes);
    await this.docBill.check();
    await this.docId.check();
    await this.docReport.check();
    await this.declare.check();
    await this.submit.click();
  }
}
module.exports = { ClaimPage };
