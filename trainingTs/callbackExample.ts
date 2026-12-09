function informMe(name: string)
{
    console.log("Your oder has been placed ")
}

function OrderFood(cb: (name:string)=> void)
{

    console.log('ordering food, added to cart and payment is done')
    cb('Harshad')

}
OrderFood(informMe)

//OrderFood(()=> informMe('Manish')) send the arugment through callback function