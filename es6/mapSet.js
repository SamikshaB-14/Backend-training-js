// Sets - collection that do not store duplicates
// internally uses hash table, which makes search, insert and delete operations faster than arrays.
// it maintains the order of insertion

let set = new Set();
set.add("hello").add("good-morning").add("hello");
console.log(set.size === 2);
console.log(set);

// using an array
let set1 = new Set([10, 30, 30, 40, 40]);
console.log("Set 1 -" ,set1);
let set2 = new Set(["sam", "sam", "samiksha"]);
console.log("Set 2 -" ,set2);

// using string
let set3 = new Set("fooooooood");
console.log("Set 3 -" ,set3);

// an empty set
let set4 = new Set();
console.log(set4);

// Maps - is a data structure that stores key-value pairs, where each key is unique. 
// It is similar to object but has some advantage
// 1. Order of insertion is maintain
// 2. Any type of keys are allowed.
// 3. Provide better performance when dealing with large datasets.

let map = new Map(); // create a new map

// set (key, value)
map.set(0, "hello");
map.set(1, "Good morning");
map.set('name', 'Sam');
map.set('age', 22);
map.set(Symbol('{}'), 'Symbol');

console.log(map);

// accessing value of map - get(key)
console.log("Name in map :",map.get('name'));
console.log("Age in map :",map.get('age'));
console.log("Accessing undefined/invalid key : ", map.get('invalidKey'));

// to check if key is present - has(key)
console.log("If name is in map ", map.has('name'));
console.log("Accessing undefined/invalid if present : ", map.has('invalidKey'));

// to delete key - delete(key)
map.delete('age');
console.log(map);

// to clear the map
map.clear();

console.log(map);

console.log(map.keys() == 1);

/* difference between object and map

map - Any data type, including objects
Map is directly iterable, allowing the use of for...of loops.
Map provides methods like get(), set(), has(), and delete() for managing entries. 

object - Limited to strings and symbols. If we provide other types, for example a number, 
it auto converts to strings.
Object is not directly iterable and requires methods like Object.keys() or Object.entries() for iteration.
Object uses property access (object.key) and the delete operator.
*/