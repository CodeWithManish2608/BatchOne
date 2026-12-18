import{Page}from '@playwright/test'

export class iframe{
    constructor(private page:Page){}

    async IframeSection()
    {
        const frame = this.page.frameLocator('#iframe-section')

        await frame.getByTestId('iframe-input').fill('Hello World')
        await frame.getByTestId('iframe-submit').click()
    }

    async NestedIframe()
    {
        const parentFrame = this.page.frameLocator('#parent-iframe')
        const childFrame = parentFrame.frameLocator('#child-iframe')

        await childFrame.locator('#child-iframe-input').fill('I am nested Iframe')
        await childFrame.locator('#child-iframe-submit').click()
    }

    
}