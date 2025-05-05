//Sets - collection that do not store duplicates
let set = new Set();
set.add("hello").add("good-morning").add("hello");
console.log(set.size === 2);
console.log(set);

// Maps - It holds key-value pairs where the keys can be any datatype.
let map = new Map();
map.set(0, "hello");
map.set(1, "Good morning");
console.log(map);

console.log(map.keys() == 1);