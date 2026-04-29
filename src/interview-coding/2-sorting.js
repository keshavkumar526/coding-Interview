// HERE WE'LL EXPLORE ALL SORTING ALGORITHMS, ONE BY ONE

const nums = [2, 1, 4, 12, 5, 56, 15, 34, 45, 23]
/*
BUBBLE SORT
    here each element is compared with each other till largest one reaches till end
     parent loop (from start for each element in array till last element)
        Inner loop start from ist element
            keep comparing arr[j] with arr[j+1]
            till largest element reaches at end
        on next interation of i, we repeat the same process
            and focus to place largest element on 2nd last space i.e. 
                arr[arr.length-i-1]
                arr[arr.length - 2]
        on next it'll be arr[arr.length - 3]
        .
        ..
        ...
        so on till we reach at 
            arr.length-i-1 = 0
            i.e. 0 index our ist element at array
        so array is sorted
*/

const bubbleSort = (arr) => {
    let iterationcount = 0
    for (let i = 0; i < arr.length - 1; i++) {
        for (let j = 0; j < arr.length - 1 - i; j++) {
            iterationcount++
            if (arr[j] > arr[j + 1]) {
                const temp = arr[j]
                arr[j] = arr[j + 1]
                arr[j + 1] = temp
            }
        }
    }
    console.log(iterationcount)
    return arr
}
// console.log(bubbleSort(nums))

// RECURSIVE BUBBLE SORT
const recursiveBubbleSort = (arr) => {

}

const numssdf = [2, 1, 4, 12, 5, 56, 15, 34, 45, 23]
/*
 SELECTION SORT
    Here are iterating in similar fasion as we were doing in bubble sort
    but we are not sorting on each iteration of inner looop but 1 swap per iteration of outer loop only.
*/
const selectionSort = (arr) => {
    let iterationcount = 0
    for (let i = 0; i < arr.length; i++) {
        let swappable = i
        let smallestEl = arr[i]
        for (let j = i; j < arr.length; j++) {
            iterationcount++
            if (arr[j] < smallestEl) {
                swappable = j
                smallestEl = arr[j]
            }
        }
        const temp = arr[i]
        arr[i] = arr[swappable]
        arr[swappable] = temp
    }
    console.log(iterationcount)
    return arr
}
console.log('by selection sort', selectionSort(nums))


// RECURSIVE SELECTION SORT

const nums2 = [2, 1, 4, 12, 5, 56, 15, 34, 45, 23]

// INSERTION SORT
/*
 Here we consider an array (sorted) with one elment (it can be from start/end)
 then we pick one element from input array and loop through sorted array
 till we placed that elemnet into right sorted position
*/

const insertionSort = (arr) => {
    let iterationcount = 0
    for (let i = 1; i < arr.length; i++) {// looping through main array
        for (let j = i; j > 0; j--) {  // loopting through new sorted array
            iterationcount++
            if (arr[j] < arr[j - 1]) {
                const temp = arr[j]
                arr[j] = arr[j - 1]
                arr[j - 1] = temp
            }
        }
    }
    console.log(iterationcount)
    return arr
}
// console.log('by insertion sort', insertionSort(nums2))

/* MERGE SORT 
        (YOU NEED TO LEARN RECURSION TO UNDERSTAND THIS, OR YOU CAN LEARN RECURSION BY UNDERTANDING THIS)
        


*/
const mergeSort = (arr) => {
    if (arr.length <= 1) return arr
    const mid = Math.floor(arr.length / 2)
    const left = arr.slice(0, mid)
    const right = arr.slice(mid)
    // console.log({ arr, left, right })
    const sortedLeft = mergeSort(left)
    const sortedRight = mergeSort(right)
    return merge(sortedLeft, sortedRight)
}

const merge = (left, right) => {
    const merged = []
    let i = 0;
    let j = 0;
    // console.log({ left, right })
    // tip -> there is consideration that left, right will be individually sorted arrays
    // this tip will help you understand contraints of below logic
    while (i < left.length || j < right.length) {
        if (left[i] < right[j]) {
            merged.push(left[i])
            // console.log('left pushed', left[i])
            i++
            // console.log({ merged })
        }
        else if (left[i] > right[j]) {
            merged.push(right[j])
            // console.log('right pushed', right[j])
            j++
            // console.log({ merged })
        } else {
            if (left[i]) {
                merged.push(left[i])
                // console.log('final ran', left[i])
                i++
                // console.log({ merged })
            }
            if (right[j]) {
                merged.push(right[j])
                // console.log('final ran', right[j])
                j++
                // console.log({ merged })
            }
        }
    }
    // console.log({ merged })
    return merged
}

// console.log(mergeSort(nums))

/*
-----------------------------------{{QUICK SORT}}-----------------------------------
In quick sort we pick a pivot point, which can be center/random index/start/end
then we generate left and right arrays by comparing it with pivot 
 -> (left array contains items less than pivot)
 -> (right array contains items greatar than pivot)
 But we havn't sorted items in left/right array, we just pushed them by comaring it with pivot
 So to do that, we use recursion 
        we use same function 'quickSort' again for left and right arrays
    let's take case of left array
        so again our function will try to find pivot from left array
        and it'll further generate left(child) and right(child) arrays
        and this process recursively goes on till we endup with array of single element
        we simply return the array itself
    same thing we'll to right array
then we return the final output as
[ ...sorted(items in left), item at pivot index, ...sorted(items in right)]
*/

/*
{{EXAMPLE}} ->
    Consider array of 3 items, say [3,4,2]
    pivot index = 1, pivot element = 4, left = [3,2] , right = []
    here output will be like
           ->  [...quicksort(left), pivoted elemnt, ...quicksort(right)]
           ->  [...quicksort([3,2], 4, ...quicksort([])]     ---------consider it equation 1
        picking left [3,2] 
                pivot item = 3, left = [2], right = []
        output will be like
            -> [...[2], 3, ..[]]
            -> [2,3]
        picking right []
        output will be like
            -> []                          -------------since length of array is <=1
    now getting back to equation1 -> [2,3,4]
    this is how this array is sorted
*/


const quickSort = (arr) => {
    if (arr.length <= 1) return arr
    const pivot = Math.floor(arr.length / 2)
    const pivotedEl = arr[pivot]
    const left = []
    const right = []
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > pivotedEl) {
            right.push(arr[i])
        } else if (arr[i] < pivotedEl) {
            left.push(arr[i])
        }
    }
    const final = [...quickSort(left), pivotedEl, ...quickSort(right)]
    return final
}

// console.log('quick sorted', quickSort(nums))

// ---------------------{{ INPLACE QUICK SORT}}----------------
/*
In-place Quick Sort means sorting the array without creating new arrays (no .slice() or .push()).
Instead, we use:
    Swapping to reorder elements
    A partitioning function to place the pivot in its correct position
    Recursion on subarrays (via index boundaries)
*/
const nums3 = [7, 2, 1, 8, 3, 6, 5, 9, 4]
const quickSortInnerFunc = (arr, i, j) => {
    console.log({ i, j })
    if (i > j) return
    // here we do pivot, left, right stuff
    const pivotedElement = arr[j]
    let seperator = i
    while (i < j + 1) {
        if (arr[i] <= pivotedElement) {
            const temp = arr[i]
            arr[i] = arr[seperator]
            arr[seperator] = temp
            if (i != j) seperator++
        }
        i++
        // console.log('increment ran', { i, j })
    }
    // for left side
    const sep = seperator
    quickSortInnerFunc(arr, 0, sep - 1)
    // for right side
    quickSortInnerFunc(arr, seperator + 1, j)

    return arr
}


const quickSortInPlace = (arr) => {
    return quickSortInnerFunc(arr, 0, arr.length - 1)
}

// console.log(quickSortInPlace(nums3))





/*
Sorting in place vs out-of-place

Stability of sorting algorithms

When to choose which sorting method

Sorting-based problems on arrays
*/