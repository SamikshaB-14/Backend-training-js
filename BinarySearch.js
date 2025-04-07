// Write a JavaScript program for binary search. 

function binarySearch(arr, target) { // Function to perform binary search on a sorted array
    let left = 0; // Initializing left pointer to the beginning of the array
    let right = arr.length - 1; // Initializing right pointer to the end of the array
     
    while(left <= right) { // Loop while left pointer is less than or equal to right pointer
        let mid = Math.floor((left + right) / 2); // Calculate the middle index

        if (arr[mid] == target){ // Check if the middle element is the target
            return mid; // if yes, return that index
        }
        if (arr[mid] < target){ // If the middle element is less than the target, search the right half
            left = mid + 1; // Move the left pointer to mid + 1
        }
        else {
            right = mid - 1; // Move the right pointer to mid - 1
        }
    }
    return -1; // if target not found return -1.
}

let myArray = [1, 3, 5, 7, 9, 11, 13, 15, 17, 19] // sorted array
let target = 7; // target to search for in given array
let result = binarySearch(myArray, target); // calling of binary search function 
if(result >= 0){
    console.log(`${target} found at index : ${result}`); // if index is greater than pr equal to 0, target found
} else {
    console.log(`${target} element is not present.`) // else not found.
}