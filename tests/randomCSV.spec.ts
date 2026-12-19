import{testcase }from '../fixtures/auth'
import {readCSV}from '../utils/csvReader'
import path from 'path'
import{csvData}from '../pages/csvDatavalidation'


testcase('Verifying the drag and drop validation', async({auth})=>{
    testcase.setTimeout(60000)
    const x= new csvData(auth)
    await x.formfilling()
  
})