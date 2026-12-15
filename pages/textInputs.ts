import{Page}from '@playwright/test'
import{faker}from '@faker-js/faker'
export class tepagetInput{
    constructor(private page:Page){}

    async formfilling()
    {
        //tepaget-inputs-section
            const page = this.page
            const firstName = page.locator("//input[@id='first-name']")
            const lastName =  page.getByPlaceholder('Enter your last name').fill('Test123')
            const email =  page.getByTestId('email').fill('John@test1234.com')
            const Password = page.getByTestId('password').fill('Hello@12345')
            const feedBack = page.locator('#feedback').fill('ALL GOOD')
            const submitBtn = page.getByTestId('text-inputs-section').getByTestId('submit-btn')
            
            const firstnameInput = faker.person.firstName()
            const lastnameInput = faker.person.lastName()
            const emailInput = faker.internet.email()
            const passowrdInput = faker.internet.password()
            const feedbackInput = faker.finance.accountName()

            await firstName.fill(firstnameInput)
            
            
            
            await submitBtn.click()

            console.log(`I have clicked on submit button ${submitBtn} Form Submitted `)
            
    }
}