import{testcase}from '../fixtures/auth'
import{dragTodrop}from '../pages/dragNdrop'

testcase('Verifying the drag and drop validation', async({auth})=>{

    const x = new dragTodrop(auth)
    await x.dragtodrop()
})