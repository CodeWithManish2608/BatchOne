import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { fakeValueFor } from '../utils/dataFactory';

export class BasicElementsPage extends BasePage {
  readonly heading: Locator;
  readonly textInputsSection: Locator;
  readonly textFields: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: /basic elements/i }).first();
    // Section that contains the "Text Inputs" title; falls back to the whole page.
    this.textInputsSection = page
      .locator('section, div, form')
      .filter({ has: page.getByText(/text inputs?/i) })
      .last();
    this.textFields = this.textInputsSection.locator(
      'input:not([type=checkbox]):not([type=radio]):not([type=submit]):not([type=button]):not([type=file]):not([type=hidden]):not([type=range]):not([type=color]), textarea'
    );
  }

  /** Fills every text-like input with faker data and validates the value was set. */
  async fillAndValidateTextInputs(): Promise<Record<string, string>> {
    await expect(this.textFields.first()).toBeVisible();
    const count = await this.textFields.count();
    expect(count, 'at least one text input should exist').toBeGreaterThan(0);

    const filled: Record<string, string> = {};
    for (let i = 0; i < count; i++) {
      const field = this.textFields.nth(i);
      if (!(await field.isVisible()) || !(await field.isEditable())) continue;

      const type = (await field.getAttribute('type')) ?? 'text';
      const tag = await field.evaluate((el) => el.tagName.toLowerCase());
      const hint = [
        await field.getAttribute('name'),
        await field.getAttribute('id'),
        await field.getAttribute('placeholder'),
        await field.getAttribute('aria-label'),
        tag === 'textarea' ? 'textarea' : '',
      ].filter(Boolean).join(' ');

      const value = fakeValueFor(hint, type);
      await field.fill(value);
      await expect(field).toHaveValue(value);
      filled[hint || `field-${i}`] = value;
    }
    return filled;
  }
}
