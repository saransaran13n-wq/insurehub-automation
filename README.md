# InsureHub Automation - Playwright (JavaScript)

End-to-end test automation of the InsureHub insurance practice app by JS Testing Academy, built with Playwright and the Page Object Model.

**App:** https://jstestingacademy.co.in/qa-apps/insurehub/index.html

## Test Cases (3 tests)

| # | Test | Pages covered | What it verifies |
|---|------|---------------|------------------|
| 1 | Buy health policy end to end | Home, Quote, Plans, Proposal, Payment, My Policies | Policy bought and shown as Active |
| 2 | Claim under 50,000 is approved | My Policies, Raise a Claim | Claim with all 3 documents approved |
| 3 | Claim with future date (negative) | Raise a Claim | Error: The event cannot be in the future |

## Project Structure

    base/        BaseClass.js
    pages/       HomePage, QuotePage, ProposalPage, PaymentPage, PoliciesPage, ClaimPage
    utils/       ReusableMethods.js
    testdata/    TestData.js
    tests/       buyPolicy.helper.js + 3 runner files
    playwright.config.js

## Run

    npm install
    npx playwright install
    npx playwright test --project=chromium --headed --workers=1
    npx playwright show-report

## Result

3 tests passed on Chromium.

## Tech Stack

Playwright, JavaScript, Node.js, Page Object Model
