import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { BasicElementsPage } from '../pages/BasicElementsPage';
import { AdvancedElementsPage } from '../pages/AdvancedElementsPage';
import { ENV } from '../utils/env';

type Fixtures = {
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
  basicElementsPage: BasicElementsPage;
  advancedElementsPage: AdvancedElementsPage;
  /** Opens the app (BASE_URL + START_PATH) and logs in with credentials from .env */
  loggedInApp: { dashboardPage: DashboardPage };
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  dashboardPage: async ({ page }, use) => use(new DashboardPage(page)),
  basicElementsPage: async ({ page }, use) => use(new BasicElementsPage(page)),
  advancedElementsPage: async ({ page }, use) => use(new AdvancedElementsPage(page)),

  loggedInApp: async ({ page, loginPage, dashboardPage }, use) => {
    await page.goto(`${ENV.baseUrl}${ENV.startPath}`, { waitUntil: 'domcontentloaded' });
    await loginPage.login(ENV.username, ENV.password);
    await use({ dashboardPage });
  },
});

export { expect } from '@playwright/test';
