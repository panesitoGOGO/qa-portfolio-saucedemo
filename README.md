# qa-portfolio-saucedemo

Playwright + TypeScript end-to-end automation portfolio using the Page Object Model (POM) and GitHub Actions CI on SauceDemo ([https://www.saucedemo.com/](https://www.saucedemo.com/)).

## Coverage
- TC-01: Successful login (standard_user)
- TC-02A / TC-02B: Negative login scenarios (invalid credentials and locked user)
- TC-03: Inventory to checkout E2E flow (InventoryPage.ts)

## Run locally
npm ci
npx playwright install --with-deps chromium
npx playwright test
