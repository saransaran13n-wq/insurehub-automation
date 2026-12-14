const { BaseClass } = require('../base/BaseClass');
class ProposalPage extends BaseClass {
  constructor(page) {
    super(page);
    this.name = page.getByTestId('holder-name');
    this.dob = page.getByTestId('holder-dob');
    this.email = page.getByTestId('holder-email');
    this.mobile = page.getByTestId('holder-mobile');
    this.pan = page.getByTestId('holder-pan');
    this.pin = page.getByTestId('holder-pin');
    this.nomineeName = page.getByTestId('nominee-name');
    this.nomineeRelation = page.getByTestId('nominee-relation');
    this.acceptTerms = page.getByTestId('accept-terms');
    this.goToPayment = page.getByTestId('go-to-payment');
  }
  async fillProposal(h) {
    await this.name.fill(h.name);
    await this.dob.fill(h.dob);
    await this.email.fill(h.email);
    await this.mobile.fill(h.mobile);
    await this.pan.fill(h.pan);
    await this.pin.fill(h.pin);
    await this.nomineeName.fill(h.nomineeName);
    await this.nomineeRelation.selectOption(h.nomineeRelation);
    await this.acceptTerms.check();
    await this.goToPayment.click();
  }
}
module.exports = { ProposalPage };
