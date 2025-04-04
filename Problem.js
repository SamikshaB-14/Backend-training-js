// Create a prototype method customForEach and it should work the same as forEach method. 

// Define the customForEach method on Array prototype
Array.prototype.customForEach = function(callback) {
  // Loop through each element of the array
  for (let i = 0; i < this.length; i++) {
    // Execute the callback function with the current element, index, and array
    callback(this[i], i, this);
  }
};

// Example 
const numbers = [1, 2, 3, 4];

numbers.customForEach(function(item, index, array) {
  console.log(`Element at index ${index}: ${item}`);
});


// Create a program to access elements in an array
// For example : const myArray = ['h', 'e', 'l', 'l', 'o'];
// Now if I need 0 index so output will be 'h', If I need to access 2 index then output will be l.
// The index will be dynamic

const myArray = ['h', 'e', 'l', 'l', 'o']; // Taking array

function indexify(arr, input) { // function to get index of the element if present inside our array
    let result; // taking result varible to return as output
    for(let i = 0; i < arr.length; i++) { // looping over array
      if(i == input) { // checking if the array is present or not
        result = arr[i]; // is yes, store it in result varible
      }
    }
    return result; // is not, result will return null.
}

let result = indexify(myArray, 1); // calling function 
console.log(result); // displaying result.