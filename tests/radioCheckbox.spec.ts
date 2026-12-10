import{test}from '@playwright/test'
import{radioCheck}from '../pages/radioCheckbox'
import {login}from '../pages/login'

test('validation of radio and checkbox', async({page})=>{

    const auth = new login(page)
    await auth.doLogin()

    const x = new radioCheck(page)
    await x.radio() //male
    await x.checkbox()// tnc
    
})
