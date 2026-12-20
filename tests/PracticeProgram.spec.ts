import{test, expect}from '@playwright/test'


test('Login into RWE application', async({page})=>{

await page.goto('https://landsupport.irth.com/RWE/login/login.aspx')


const text = await page.getByText('The new name for geoAMPS')
expect(text).toHaveText('The new name for geoAMPS')

const username = page.locator('#UCLogin_inpTxtUserName')
await username.fill('geosupport')

const password = page.locator('#UCLogin_inpTxtPassword')
await password.fill('geoIrth@2024')

const loginButton = page.getByRole('button', {name:'Log in'})
await expect(loginButton).toBeVisible()
await loginButton.click()


 await page.waitForLoadState('networkidle');


const HoverProject = page.getByRole('link', {
    name: 'Project',
    exact: true
});


 await expect(HoverProject).toBeVisible({ timeout: 15000 });
await HoverProject.hover()

const Royalty =page .getByText('Royalty Processing', {exact : true})
    await expect(Royalty).toBeVisible();
await Royalty.hover()

const RevenueData = page.getByRole('link', {
     name :'Revenue Data', 
     exact:true
    });

    await expect(RevenueData).toBeVisible({timeout: 15000})
    await RevenueData.click()
    
 
 })



