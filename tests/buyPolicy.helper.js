const { HomePage } = require('../pages/HomePage');
const { QuotePage } = require('../pages/QuotePage');
const { ProposalPage } = require('../pages/ProposalPage');
const { PaymentPage } = require('../pages/PaymentPage');
const { TestData } = require('../testdata/TestData');

async function buyHealthPolicy(page) {
  const home = new HomePage(page);
  const quote = new QuotePage(page);
  const proposal = new ProposalPage(page);
  const payment = new PaymentPage(page);

  await home.open(TestData.url);
  await home.chooseHealthInsurance();
  await quote.getQuote(TestData.quote);
  await quote.pickPlan(TestData.planId);
  await proposal.fillProposal(TestData.holder);
  await payment.pay(TestData.card);
  await payment.goToPolicies();
}

module.exports = { buyHealthPolicy };
