const name = {
    firstName: "lovely",
    lastNaem: "kumar",
    printFullName: function () {
        console.log(this.firstName + " " + this.lastNaem)
    }
}

name.printFullName()

const name2 = {
    firstName: "Babbu",
    lastNaem: "Mann",
    // we can copy code of previous object if we want to use this method here as well
    // but that won't be good practice
}

// Here we can use "FUNCTION BORROWING" using "call" method
// Object.method.call(reference to object (where this should be pointing to), )
name.printFullName.call(name2)

// genereally we use these type of function outside like
let printFullName = function () {
    console.log(this.firstName + " " + this.lastNaem)
}
printFullName.call(name2)
printFullName.call(name)

// now if our function is taking arguments, we can pass them as 2nd argument as 1st argument refers to this or object on which we're calling
const printData = function (age, gender) {
    console.log(this.firstName + " " + this.lastNaem + " has age of " + age + " is " + gender)
}
printData.call(name2, 23, "male")
// APPLY -> it's same as call but just with simple changesvb    
printData.apply(name2, [23, "male"])

const temp = printData.bind(name2, 23, "male")
temp()