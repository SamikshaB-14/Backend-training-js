// Objects 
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