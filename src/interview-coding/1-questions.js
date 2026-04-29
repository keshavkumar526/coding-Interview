// QUESTION -  To get duplicate entries in array
const arr = [2, 4, 32, 4324, 43, 35, 53, 34, 32, 43, 2]

const duplicateFinder = (arr) => {
    for (let i = 0; i < arr.length; i++) {
        if (arr.indexOf(arr[i]) !== i) {
            return arr[i]
        }
    }
}

// NOTES ->
// simply takes value and starts finding from first position    
arr.indexOf(3211) //-1
// start finding from last position
arr.lastIndexOf(43) //10
// takes callback function as argument to get first result
arr.findIndex((x) => x > 32) //3



// QUESTION - To find max value in the array
const maxFinder = (arr) => {
    return arr.reduce((a, c) => { return a > c ? a : c }, 0)
}


// QUESTION -To find second largest value and remove first largest value in array (without using max function)
const removeLargest = (arr) => {
    const max = maxFinder(arr)
    arr.splice(arr.indexOf(max), 1)
    return arr
}

//console.log(removeLargest(arr))


// we can find max and minimum value from array (nums) as below
//console.log(Math.max(...arr))
//console.log(Math.min(...arr))


// QUESTION - To find factorial of number
const num = 23
const calculateFactorial = (n) => {
    let final = 1
    while (n > 1) {
        final = final * n
        n = n - 1
    }
    return final
}
//console.log(calculateFactorial(3))

// recursion method
const factorialRecursive = (n) => {
    if (n > 1) return n * factorialRecursive(n - 1)
    return n
}

//console.log(factorialRecursive(3))


// Question - check if string is palindrome
const name = 'nitin'
const stringReverse = (s) => {
    let fianl = ''
    for (let i = s.length - 1; i >= 0; i--) {
        fianl += s[i]
    }
    return fianl
}
const isPalindrome = (str) => {
    return str === stringReverse(str)
}

//console.log(isPalindrome(name))


// QUESTION  - GUESS THE OUTPUT
for (var i = 0; i < 5; i++) {
    setTimeout(() => {
        // //console.log(i)
    }, 0)
}
// ANSWER -> 5 5 5 5 5
// REASON -> let is block-scoped. In each iteration, a new i is created in its own scope.Each setTimeout callback closes over a separate copy of i.


// QUESTION  - GUESS THE OUTPUT
for (let i = 0; i < 5; i++) {
    setTimeout(() => {
        // //console.log(i)
    }, 0)
}
// ANSWER ->  1 2 3 4 5 
// REASON -> i refering to variable in thier seperate scope, so it's not in global scope but in closure that's why it's value is different


// QUESTION  - GUESS THE OUTPUT
for (var i = 0; i < 5; i++) {
    function func(x) {
        setTimeout(() => {
            // //console.log(x)
        }, 0)
    }
    func(i)
}
// ANSWER ->  1 2 3 4 5
// REASON ->Here, func(i) passes the current value of i as x. x becomes a parameter local to each function call, so it is preserved independently.Each setTimeout callback captures its own copy of x.



// array soring 