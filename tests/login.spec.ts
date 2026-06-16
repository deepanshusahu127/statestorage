import { test, expect } from '../src/fixture/fixture';

test('Add To Cart', async ({ page, appaction }) => {

  await page.goto('/inventory.html');

  await expect(page).toHaveURL(/inventory.html/);

  await appaction.login.addtocartBag();
});