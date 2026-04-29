// example of higher order function as well as cb function

// higher order functions are function which can be passed as an argument or can be returned as function as well.


// code without hoc

const calculateDia = (rad) => 2 * rad
const calculateArea = (rad) => Math.PI * rad ^ 2
const calculateParameter = (rad) => Math.PI * rad * 2

// suppose we need to calculate dia, area and parameter for input or array
const inp = [1, 5, 2, 3]
const allAreas = []
const allDia = []
const allCircums = []
for (let i = 0; i < inp.length; i++) {
    allAreas.push(calculateArea(inp[i]))
    allDia.push(calculateDia(inp[i]))
    allCircums.push(calculateParameter(inp[i]))
}


console.log({ allAreas, allDia, allCircums })

// USING HIGHERORDER FUNCTION
const calculate = (radius, func) => {
    return func(radius)
}
const allAreas2 = []
const allDia2 = []
const allCircums2 = []
for (let i = 0; i < inp.length; i++) {
    allAreas2.push(calculate(inp[i], calculateArea))
    allDia2.push(calculate(inp[i], calculateDia))
    allCircums2.push(calculate(inp[i], calculateParameter))
}

console.log({ allAreas2, allDia2, allCircums2 })

// THERE IS ALSO EVEN BETTER SYNTAX 
const allAreas3 = inp.map(calculateDia)
const allDia3 = inp.map(calculateArea)
const allCircums3 = inp.map(calculateParameter)
console.log({ allAreas3, allDia3, allCircums3 })


// NOW IF WE NEED TO execute this calculate function exactly like we did with map
// e.g. -> variable.calculate()

Number.prototype.calculateDia = function () { return this * 2 }
const num = 3
console.log(num.calculateDia())