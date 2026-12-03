import{test, expect}from '@playwright/test'


test('TestCase001- Verify Web app access', async({page})=>{

    test.setTimeout(60000)

    const baseUrl = 'https://automationpracticehubapp.netlify.app/'

    await page.goto(baseUrl)

    await page.getByPlaceholder('Admin').fill('Admin')
    await page.getByTestId('login-password').fill('Hello@123')

    await page.getByRole('button', {name: 'Sign In'}).click()

    await expect(page.getByTestId('nav-basic-elements')).toBeVisible()


    //id="first-name"

    await page.locator("//input[@id='first-name']").fill('John')
    await page.getByPlaceholder('Enter your last name').fill('Test123')
    await page.getByTestId('email').fill('John@test1234.com')
    await page.getByTestId('password').fill('Hello@12345')
    await page.locator('#feedback').fill('ALL GOOD')

   // await page.getByRole('button', {name: 'Submit'}).first().click()

    await page.getByTestId('text-inputs-section').getByTestId('submit-btn').click()

    await expect(page.locator('.alert.alert-success.mt-md')).toHaveText('details saved successfully')

    //
    await page.getByTestId('buttons-section').getByTestId('submit-btn').click();

    const saveButton = page.getByTestId('save-btn').nth(0)
    await saveButton.waitFor({state: 'visible'}) //explicitWait
    await saveButton.click()




    //Waits
    await page.waitForTimeout(2000) //avoid
    await page.waitForEvent('download') //this is for event handling
    await page.waitForLoadState('networkidle') //Load state for dom content
    await page.waitForURL('') // wait another navigation

})
