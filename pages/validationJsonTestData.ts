import{Page}from '@playwright/test'
import{expect}from '@playwright/test'
import data from '../testData/data.json'

export class jsonDataform{
    constructor(private page:Page){}

    async formfilling()
    {
        const priyaOnly = data.filter((user) => user.firstName === 'Priya');
        
        for(const userData of priyaOnly){
            const page = this.page

            const firstName = page.locator("//input[@id='first-name']")
            const lastName =  page.getByPlaceholder('Enter your last name')
            const email =  page.getByTestId('email')
            const Password = page.getByTestId('password')
            const feedBack = page.locator('#feedback')
            const submitBtn = page.getByTestId('text-inputs-section').getByTestId('submit-btn')

            await firstName.fill(userData.firstName)
            await lastName.fill(userData.lastName)
            await email.fill(userData.email)
            await Password.fill(userData.password)
            await feedBack.fill(userData.feedback)

            await submitBtn.click()
            await expect(page.locator('.alert.alert-success.mt-md')).toHaveText('details saved successfully')

        }
    }
}