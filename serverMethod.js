const http = require("http");

let users = [
    {id : 1, name : "Sam"},
    {id : 2, name : "Alex"}
];

const server = http.createServer((req, res) => {
    const url = req.url;
    const method = req.method;

    // Get api method /users - curl http://localhost:3000/users
    if(url === "/users" && method === "GET") {
        res.writeHead(200, {"Content-Type": "application/json"});
        res.end(JSON.stringify(users));
    }

    // post api method /users
    // curl -X POST http://localhost:3000/users \
    //   -H "Content-Type: application/json" \
    //   -d '{"id": 3, "name": "John"}'

    else if (url === "/users" && method === "POST") {
        let body = "";
        req.on("data", chunk => {
            body += chunk;
        });
        req.on("end", () => {
            const newUser = JSON.parse(body);
            users.push(newUser);
            res.writeHead(201, {"Content-Type" : "application/json"});
            res.end(JSON.stringify(newUser));
        });
    }

    // put /users/:id
    // curl -X PUT http://localhost:3000/users/2 \
    //   -H "Content-Type: application/json" \
    //   -d '{"id": 2, "name": "Alex Updated"}'

    else if (url.startsWith("/users/") && method === "PUT") {
        const id = parseInt(url.split("/")[2]);
        let body = "";
        req.on("data", chunk => {
            body += chunk;
        });
        req.on("end", () => {
            const updatedUser = JSON.parse(body);
            users = users.map(u => u.id === id ? updatedUser : u);
            res.writeHead(200, { "Content-Type": "application/json" });
            res.end(JSON.stringify(updatedUser));
        });
    }

    // DELETE /users/:id
    // curl -X DELETE http://localhost:3000/users/1

    else if (url.startsWith("/users/") && method === "DELETE") {
        const id = parseInt(url.split("/")[2]);
        users = users.filter(u => u.id !== id);
        res.writeHead(204);
        res.end();
    }

    // 404 for anything else
    else {
        res.writeHead(404, { "Content-Type": "text/plain" });
        res.end("Not Found");
    }
});

server.listen(3000, () => { // it's the method which will start the server on port 3000
    console.log("Server running at http://localhost:3000");
});