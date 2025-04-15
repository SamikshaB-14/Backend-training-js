console.log("Start 1");

setTimeout(function() {
  console.log("Timeout 1");
}, 1000);

setTimeout(function() {
  console.log("Timeout 2");
}, 500);

console.log("End 1");

console.log("Start 2");

setTimeout(() => {
  console.log("Timeout");
}, 0);

Promise.resolve().then(() => {
  console.log("Promise");
});

console.log("End 2");

/*
Event loops - enable aysnchronous programming in js. It allows non-blocking execution of 
code, making it possible to handle multiple tasks efficiently without waiting for each 
one to complete before starting the next. This is especially important in environments 
like browsers, where performance and responsiveness are critical.
The event loop is responsible for executing code, collecting and processing events, and 
executing queued sub-tasks (or messages). It allows JavaScript to handle asynchronous 
operations, such as reading from files, making network requests, or responding to user 
interactions, while still being able to process other events (like UI updates) without 
blocking.

Working of js engine 
Call Stack: This is where JavaScript keeps track of the functions that need to be executed. 
When a function is called, it's pushed onto the stack, and when it finishes, it's popped off.

Event Queue (or Task Queue): This is a queue of events (or messages) that are waiting to 
be processed. Each event in the queue corresponds to an asynchronous task (like a callback 
function, user input event, or a timer) that needs to be handled.

Web APIs (Browser APIs): When asynchronous operations are initiated (like setTimeout, 
fetch, or user events), they are offloaded to the browser's Web APIs (or Node.js APIs if 
you're in a Node.js environment). These APIs handle the task outside of the event loop 
and put the result (such as a callback function) into the event queue once the task 
completes.

Event Loop: The event loop constantly checks if the call stack is empty. If it is, the 
event loop will move an event from the event queue to the call stack and execute it. If 
the call stack is not empty, the event loop waits until the stack is clear before pushing 
tasks onto it.

It ensures that JavaScript remains non-blocking, allowing you to handle complex asynchronous 
tasks (like I/O operations or UI events) without freezing the main thread.

It helps achieve concurrency in a single-threaded environment, which is particularly important
for keeping web applications responsive.
*/

Promise.resolve().then(() => console.log("Microtask"));
queueMicrotask(() => console.log("Also microtask"));
