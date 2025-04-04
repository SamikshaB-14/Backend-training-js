// Prototype - Prototypes are the mechanism by which JavaScript objects inherit features from one another.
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
  console.log(person2.speak);

// object.keys() - returns an array with the keys of an object.
// It doesn't change the original value.

let person = {
	fname: "Samiksha",
	lname: "Bhade",
	age: 22,
	role: "Graduate Engineer Traninee"
};

const values = Object.keys(person); // [ 'fname', 'lname', 'age', 'role' ]

console.log(values);

// difference between normal for loop and map, forEach, filter method
const arr = [5, 1, 3, 2, 4];

function binary(x) {
	return x.toString(2);
}
const mapping = arr.map(binary); //we use map for transform and returns new array.

console.log(mapping);
function isOdd(x) {
	return x % 2;
}
function isEven(x) {
	return x % 2 === 0;
}
function isGreater(x) {
	return x > 4;
}

const odd = arr.filter(isOdd);// filter method filter out
console.log(odd);
console.log(arr.filter(isEven));

// Reduce - when we are given n number of elements and we have to generate a single value answer

function sum(arr) {
	let sum = 0;
	for(let i = 0; i < arr.length; i++) {
    	sum = sum + arr[i];
	}
	return sum;
}

console.log(sum(arr));

const reducing = arr.reduce(function(accumalator, current){
	accumalator = accumalator + current;
	return accumalator;
}, 0);

console.log(reducing);

// Hoisting - JavaScript Hoisting refers to the process whereby the interpreter appears to move the declaration of functions, variables, classes, or imports to the top of their scope, prior to execution of the code.

console.log(variable);
getID();

var variable = 45; // let and const doesn't work, throws error if you try to access before assigning value.
function getID (){
	console.log("My Employee Id is ***");
}

//  Closure - it is a function's ability to access variables from its outer (or parent) scope, even after the outer function has finished executing, due to the inner function retaining a reference to that outer scope.

function grepRuby() {
	var company = "Grep Ruby Pvt Ltd"; // local variable in outer function
	function displayName() {
    	console.log(company); // inner function, accessing local variable of outer function, forming a closure.
	}
	displayName();
}
grepRuby();


//Callback function - the function which is called by another function.
// we could perform asynchronous operation in js

setTimeout(() => {
  console.log("Set time out");
}, 5000);

// Callback Function - A callback is a function that is passed as an argument to another function and is executed after the first function completes its operation.
// function attachEventListener() {
//   let count = 0;
//   document.getElementById("clickMe").addEventListener("click", function() {
//     alert("This is event listener.");
//     console.log("Clicked times: ", ++count);
//   });
//   }
  
// attachEventListener();

// Promise in js - Promises provide a simpler way to handle asynchronous operations compared to callbacks by allowing you to chain multiple operations together and handle errors in a more elegant way.
// Avoid callback hel, Built-in error handling with .catch method.
let a = 15
let b = 20

let add = a+b;

async function getData() {
  let result = await function print() {
    console.log("Promised !");
  }
}

getData();
console.log(add);

// First class function 

// function statement/function declaration
function alpha() { // a has created 
	console.log("a called");
}
alpha();

// function expression
let arg;
var b1 = function(param) { // initially b will be undefined
	console.log("b been called");
}
b1(arg);

// Anonymous function - function with no name/will throw an syntax error
// function () {
// }

// Named function expression - 
var c = function namedFunction() { 
	console.log("c been called");
}
c();
// namedFunction(); // throw a reference error

// First class function - the ability to use function as values.
// a function can be passed as an argument to other functions, can be returned by another function and can be assigned as a value to a variable.
// functions are first class citizens.

function sayHi() {
  return "Hii !!";
}
function greet(hiMsg, name) {
  console.log(hiMsg() + name);
}
greet(sayHi, "Gammastack team");

// This keyword - refers to current context
const user1 = {
  username: "Sam",
  EmpId: 10000,
  welcomeMessage: function() {
    console.log(`Hello ${this.username} from normal function`); 
  }
}

user1.welcomeMessage(); // Hello Sam from normal function
user1.username = "Sir";
user1.welcomeMessage(); // Hello Sir from normal function

const user2 = {
  username: "Sam",
  EmpId: 10000,
  welcomeMessage: () => {
    console.log(`Hello ${this.username} from normal function`); 
  }
}

user2.welcomeMessage(); //Hello undefined from normal function
user2.username = "Sir";
user2.welcomeMessage(); //Hello undefined from normal function

// Difference between normal function and arrow function is that it works differently with this keyword.
// which means Arrow function cannot be used as constructor, with that we also have syntax between them.