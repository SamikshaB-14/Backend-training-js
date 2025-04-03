// Prototype 
const p1 = {
    xp1 : "I am inside P1",
};

const p2 = {
    xp2 : "I am inside P2",
    __proto__: p1,
};

const p3 = {
    xp3 : "I am inside p3",
    __proto__: p2
};

console.log(p2);
console.log(p2.xp1);
console.log(p3.xp1)
console.log(p1.__proto__); // null

// forEach() - The forEach() method of Array instances executes a provided function once for each array element.

const array1 = [1,2,3,4,5];
const array2 = [];

// array1.forEach((element) => console.log(element));
array1.forEach(function (e, i) {
  console.log(e);
  let ele = e*i;
  array2[i] = ele;
});

console.log(array2);

// map() - creates a new array from calling a function for every array element.
// It does not execute the function for empty elements. It does not change the original array

const numbers = [65, 44, 12, 4];
const newArr = numbers.map(myFunction)

function myFunction(num) {
  return num * 10;
}

console.log(newArr)

//filter() - method creates a new array filled with elements that pass a test provided by a function.
// It does not execute the function for empty elements. It does not change the original array.

const ages = [32, 33, 16, 40];
const result = ages.filter(checkAdult);

function checkAdult(age) {
  return age >= 18;
}
console.log(result)

// Object.assign() - you can use one object's method in another object.
// It creates an object from an existing object. It also creates an object from list of keys/values.
// Create Target Object
const person1 = {
    firstName: "John",
    lastName: "Doe",
    age: 50,
    eyeColor: "blue",
    speak() {
      return `${this.firstName} is speaking`
    }
  };
  
  // Create Source Object
  const person2 = {firstName: "Anne",lastName: "Smith"};
  
  // Assign Source to Target
  console.log(Object.assign(person1, person2));
  console.dir(person2);

// Object.keys() method returns an array with the keys of an object.
// It does not change the original object


// Create an Object
const person = {
    firstName: "John",
    lastName: "Doe",
    age: 50,
    eyeColor: "blue"
  };
  
  // Get the Keys
  const keys = Object.keys(person);

  // console.log(keys)
function attachEventListener() {
let count = 0;
document.getElementById("clickMe").addEventListener("click", function() {
  alert("This is event listener.");
  console.log("Clicked times: ", ++count);
});
}

attachEventListener();

// Promise in js
let a = 15
let b = 20

let sum = a+b;

async function getData() {
  let result = await function print() {
    console.log("Promised !");
  }
}

getData();
console.log(sum);