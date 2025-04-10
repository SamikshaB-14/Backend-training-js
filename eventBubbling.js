// Event Bubbling - Event bubbling in JavaScript is a DOM event propagation mechanism where an event, 
// triggered on a child element, propagates up to its parent elements and so on until it reaches the root
// element (document). 

document.querySelector("#grandparent")
    .addEventListener('click', () => {
        console.log("Grandparent clicked!");
    }, false); // if you won't pass third argument to event listener,
               // by default it would be considered as false resulting event bubbling.

document.querySelector("#parent")
    .addEventListener('click', () => {
        console.log("Parent clicked!");
    }, false);

document.querySelector("#child")
    .addEventListener('click', () => {
        console.log("Child clicked!");
    }, false);

// To stop propogation, we have stopPropogation()

// if we assign third argument(use capture flag) as true, this situation would result in event capturing.
// Event capturing is also known as event trickling.
// Event bubbling works from child most to parent most, 
// where as event capturing works from parent most to child most, in case if child element is clicked.  

document.querySelector("#outerMost")
    .addEventListener('click', () => {
        console.log("Outer-most div was clicked!");
    }, false);

document.querySelector("#middleOuter")
    .addEventListener('click', () => {
        console.log("Mid outer div was clicked!");
    }, true); // Event capturing

document.querySelector("#middleInner")
    .addEventListener('click', (e) => {
        console.log("Mid inner div was clicked!");
        e.stopPropagation(); // to stop propogating.
    }, false);

document.querySelector("#innerMost")
    .addEventListener('click', () => {
        console.log("Inner most div was clicked!");
    }, false);