/*
    hoisting is the process where variable and function declarations are conceptually moved to the top of their scope (either global or function) before code execution. It's important to note that only the declaration is hoisted, not the initialization (assignment of a value). This means you can use a variable or function before it's formally declared in the code, but if it's a variable and has not been initialized, it will have a value of undefined. 
*/



/* QUESTION */
var x = 1;
a1();
b1();
console.log('QUESTION 1', x);
function a1() {
    var x = 2; // remember this is inside function scope
    console.log('QUESTION 1', x)
}
function b1() {// remember this is inside function scope
    var x = 3;
    console.log('QUESTION 1', x)
}

// explaination -> here each function execution has it's own execution context generated, inside which variable x will have it's memory allocated. this execution context will vanished after function execution is done



/* QUESTION */
var y = 1;
{
    var y = 2; // remember this is inside funcblocktion scope
}
{// remember this is inside block scope
    var y = 3;
}
console.log('QUESTION 2', y)
console.log('QUESTION 2', y);
console.log('QUESTION 2', y)

// Note -> main variable'll get updated in global scope, as var declarations inside {} block overwriting the x


/* QUESTION */
var z;
blah()
function blah(){
    var z =4;
    console.log('QUESTION 3', z)
}
console.log('QUESTION 3', z)


/* QUESTION */
/* QUESTION */
let a = 1;
{
    let a = 2; // remember this is inside funcblocktion scope
}
{// remember this is inside block scope
    let a = 3;
}
console.log('QUESTION 4', a)
console.log('QUESTION 4', a);
console.log('QUESTION 4', a)