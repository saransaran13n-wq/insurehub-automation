# InsureHub Automation – Playwright (JavaScript)

End-to-end test automation of the InsureHub insurance practice app by JS Testing Academy, built with Playwright and the Page Object Model.

**App:** https://jstestingacademy.co.in/qa-apps/insurehub/index.html

## Demo Video




https://github.com/user-attachments/assets/df16da34-566f-4d19-9d8f-6bc5ad396762





## Test Cases (3 tests · 7 pages)

| # | Test | Pages covered | What it verifies |
|---|------|---------------|------------------|
| 1 | Buy health policy end to end | Home → Quote → Plans → Proposal → Payment → My Policies | Policy is bought and shown as Active |
| 2 | Claim under ₹50,000 is approved | My Policies → Raise a Claim | Claim with all 3 documents is approved straight away |
| 3 | Claim with future date (negative) | Raise a Claim | Error "The event cannot be in the future" |

## Project Structure

```
insurehub-automation/
├── base/        BaseClass.js
├── pages/       HomePage, QuotePage, ProposalPage, PaymentPage, PoliciesPage, ClaimPage
├── utils/       ReusableMethods.js
├── testdata/    TestData.js
├── tests/       buyPolicy.helper.js, InsureBuyPolicyRunner, InsureClaimRunner, InsureClaimFutureDateRunner
└── playwright.config.js
```

## Framework Features

- Page Object Model with a shared BaseClass
- One reusable helper buys a policy, so each test starts from a fresh policy
- Test data kept in a separate file
- Positive and negative test cases
- HTML report for every run

## Setup

```
npm install
npx playwright install
```

## Run

```
npx playwright test --project=chromium --headed --workers=1
npx playwright show-report
```

## Result

3 tests passed on Chromium.

## Tech Stack

Playwright · JavaScript · Node.js · Page Object Model
