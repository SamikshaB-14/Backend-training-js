// const math = require("./math"); // require() is available for node js not for js, used to import modules.
// const {add, sub} = require("./math"); 
const func = require("./math");
// to import inbuilt modules "./" is not needed, you can simply import it as 
const methods = require("http");
 
// console.log("Math value is " + math.add(2,4));
// console.log("Math value is ", math.sub(4,2));

// console.log("Destructuring and calling add function : ", func.add(4,4));
// console.log("Destructuring and calling sub function : ", func.sub(4,2));

console.log("Methods in http are : " , methods);

console.log("Division operation performed :", func.div(10, 2));


// Create server
const server = methods.createServer((req, res) => {
    // Set the response header
    res.writeHead(200, { "Content-Type": "text/plain" });
    
    // Send a response to the browser
    res.end("Hello from Node.js server!");
});
  
  // Listen on port 3000
server.listen(3000, () => {
    console.log("Server is running at http://localhost:3000");

    // Stop the server after 50 seconds
    setTimeout(() => {
        server.close(() => {
        console.log("Server stopped");
    });
  }, 50000);
});