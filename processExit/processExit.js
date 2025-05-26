/*
The process.exit() method is used to end the process which is running at the same time with an exit code in 
NodeJS. Syntax:

process.exit( code )

It can be either 0 or 1. 0 means end the process without any kind of failure and 1 means end the process with
some failure

process is predefined module, so we don't have to install it in our directory.

*/

let process = require('process');
let a = 0;

// creating infinite loop to check the working of process.exit(0)
while(a == 0) {
    // printing statement
    console.log("Greeting from Gammstack!");
    
    // to terminate the entire process we can use process.exit(0)
    process.exit(0);
}

/* 
process.exit(0) means that the program successfully exit
We can use it when we our program gets complete everything as expected, without errors. Here 0 means "No error"

process.exit(1) means that the program was unsuccessfull, had unsuccessfully exited or error has been occurred.
We can use it when out program encountered an error and needs to signal failure. 1 is general-purpose error code.
*/