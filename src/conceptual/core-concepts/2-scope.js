/*

--------------------------------------------------------------------------------------------

Question 1: Nested Function Scoping
var a = 1;
function outer() {
    var a = 2;
    function inner() {
        a++;
        var a = 5;
        console.log(a);
    }
    inner();
}
outer();
console.log(a);

--------------------------------------------------------------------------------------------

Question 2: Hoisting with Conditional Blocks
function test() {
    console.log(a);
    console.log(foo());
    
    var a = 1;
    function foo() {
        return 2;
    }
    
    if (true) {
        var a = 3;
        function foo() {
            return 4;
        }
    }
    console.log(a);
    console.log(foo());
}
test();

--------------------------------------------------------------------------------------------

Question 3: Block Scoping with let/var
var x = 10;
let y = 20;
{
    var x = 30;
    let y = 40;
    console.log(x);
    console.log(y);
}
console.log(x);
console.log(y);

--------------------------------------------------------------------------------------------

Question 4: Complex Closure
function createIncrement() {
    let count = 0;
    function increment() { 
        count++;
    }
    
    let message = `Count is ${count}`;
    function log() {
        console.log(message);
    }
    
    return [increment, log];
}

const [increment, log] = createIncrement();
increment();
increment();
increment();
log();

--------------------------------------------------------------------------------------------

Question 5: Temporal Dead Zone
function temporalExample() {
    const funcs = [];
    
    for (var i = 0; i < 3; i++) {
        funcs.push(function() { console.log(i); });
    }
    
    for (let j = 0; j < 3; j++) {
        funcs.push(function() { console.log(j); });
    }
    
    funcs.forEach(fn => fn());
}
temporalExample();

--------------------------------------------------------------------------------------------

Question 6: Function vs Block Scoping
var a = 1;
let b = 2;

function scopeTest() {
    var a = 3;
    let b = 4;
    
    if (true) {
        var a = 5;
        let b = 6;
        console.log(a);
        console.log(b);
    }
    
    console.log(a);
    console.log(b);
}

scopeTest();
console.log(a);
console.log(b);

--------------------------------------------------------------------------------------------

Question 7: Hoisting with Function Expressions
function hoistingTest() {
    console.log(typeof foo);
    console.log(typeof bar);
    
    var foo = function() {};
    function bar() {}
    
    console.log(typeof foo);
    console.log(typeof bar);
}
hoistingTest();

--------------------------------------------------------------------------------------------

Question 8: Nested Scopes with Arrow Functions
const obj = {
    x: 10,
    foo: function() {
        const bar = () => {
            console.log(this.x);
        };
        bar();
        
        const baz = function() {
            console.log(this.x);
        };
        baz();
    }
};

obj.foo();

--------------------------------------------------------------------------------------------

Question 9: Immediately Invoked Function Expressions
var counter = (function() {
    var privateCounter = 0;
    
    function changeBy(val) {
        privateCounter += val;
    }
    
    return {
        increment: function() {
            changeBy(1);
        },
        decrement: function() {
            changeBy(-1);
        },
        value: function() {
            return privateCounter;
        }
    };
})();

counter.increment();
counter.increment();
console.log(counter.value());
counter.decrement();
console.log(counter.value());
console.log(typeof privateCounter);

--------------------------------------------------------------------------------------------

Question 10: Advanced Closure Challenge
function createClosures() {
    let functions = [];
    let i = 0;
    
    for (i = 0; i < 3; i++) {
        functions.push(function() { return i; });
    }
    
    return functions;
}

function createClosuresFixed() {
    let functions = [];
    
    for (let i = 0; i < 3; i++) {
        functions.push(function() { return i; });
    }
    
    return functions;
}

const closures = createClosures();
const fixedClosures = createClosuresFixed();

console.log(closures[0](), closures[1](), closures[2]());
console.log(fixedClosures[0](), fixedClosures[1](), fixedClosures[2]());

*/















/*
  -------------------------  QUESTION 1-------------------------
*/
a1()
function a1() {
    console.log('question-1', b)
}
var b = 10;
a1();


/*
   ------------------------- QUESTION 2-------------------------
*/
function a2() {
    var b2 = 10;
    c()
    function c() { console.log('question-2', b2) }
}
a2()
// console.log(b2);  //uncomment this before running



// -------------------------TIP 1-------------------------
/*
 Variable with let/const can't be redclared within same scope
 but can be done with var
*/

// let case
let a3 = 3;
// let a3 = 4; // SyntaxError: Identifier 'a3' has already been declared

// var case
var b3 = 4;
var b3 = 5; // will run without problem
console.log('tip-1', { b3 })

// const case
// const c3 =1;  //SyntaxError: Missing initializer in const declaration
// c3 = 3 //TypeError: Assignment to constant variable.


// -------------------------TIP 2-------------------------
{
    var a4 = 3;
    const b4 = 4;
    const c4 = 5;
    console.log('tip-2', a4)
    console.log('tip-2', b4)
    console.log('tip-2', c4)
}
console.log('tip-2', a4)
// console.log('tip-2', b4)//ReferenceError: b4 is not defined
// console.log('tip-2', c4)


// -------------------------TIP 3 (SHADOWING)-------------------------
var a5 = 100;
{
    var a5 = 10;
    let b5 = 23;
    const c5 = 13;
    console.log('tip-3', a5);
    console.log('tip-3', b5);
    console.log('tip-3', c5);
}
console.log('tip-3', a5);// here a5 will be over written because inside block initialization updated the variable in global scope (var dec in global scope even when declared inside {})


// -------------------------TIP 4 (SHADOWING)-------------------------
let a6 = 100;
{
    let a6 = 10;
    let b6 = 23;
    const c6 = 13;
    console.log('tip-3', a6);
    console.log('tip-3', b6);
    console.log('tip-3', c6);
}
console.log('tip-3', a6);
// here a6 is preserved in script scope because a6 inside {} block had scope inside that block only


// -------------------------TIP 5 (ILLEAGAL SHADOWING)-------------------------
let a7 = 100;
{
    // var a7 = 10; //SyntaxError: Identifier 'a7' has already been declared
    console.log('tip-3', a7);
}
console.log('tip-3', a7);
//
// but this will work
var a8 = 100;
{
    let a8 = 10;
    console.log('tip-3', a8);
}
console.log('tip-3', a8);


/*
   ------------------------- QUESTION 3-------------------------
*/
var a9 = 1;
function outer() {
    var a9 = 2;
    function inner() { // here a is undefined because it's value was declared in this scope
        a9++; //so when we try to incremnet it. it's value was undefined and became NAN
        var a9 = 5; // here value if a is overwritten to 5; from NAN
        //But if this was not written then it'll find value of a from parent scope, so then a will be 3 (after increment)
        console.log(a9);
    }
    inner();
}
outer();
console.log(a9);


/*
   ------------------------- QUESTION 4-------------------------
   HOISTING WITH CONDITIONAL BLOCK
*/
function test() {
    console.log(a10);
    console.log(food());

    var a10 = 1;
    function food() {
        return 2;
    }

    if (false) {
        var a10 = 3;
        function food() {
            return 4;
        }
    }
    console.log(a10);
    console.log(food());
}
test();



/*
   ------------------------- QUESTION 5-------------------------
*/
function createIncrement() {
    let count = 0;
    function increment() {
        count++;
        console.log('count', count)
    }

    let message = `Count is ${count}`;
    function log() {
        console.log(message); // here message has 0, because it is not changing dynamically but just declared once 'message' variable
        // it would have change if code was written in this manner
    }

    console.log('count in scope create increment ', count) // here count value is zero because this function createIncrement only ran once and hold value of count 0 it has nothing to do with how many times increment function ran, because createIncrement function only ran one time that's why it holds value 0;

    // function log() {
    //     console.log(`Count is ${count}`);  // so whenever this function ran, it'll try to fetch current value of count because we are dynamically passing value of count variable inside it

    //     // the main difference from above code is that, the message variable will have value of count 0 (always) because message variable is only affected when create increment function ran, but afterwards this variable was untouched so it'll always return 0 (as count)
    // }

    return [increment, log];
}

const [increment, log] = createIncrement();
increment();
increment();
increment();
log();


/*
   ------------------------- QUESTION 6-------------------------
*/
function temporalExample() {
    const funcs = [];

    for (var i = 0; i < 3; i++) {
        funcs.push(function () { console.log(i); });
        // so function execution holds closure i.e. local var and lexical env
        // but it's refering to global scope, which will be updated to value 3 (because i++ will happen and it maybe not enter inside loop but because i will have final value 3)
    }
    
    for (let j = 0; j < 3; j++) {
        funcs.push(function () { console.log(j); });
        // variable with let will have their own enclosed scope for each function execution so even if it has changed each function execution will have it's own closure
        
    }
    funcs.forEach(fn => fn());
}
temporalExample();

for (var i = 0; i <= 5; i++) {
    setTimeout(() => {
        console.log('var', i)
    }, 1000 * i);
}
for (let i = 0; i <= 5; i++) {
    setTimeout(() => {
        console.log('let', i)
    }, 1000 * i);
}

for (let i = 0; i <= 5; i++) {
    function y(a) {
        setTimeout(() => {
            console.log('var with func', a);
        }, 1000 * a);
    }
    y(i)
}



// TIP ->
x()
function x (){
    console.log('outer')
}
x()
{
    function x(){
        console.log('inner')
    }
    x()
}
x()
// so this is because in memory creation phase code inside the block is not evaluated yet, so that's why function x is still it's initial value and during execution phase it's value get's changed

/*
   ------------------------- QUESTION 8-------------------------
*/


const obj = {
    x: 10,
    foo: function() {
        console.log(this)// here this refer to obj itself
        const bar = () => {
            console.log(this.x);// here arrow function doesn't have thier own this binding
            // so it lexcially capture this of surrounding scope i.e. function foo
        };
        bar();
        
        const baz = function() {
            console.log(this.x); // here this is refering to global object
        };
        baz();
    }
};

obj.foo();