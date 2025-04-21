const http = require('http'); // Import built-in HTTP module

// Create the server
const server = http.createServer((req, res) => {
  console.log(`${req.method} ${req.url}`); // Log method and route (e.g. GET /)

  let body = ''; // Variable to store request body data (if any)

  // Listen for incoming data chunks (e.g., in POST/PUT)
  req.on('data', chunk => {
    body += chunk.toString(); // Convert Buffer to string and append
  });

  // Once all data is received
  req.on('end', () => {
    // Handle GET request to "/"
    if (req.method === 'GET' && req.url === '/') {
      res.writeHead(200, { 'Content-Type': 'text/plain' }); // Set plain text response
      res.end('Hello from GET!'); // Send response
    }

    // Handle POST request to "/create"
    else if (req.method === 'POST' && req.url === '/create') {
      res.writeHead(201, { 'Content-Type': 'application/json' }); // 201 Created
      res.end(JSON.stringify({
        message: 'Data created',
        data: JSON.parse(body) // Echo back the JSON that was sent
      }));
    }

    // Handle PUT request to "/update"
    else if (req.method === 'PUT' && req.url === '/update') {
      res.writeHead(200, { 'Content-Type': 'application/json' }); // OK
      res.end(JSON.stringify({
        message: 'Data updated',
        newData: JSON.parse(body) // Show updated data
      }));
    }

    // Handle DELETE request to "/delete"
    else if (req.method === 'DELETE' && req.url === '/delete') {
      res.writeHead(204); // 204 No Content = successful delete, no body
      res.end(); // Send empty response
    }

    // Handle unknown route/method
    else {
      res.writeHead(404, { 'Content-Type': 'text/plain' }); // Not Found
      res.end('Route not found');
    }
  });
});

// Start the server on port 3000
server.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
/*
Tells Node to open up a TCP socket on port 3000.
It starts listening for incoming HTTP requests over that socket.
When a request comes in, Node parses it and emits an event that triggers your callback function — 
the one with (req, res).  

if => curl -X POST http://localhost:3000/create -d '{"name":"Alice"}'
This sends a TCP packet to localhost:3000.
Node receives it through the TCP socket, parses the bytes, and converts it into:
req → a readable stream containing:
The method: POST
The URL: /create
Headers
Body as a stream of data chunks
res → a writable stream used to send a response back to the client.

As we  passed a callback in http.createServer((req, res) => { ... }), your code is called with those 
two stream objects.

Node reads incoming packets of data (TCP chunks).
It emits a 'data' event each time a chunk arrives.
You collect all these chunks until the body is complete.

Node emits 'end' to tell you: "No more data is coming".
Now you can parse the complete body, inspect method and URL, and send a response.

res.writeHead(...) sets the status code and headers.
res.end(...) sends the response and closes the connection.
Node writes that response into the underlying TCP socket, which the client receives.

So, 
Browser/curl  ────────> [ TCP socket on :3000 ]
                   ↓
               [ Node parses HTTP ]
                   ↓
         req → your handler → res
                   ↓
         your response sent to client

 */