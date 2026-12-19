import{testcase}from '../fixtures/auth'
import{jsonDataform}from '../pages/validationJsonTestData'

testcase('Validation of table', async({auth})=>{


    const x = new jsonDataform(auth)
    await x.formfilling()
});