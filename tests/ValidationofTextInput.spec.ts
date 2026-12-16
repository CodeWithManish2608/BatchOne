import{testcase}from '../fixtures/auth'
import{textInput}from '../pages/textInputs'

testcase('Validation of table', async({auth})=>{

    const a= new textInput(auth)
    await a.formfilling()

})