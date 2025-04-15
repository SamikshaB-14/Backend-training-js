/*
1. Synchronous Code - These run immediately on the call stack, blocking everything else 
until done.

console.log()
Variable declarations
Function calls
Loops (for, while)
DOM manipulation (document.querySelector, element.classList.add)

Runs top to bottom. Nothing else executes until the current one finishes.

2. Asynchronous Code
Asynchronous code is handled outside the call stack (via Web APIs), and added to a queue 
for later execution.

Microtasks (a.k.a. Job Queue / Microtask Queue) - Microtasks are given higher priority 
they execute right after the current synchronous code, before any macrotasks.
Promise.then()
Promise.catch()
Promise.finally()
async/await (resolved as microtasks)
queueMicrotask()
MutationObserver (used for DOM changes)

Macrotasks (a.k.a. Task Queue / Callback Queue) - Macrotasks are executed after 
microtasks, in the next cycle of the event loop.
setTimeout()
setInterval()
setImmediate() (Node.js only)
requestAnimationFrame() (browser only)
I/O operations (like fetch, readFile in Node.js)
UI events (clicks, keypresses, etc.)

*/

console.log("1");

setTimeout(() => console.log("2"), 0); // Macrotask

Promise.resolve().then(() => console.log("3")); // Microtask

console.log("4");
