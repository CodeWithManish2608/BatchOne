const student = {
  name: 'Jane',

};

//when we use ? there is undefined if the propery is not mentioned in object
//if we dont use it, it will be type Error
console.log(student.address?.city); 

export{}