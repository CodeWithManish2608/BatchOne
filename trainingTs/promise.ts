
let foodReady = false

const orderFood = new Promise((resolve, reject)=>{


    if(foodReady)
    {
        resolve('Your order is delivered')
    }
    else
    {
        reject('Your order cancelled')
    }
})
orderFood
    .then((msg)=>{console.log(msg)})
    .catch((err)=>{console.log(err)})
