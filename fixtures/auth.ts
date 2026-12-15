import{test as base}from '@playwright/test'


type myFixture ={
    auth: any
}

export const testcase = base.extend<myFixture>({
    auth: async({page}, use)=>{

        await page.goto(process.env.BASEURL)
        await page.getByPlaceholder('Admin').fill(process.env.QA_USERNAME)
        await page.getByTestId('login-password').fill(process.env.QA_PASSWORD)
        await page.getByRole('button', {name: 'Sign In'}).click()

        await use(page)

    }
})

