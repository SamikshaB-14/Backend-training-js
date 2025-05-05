// Objects - is a data structure used to store related data collection.
// It stores data as key-value pairs, where each key is unique identifier for the associated value.
// Object are dynamic, in which we can add, modify or delete at runtime.

const person = {
    name : 'Sam',
    walk: function() {}, // walk is the method in function object
    talk() {} 
} 

person.talk();
person.name = '';

const targetMember = 'name';
person[targetMember] = 'Samiksha';
console.log(person);

// more examples
let obj = {name : "Samiksha", age: 23};

// using dot notation - to access the property 
console.log(obj.name);

// using bracket notation
console.log(obj["age"]);

// modifying object
obj.age = 22;
console.log(obj);

// adding properties to object
obj.role = "Intern";

console.log(obj);

// to check if the property exists
console.log("age" in obj); // true

// removing property from object
delete obj.role;

console.log(obj);

// to iterate over object property
for(let key in obj) {
    console.log(key + " : " + obj[key]);
}

// to merge object
let obj2 = {location : "Bengaluru"};

let obj3 = {...obj, ...obj2};
console.log(obj3);

// to know object length
console.log("Length of object :",Object.keys(obj).length);