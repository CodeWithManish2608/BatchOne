import{testcase}from '../fixtures/auth'
import {iframe}from '../pages/iframe'

testcase('validation of iframe and nestedIframe', async ({auth})=>{
    
    await auth.locator('#nav-advanced-elements').click()
    const x = new iframe(auth)
    await x.IframeSection()
    await x.NestedIframe()

})