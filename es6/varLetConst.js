//Block-scoped binding constructs. let is the new var. const is single-assignment. Static restrictions prevent use before assignment.

function sayHello() {
    for(var i = 0; i < 5; i++) {
        console.log(i);
    }
    console.log(i+1); // i is accessible -> solution -> let keyword
}
// var => function
// let => block
// const => block
sayHello();

function sayHello() {
    for(let i = 0; i < 5; i++) {
        console.log(i);
    }
    // console.log(i+1); // i will throw error as not defined -> reference error
}

sayHello();

const x = 1;
// x = 3;
// console.log(x); typeerror 

