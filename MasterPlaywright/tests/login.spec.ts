import { test, expect } from '../fixtures/pages.fixture';
import { ENV } from '../utils/env';

test.describe('Login', () => {
  test('logs in successfully with valid credentials', async ({ page, loginPage, dashboardPage }) => {
    await page.goto(`${ENV.baseUrl}${ENV.startPath}`, { waitUntil: 'domcontentloaded' });

    await loginPage.login(ENV.username, ENV.password);

    await expect(
      dashboardPage.basicElementsLink,
      'Basic Elements should be available after a successful login'
    ).toBeVisible();
  });

  test('does not log in with invalid credentials', async ({ page, loginPage, dashboardPage }) => {
    await page.goto(`${ENV.baseUrl}${ENV.startPath}`, { waitUntil: 'domcontentloaded' });

    await loginPage.login('invalid-user', 'invalid-password');

    await expect(
      loginPage.username,
      'the username field should remain visible after failed login'
    ).toBeVisible();
    await expect(
      dashboardPage.basicElementsLink,
      'Basic Elements should not be available after failed login'
    ).not.toBeVisible();
  });
});
