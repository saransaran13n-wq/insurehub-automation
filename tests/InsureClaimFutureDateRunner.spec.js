const { test, expect } = require('@playwright/test');
const { PoliciesPage } = require('../pages/PoliciesPage');
const { ClaimPage } = require('../pages/ClaimPage');
const { TestData } = require('../testdata/TestData');
const { buyHealthPolicy } = require('./buyPolicy.helper');

test('InsureHub claim with future date shows error', async ({ page }) => {
  await buyHealthPolicy(page);

  const policies = new PoliciesPage(page);
  const claim = new ClaimPage(page);
  await policies.openClaimForm();
  await claim.raiseClaim({ ...TestData.claim, date: TestData.futureClaimDate });

  await expect(page.getByText('The event cannot be in the future')).toBeVisible();
  console.log('InsureHub future date validation test completed');
});
