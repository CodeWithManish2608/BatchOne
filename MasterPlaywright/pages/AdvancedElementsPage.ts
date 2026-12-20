import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class AdvancedElementsPage extends BasePage {
  readonly heading: Locator;
  readonly iframeSectionHeading: Locator;
  readonly nestedIframeHeading: Locator;
  readonly iframeInput: Locator;
  readonly iframeSubmit: Locator;
  readonly iframeResult: Locator;
  readonly nestedIframeInput: Locator;
  readonly nestedIframeSubmit: Locator;
  readonly nestedIframeResult: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Advanced Elements', exact: true });
    this.iframeSectionHeading = page.getByRole('heading', { name: 'Iframe Section', exact: true });
    this.nestedIframeHeading = page.getByRole('heading', { name: 'Nested Iframe', exact: true });

    const iframe = page.frameLocator('#iframe-section');
    this.iframeInput = iframe.locator('#iframe-input');
    this.iframeSubmit = iframe.getByRole('button', { name: 'Submit', exact: true });
    this.iframeResult = iframe.getByText(/Submitted:/);

    const parentIframe = page.frameLocator('#parent-iframe');
    const childIframe = parentIframe.frameLocator('#child-iframe');
    this.nestedIframeInput = childIframe.locator('#child-iframe-input');
    this.nestedIframeSubmit = childIframe.getByRole('button', { name: 'Submit', exact: true });
    this.nestedIframeResult = childIframe.getByText(/Child submitted:/);
  }

  async validatePageSections(): Promise<void> {
    await expect(this.heading).toBeVisible();
    await expect(this.iframeSectionHeading).toBeVisible();
    await expect(this.nestedIframeHeading).toBeVisible();
  }

  async submitIframeText(text: string): Promise<void> {
    await expect(this.iframeInput).toBeVisible();
    await this.iframeInput.fill(text);
    await expect(this.iframeInput).toHaveValue(text);
    await this.iframeSubmit.click();
  }

  async submitNestedIframeText(text: string): Promise<void> {
    await expect(this.nestedIframeInput).toBeVisible();
    await this.nestedIframeInput.fill(text);
    await expect(this.nestedIframeInput).toHaveValue(text);
    await this.nestedIframeSubmit.click();
  }
}
