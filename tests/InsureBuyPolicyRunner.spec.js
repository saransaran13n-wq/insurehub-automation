const { test, expect } = require('@playwright/test');
const { PoliciesPage } = require('../pages/PoliciesPage');
const { buyHealthPolicy } = require('./buyPolicy.helper');

test('InsureHub buy health policy end to end', async ({ page }) => {
  await buyHealthPolicy(page);

  const policies = new PoliciesPage(page);
  await expect(page).toHaveURL(/policies\.html/);
  await expect(policies.heading).toBeVisible();
  await expect(page.getByText('Value Health').first()).toBeVisible();
  await expect(page.getByText('Active', { exact: true }).filter({ visible: true }).first()).toBeVisible();
  console.log('InsureHub buy policy test completed');
});
