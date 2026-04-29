// function statement 
// function declaration
function a() {
    console.log('a is called')
}

// function expression 
const b = function () { } // this can't be called  before declearation

// Ananymous function
// ()=>{}
// or
// function (){}
// but this will give error because ananymous functions can only be passes as a value (as we did above example)


// named function expression
const c = function xyz(){}
c() // WILL WORK
xyz() // won't work


// parameters vs arguments
// parameters are values passed to function during declearation or writing the function
// argument are values passed to a function when function being called

// FIRST CLASS FUNCTION/CITIZENS
// it's core conect of js according to which we can pass functino as argument, parameter to other functions
// also we can return a function from another function