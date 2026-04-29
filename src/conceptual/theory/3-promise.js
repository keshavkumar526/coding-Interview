/*
settled -> done (could be rejected/fail  or fulfilled/success)
*/

const firstProcess = (x) => {
    return new Promise((res, rej) => {
        const result = true
        if (result) {
            setTimeout(() => {
                res({ data: ['name', 2] })
            }, 3000);
        }
        else {
            rej('promise is rejected')
        }
    })
}

const otherProcess = (x) => {
    return new Promise((res, rej) => {
        const result = true
        if (result) {
            setTimeout(() => {
                res({ msg: 'hogya ji hogya', data: x })
            }, 3000);
        }
        else {
            rej('promise another is rejected')
        }
    })
}

firstProcess('lolu')
    .then((x) => { return otherProcess(x) })
    .then((x) => { console.log(x) })
    .catch(e => console.log(e))
    .then((x) => console.log(x))// if you put then after catch it'll run


const func = async () => {
    try {
        const d1 = await firstProcess('lolu 2')
        const d2 = await otherProcess(d1)
        console.log({ d1, d2 })
        return d2
    } catch (e) {
        console.log(e.message)
    }
}

func()




// PROMISE APIs

/*

Promise.all() 
    - If one of the process have error, it'll immediately return error w/0 even solving other promises
    - On error, it'll not wait for other promises
    
Promise.allSettled()
    - Even on error, it'll return all the promises (rejected or resolved)

Promise.race()
    - Process which is finished first, will get returned
    - Finished or settled means it could be fail/pass.

Promise.any()
    - It's similar to race
    - But it'll return the first successful (fulfilled promise)
    - If everything fail, the result will be aggregated error (array of all processes)
*/

const p1 = new Promise((res, rej) => {
    setTimeout(() => {
        rej('p1 resolved')
    }, 2000);
})
const p2 = new Promise((res, rej) => {
    setTimeout(() => {
        rej('p2 rejected')
    }, 4000);
})
const p3 = new Promise((res, rej) => {
    setTimeout(() => {
        rej('p3 resolved')
    }, 6000);
})

const finalAll = Promise.all([p1, p2, p3])
    .then(res => console.log('all ', res))
    .catch(e => console.log('all ', e))

const finalAllSettled = Promise.allSettled([p1, p2, p3])
    .then(res => console.log('allsettled ', res))
    .catch(e => console.log('allsettled ', e))

const finalRace = Promise.race([p1, p2, p3])
    .then(res => console.log('race ', res))
    .catch(e => console.log('race ', e))

const finalAny = Promise.any([p1, p2, p3])
    .then(res => console.log('any ', res))
    .catch(e => console.log('any ', e))
