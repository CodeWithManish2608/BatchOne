class Animal{

    dog()
    {
        console.log('Dog barks')
    }
}
class Humans{
    men()
    {
        console.log(' Engineer')
    }
}

class eat extends Humans{

    food()
    {
        console.log('food eating')
    }
}
const e = new eat()
e.men()
e.food()



