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