// Block-scoped binding constructs. let is the new var. const is single-assignment. Static restrictions 
// prevent use before assignment.

function sayHello() {

    console.log(a); //var are hoisted to the top of their scope, meaning the declaration part is moved to the 
    // top, but not the initialization.

    for(var i = 0; i < 5; i++) {
        console.log(i);
    }
    console.log(i+1); // i is accessible -> solution -> let keyword

    var a = 5;
    var a = 10; // var allows you to redeclare the variable in the same scope, without throwing error

    console.log('var a =' ,a);
}

// variables declared with var inside a block (like an if or for loop) are accessible outside that block.
if (true) {
    var blockVar = "I am not block scoped";
}
console.log(blockVar); // Output: I am not block scoped


// var => function
// let => block
// const => block
sayHello();

function greet() {
    // console.log("let a =", a);  ReferenceError: Cannot access 'y' before initialization
    // When using let, accessing a variable before its declaration results in a Temporal Dead Zone (TDZ), 
    // which prevents accidental access to uninitialized variables.
    
    for(let i = 0; i < 5; i++) {
        console.log(i);
    }
    // console.log(i+1); // i will throw error as not defined -> reference error, the variable are block-scoped 
    // (only accessible within the block, statement or expression)
    
     let a = 100;
    // let a = 24;  redeclaration of variable is not allowed.
}

greet();

const x = 1;
// x = 3;
// console.log(x); typeerror, reassignment is not allowed to keep value fixed/constant

// const z; // SyntaxError: Missing initializer in const declaration

if (true) {
    const p = 10;
    console.log("const p =",p); // Output: 10
}
// console.log(p); // ReferenceError: x is not defined