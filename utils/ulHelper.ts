import{Page, Locator}from '@playwright/test'

export class helper{
    constructor(private page:Page){}

    async write(x:Locator, value: string)
    {
        //await page.getBYTestId('username').fill('Manish')
        await x.fill(value)
        console.log(`I have filled text input ${value}` )

    }
    async click(x:Locator)
    {
        console.log('Button is clicking')
        await x.click()
        console.log('Button Element is clicked')

    }

    async TakeScreenshot(name:string)
    {
        await this.page.screenshot({
            path: `screnshot/${name}.png`,
           // fullPage: true
        })
    }
}