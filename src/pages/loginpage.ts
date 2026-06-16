import { Page } from '@playwright/test';

export class LoginPage {
  constructor(private page: Page) {}

  Addtocart = this.page.locator(
    '#add-to-cart-sauce-labs-backpack'
  );

  RemoveButton = this.page.locator(
    '#remove-sauce-labs-backpack'
  );
}