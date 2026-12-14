const { test, expect } = require('@playwright/test');
const { PoliciesPage } = require('../pages/PoliciesPage');
const { ClaimPage } = require('../pages/ClaimPage');
const { TestData } = require('../testdata/TestData');
const { buyHealthPolicy } = require('./buyPolicy.helper');

test('InsureHub claim under 50,000 is approved', async ({ page }) => {
  await buyHealthPolicy(page);

  const policies = new PoliciesPage(page);
  const claim = new ClaimPage(page);
  await policies.openClaimForm();
  await claim.raiseClaim(TestData.claim);

  await expect(page.getByText('Claim submitted')).toBeVisible();
  await expect(page.getByText('Approved', { exact: true })).toBeVisible();
  console.log('InsureHub claim approved test completed');
});
