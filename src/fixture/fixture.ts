import { test as base, expect } from '@playwright/test';
import { LoginAction } from '../action/loginaction';
import { LoginPage } from '../pages/loginpage';

type Application = {
  login: LoginAction;
};

type Fixture = {
  appaction: Application;
};

export const test = base.extend<Fixture>({
  appaction: async ({ page }, use) => {
    await use({
      login: new LoginAction(
        new LoginPage(page)
      ),
    });
  },
});

export { expect };