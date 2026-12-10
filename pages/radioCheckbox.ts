import{Page, expect}from '@playwright/test'

export class radioCheck{
    constructor(private page:Page){}

   async radio()
    {
        const male = this.page.locator('#gender-male')
        await male.check()
        await expect(male).toBeChecked()
        await expect(this.page.getByTestId('radio-selection')).toContainText('Selected: male')
    }


    async checkbox()
    {
        const tnc = this.page.getByLabel('Terms and Conditions')
        await tnc.check()
        await expect(tnc).toBeChecked()
        await expect(this.page.getByTestId('checkbox-selection')).toHaveText('Checked: Terms and Conditions')
        await this.page.waitForTimeout(2000)
        await tnc.uncheck()
        await expect(tnc).not.toBeChecked()

    }
}

