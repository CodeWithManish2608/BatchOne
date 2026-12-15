import{Page}from '@playwright/test'

export class dragTodrop{
    constructor(private page:Page){}

    async dragtodrop()
    {
        const page = this.page
        await page.getByTestId('nav-advanced-elements').click()

        const source = page.getByRole('button', { name: 'Draggable source item' })
        const target = page.getByRole('region', { name: 'Drop target area' })

        await source.dragTo(target)
    }


}