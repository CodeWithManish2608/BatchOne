import{Page}from '@playwright/test'

export class textInput{
    constructor(private page:Page){}

    async formfilling()
    {
            const page = this.page
            await page.locator("//input[@id='first-name']").fill('John')
            await page.getByPlaceholder('Enter your last name').fill('Test123')
            await page.getByTestId('email').fill('John@test1234.com')
            await page.getByTestId('password').fill('Hello@12345')
            await page.locator('#feedback').fill('ALL GOOD')
            const submitBtn = page.getByTestId('text-inputs-section').getByTestId('submit-btn')
            await submitBtn.click()

            console.log(`I have clicked on submit button ${submitBtn} Form Submitted `)
            
    }
}