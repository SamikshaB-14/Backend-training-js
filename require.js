// require method is used to import modules.

const http = require("http");
const fs = require("fs");

const server = http.createServer((req, res) => {
    // to read the file
    fs.readFile("modules.txt", "utf8", (error, data) => {
        if(error) {
            // if code throws error, display error on browser
            res.writeHead(500, {"content-type" : "text/plain"});
            res.end("Error reading file!");
        } else {
            // if code doesn't throw the error, then send file data to browser
            res.writeHead(200, {"Content-Type" : "text/plain"});
            res.end(data);
        }
    });
});

server.listen(3000, () => {
    console.log("Server running at http://localhost:3000");

    // server will stop after 50 sec.
    setTimeout(() => {
        server.close(() => {
        console.log("Server stopped");
    });
  }, 50000);
});