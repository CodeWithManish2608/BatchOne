import{test, expect}from '@playwright/test'
import{login}from '../pages/login'
import{textInput}from '../pages/textInputs'

test('Validation of table', async({page})=>{

    const x = new login(page)
    await x.doLogin()

    const a= new textInput(page)
    await a.formfilling()

})