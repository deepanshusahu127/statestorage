import { chromium, expect } from '@playwright/test';

async function globalSetup() {
  const browser = await chromium.launch();

  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto('https://www.saucedemo.com/');

  await page.fill(
    '#user-name',
    'standard_user'
  );

  await page.fill(
    '#password',
    'secret_sauce'
  );

  await page.click('#login-button');

  await expect(page).toHaveURL(/inventory/);
  await expect(page.locator('.title')).toHaveText('Products');

  await context.storageState({
    path: 'auth/user.json',
  });

  await browser.close();
}

export default globalSetup;