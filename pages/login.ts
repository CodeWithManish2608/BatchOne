import{Page, expect}from '@playwright/test'

export class login{
    constructor(private page:Page){}

   async doLogin()
    {
        const page = this.page
        const baseUrl = 'https://automationpracticehubapp.netlify.app/'

        await page.goto(baseUrl)

        await page.getByPlaceholder('Admin').fill('Admin')
        await page.getByTestId('login-password').fill('Hello@123')

        await page.getByRole('button', {name: 'Sign In'}).click()
    }
}