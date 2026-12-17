import{testcase}from '../fixtures/auth'
import{windows}from '../pages/Windows'

testcase('Validation of newWindow and newTab', async({auth})=>{

    const x= new windows(auth)
    await auth.getByTestId('nav-advanced-elements').click()
    await x.newWindow1(auth.context())
    await x.newTab2(auth.context())
    await x.multiWindows(auth.context())
    await x.navigateToEcom()
})