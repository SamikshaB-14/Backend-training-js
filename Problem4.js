// Write a merge sort program in JavaScript. 

function merge(left, right) { // this function will take 2 sorted array and return a single array
    let resultArray = [],  // array to store resultant array
    leftIndex = 0, rightIndex = 0; // pointer to keep track of the index of array

    while (leftIndex < left.length && rightIndex < right.length) { // merge untill elements are present
        // comparing the element of both the array
        if (left[leftIndex] < right[rightIndex]) { // if left array element is lesser than that of right
            resultArray.push(left[leftIndex]); // add that element to the resultant array
            leftIndex++; // increment the index of the array by 1
        } else { // else add the right array element
            resultArray.push(right[rightIndex]);
            rightIndex++; // and increment the index by 1
        }
    }

    return resultArray.concat(left.slice(leftIndex)).concat(right.slice(rightIndex)); // 
}

function mergeSort(array) { // Merge Sort function that recursively divides the array and sorts it
    if (array.length <= 1) { // if array has one or no element, it is already sorted
        return array;
    }

    const middle = Math.floor(array.length / 2); // finding middle index
    const left = array.slice(0, middle); // divide the array into two halves - left half
    const right = array.slice(middle); // right half

    return merge(mergeSort(left), mergeSort(right)); // recursively sort both halves and then merge them
}

console.log(mergeSort([38, 27, 43, 3, 9, 82, 10])); // testing it on array