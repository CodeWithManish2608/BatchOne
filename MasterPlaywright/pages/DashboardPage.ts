import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class DashboardPage extends BasePage {
  readonly basicElementsLink: Locator;
  readonly advancedElementsLink: Locator;

  constructor(page: Page) {
    super(page);
    this.basicElementsLink = page
      .getByRole('link', { name: /basic elements/i })
      .or(page.getByRole('button', { name: /basic elements/i }))
      .or(page.getByText(/basic elements/i))
      .first();
    this.advancedElementsLink = page
      .getByRole('link', { name: /advanced elements/i })
      .or(page.getByRole('button', { name: /advanced elements/i }))
      .or(page.getByText(/advanced elements/i))
      .first();
  }

  async openBasicElements() {
    await this.basicElementsLink.click();
  }

  async openAdvancedElements() {
    await this.advancedElementsLink.click();
  }
}
