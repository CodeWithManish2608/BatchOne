import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  readonly username: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;

  constructor(page: Page) {
    super(page);
    this.username = page
      .getByLabel(/user\s*name|user/i)
      .or(page.getByPlaceholder(/user\s*name|user/i))
      .or(page.locator('input[name*="user" i], input[id*="user" i]'))
      .first();
    this.password = page
      .getByLabel(/password/i)
      .or(page.locator('input[type="password"]'))
      .first();
    this.loginButton = page.getByRole('button', { name: /log\s*in|sign\s*in|submit/i }).first();
  }

  async login(user: string, pass: string) {
    await expect(this.username).toBeVisible();
    await this.username.fill(user);
    await this.password.fill(pass);
    await this.loginButton.click();
  }
}
