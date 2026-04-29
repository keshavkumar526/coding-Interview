// write a debouncing function
const debounce = (func, delay) => {
    let timer;
    return (...args) => {
        clearTimeout(timer)
        timer = setTimeout(() => {
            func(...args)
        }, delay)
    }
}

// const debounceLog = debounce((x) => console.log(x), 3000)
// debounceLog('blah')
// debounceLog('blah2')
// debounceLog('blah3')



const throttle = (func, limit) => {
    let timeDone = true
    return (...args) => {
        if (timeDone) {
            timeDone = false
            setTimeout(() => {
                func(...args)
                timeDone = true
            }, limit)
        } else {
            console.log('Cannot cross rate limit')
        }
    }
}

const throttleLog = throttle((x) => { console.log('throttled', x), 2000 })
throttleLog(1)
throttleLog(2)
throttleLog(3)