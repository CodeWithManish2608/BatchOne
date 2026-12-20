import { test, expect } from '../fixtures/pages.fixture';
import { AdvancedElementsPage } from '../pages/AdvancedElementsPage';

test.describe('Advanced Elements - Iframes', () => {
  test('interacts with an iframe and validates the submitted value', async ({
    loggedInApp,
    page,
  }) => {
    await loggedInApp.dashboardPage.openAdvancedElements();

    const advancedElementsPage = new AdvancedElementsPage(page);
    await advancedElementsPage.validatePageSections();
    await advancedElementsPage.submitIframeText('Playwright iframe test');

    await expect(
      advancedElementsPage.iframeResult,
      'the iframe should display the exact submitted value'
    ).toHaveText('Submitted: Playwright iframe test');
  });

  test('rejects an empty iframe submission', async ({ loggedInApp, page }) => {
    await loggedInApp.dashboardPage.openAdvancedElements();

    const advancedElementsPage = new AdvancedElementsPage(page);
    await advancedElementsPage.submitIframeText('');

    await expect(
      advancedElementsPage.iframeResult,
      'an empty iframe submission should not produce a submitted-value result'
    ).toHaveCount(0);
  });

  test('interacts with a nested iframe and validates the submitted value', async ({
    loggedInApp,
    page,
  }) => {
    await loggedInApp.dashboardPage.openAdvancedElements();

    const advancedElementsPage = new AdvancedElementsPage(page);
    await advancedElementsPage.validatePageSections();
    await advancedElementsPage.submitNestedIframeText('Playwright nested iframe test');

    await expect(
      advancedElementsPage.nestedIframeResult,
      'the nested iframe should display the exact submitted value'
    ).toHaveText('Child submitted: Playwright nested iframe test');
  });

  test('rejects an empty nested iframe submission', async ({ loggedInApp, page }) => {
    await loggedInApp.dashboardPage.openAdvancedElements();

    const advancedElementsPage = new AdvancedElementsPage(page);
    await advancedElementsPage.submitNestedIframeText('');

    await expect(
      advancedElementsPage.nestedIframeResult,
      'an empty nested iframe submission should not produce a submitted-value result'
    ).toHaveCount(0);
  });
});
