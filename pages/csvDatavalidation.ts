import { Page, expect } from '@playwright/test'
import { readCSV } from '../utils/csvReader'
import path from 'path'

export class csvData {
    constructor(private page: Page) {}

    async formfilling() {
        const csv = readCSV(path.join(__dirname, '../testData/testdata.csv'))

        for (const userData of csv) {
            const page = this.page

            const firstName = page.locator("//input[@id='first-name']")
            const lastName = page.getByPlaceholder('Enter your last name')
            const email = page.getByTestId('email')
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