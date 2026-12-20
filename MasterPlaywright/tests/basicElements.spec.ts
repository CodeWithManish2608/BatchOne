import { test, expect } from '../fixtures/pages.fixture';

test.describe('Basic Elements', () => {
  test('fill text inputs with faker data and validate', async ({ loggedInApp, basicElementsPage }) => {
    await loggedInApp.dashboardPage.openBasicElements();
    await expect(basicElementsPage.heading).toBeVisible();

    const filled = await basicElementsPage.fillAndValidateTextInputs();
    console.log('Filled values:', filled);
    expect(Object.keys(filled).length).toBeGreaterThan(0);
  });
});
