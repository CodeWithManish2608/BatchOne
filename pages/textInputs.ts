import{Page}from '@playwright/test'
import{faker}from '@faker-js/faker'
import{helper}from '../utils/ulHelper'

export class textInput{
    constructor(private page:Page){}

    async formfilling()
    {
            const page = this.page
            const help = new helper(page)
        
            const firstName = page.locator("//input[@id='first-name']")
            const lastName =  page.getByPlaceholder('Enter your last name')
            const email =  page.getByTestId('email')
            const Password = page.getByTestId('password')
            const feedBack = page.locator('#feedback')
            const submitBtn = page.getByTestId('text-inputs-section').getByTestId('submit-btn')
            
            const firstnameInput = faker.person.firstName()
            const lastnameInput = faker.person.lastName()
            const emailInput = faker.internet.email()
            const passowrdInput = faker.internet.password()
            const feedbackInput = faker.finance.accountName()

           
            await help.write(firstName,firstnameInput)
            await help.write(lastName, lastnameInput)
            await help.write(email, emailInput)
            await help.write(Password,passowrdInput)
            await help.write(feedBack,feedbackInput)
            
            await help.click(submitBtn)
            await help.TakeScreenshot("FormSubmitted1")
            console.log('I have clicked on submit button form Submitted ')
            
    }
}