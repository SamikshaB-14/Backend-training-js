// Create a prototype method customForEach and it should work the same as forEach method. 

Array.prototype.customForEach = function(callfun) {
    // checking if the callfun is a function or not
    if (typeof callfun !== 'function') {
      throw new TypeError(callback + ' is not a function');
    }
  
    // Iterate over the array using a for loop
    for (let i = 0; i < this.length; i++) {
      // Call the callfun with (current item, index, array)
      callfun(this[i], i, this);
    }
  };

const arr = [1, 2, 3, 4, 5];
arr.customForEach(function(element, index, array) {
  console.log(`Element at index ${index}: ${element}`);
}); 

// Create a program to access elements in an array
// For example : const myArray = ['h', 'e', 'l', 'l', 'o'];
// Now if I need 0 index so output will be 'h', If I need to access 2 index then output will be l.
// The index will be dynamic

const myArray = ['h', 'e', 'l', 'l', 'o'];

function indexify(arr, input) {
    let result;
    for(let i = 0; i < arr.length; i++) {
      if(i == input) {
        result = arr[i];
      }
    }
    return result;
}

let result = indexify(myArray, 1);
console.log(result);