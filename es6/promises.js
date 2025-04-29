/*
The Promise object represents the eventual completion (or failure) of an asynchronous operation and its resulting value.
let promise = new Promise(function(resolve, reject) {
  // executor 
});

the executor runs automatically and attempts to perform a job. When it is finished with the attempt, it calls resolve if it was successful or reject if there was an error.

The promise object returned by the new Promise constructor has these internal properties:

state — initially "pending", then changes to either "fulfilled" when resolve is called or "rejected" when reject is called.
result — initially undefined, then changes to value when resolve(value) is called or error when reject(error) is called.


*/

const { resolve } = require("path");

const promise1 = Promise.resolve(3);
const promise2 = 1337;
const promise3 = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve("foo");
    }, 100);
});

Promise.all([promise1, promise2, promise3]).then((value) => { // Stops at first rejection
    console.log("Resolved in promise.all():",value); 
}).catch((value) => {
    console.log(value);
}); 

Promise.allSettled([ // Waits for all, never throws
    Promise.resolve("All-settled"), 
    new Promise((resolve) => 
        setTimeout(() => {
        resolve("Resolved after 1sec");
    }, 1000)), 
    Promise.resolve(99),
    Promise.resolve("Resolved"),
]).then((value) => { console.log("All settled :" ,value)})
.catch((error) => {
    console.log("The error is:", error);
})

Promise.any([promise1, promise2, promise3]).then((result => {
    console.log("Resolved in Promise.any():", result);
})).catch((error) => {
    console.log("Some promise has been rejected!")
});

Promise.race([promise1, promise2, promise3])
.then((result) => {
    console.log("Resolved in promise.race():", result);
}).catch((error) => {
    console.log("Caught error in promise.race():", error);
})

/*
Resolved in Promise.any(): 3
Resolved in promise.race(): 3
Resolved in promise.all(): [ 3, 1337, 'foo' ]
All settled : [
  { status: 'fulfilled', value: 'All-settled' },
  { status: 'fulfilled', value: 'Resolved after 1sec' },
  { status: 'fulfilled', value: 99 },
  { status: 'fulfilled', value: 'Resolved' }
]
 */