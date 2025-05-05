// if we call the function as a method in an object this will always return a reference to that object
// if we call the function as a standalone object or outside of an object this will return the global object 
// which is the window object in browsers

// es6 object with a method 
const person = {
    name: 'Sam',
    // Method: called with object, "this" refers to the object
    walk() {
        console.log("this inside walk(): " , this); // here "this" will refer to entire object 
        console.log(this.name); // name variable inside object
    }
};

person.walk(); 

const walk = person.walk; // function reference: no longer called as method
// console.log(walk);

walk(); // standalone function call, this is undefined in strict mode
// will throw error if this.name is accessed, this is undefined

const walking = person.walk.bind(person); // creates a bound function

console.log(walking());

// Arrow function, `this` is lexically bound, can't be used in arrow function

const arrowFunction = {
    name : 'Samiksha',
    talk : () => {
        console.log("'this' is arrow walk():", this);
    }
};

arrowFunction.talk(); // here this will refer to global object