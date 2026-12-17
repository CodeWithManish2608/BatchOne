import{Page, BrowserContext, expect}from '@playwright/test'

export class windows{
    constructor(private page: Page){}

    async newWindow1(context: BrowserContext)
    {
        const [newWindow] = await Promise.all([
            context.waitForEvent('page'),
            this.page.locator('#open-window-btn').click()
        ])
        const heading = newWindow.locator('#popup-heading')
        console.log(await heading.innerText())
        await newWindow.close()
    }

    async newTab2(context: BrowserContext)
    {
        
        const [newTab] = await Promise.all([
            context.waitForEvent('page'),
            this.page.locator('#open-tab-btn').click()
        ])
        const heading = newTab.locator('#tab-heading')
        console.log(await heading.innerText())
        await newTab.close()
    }

    async navigateToEcom()
    {
        await this.page.getByTestId('nav-ecommerce').click()
    }

    async multiWindows(context: BrowserContext)
    {   
        
        await this.page.getByLabel('Open Multiple Windows').click()

        await expect.poll(async()=> (context.pages()).length).toBe(4)

        const pages = context.pages()
        for(let i=0; i<pages.length; i++)
        {
            const x = pages[i]
            console.log(await x.title())
        }

    }
}