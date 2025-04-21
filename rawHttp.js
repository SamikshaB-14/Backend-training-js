/*
What “raw HTTP” really means
It means you're doing things like:
Using http module (not Express or fetch)
Manually managing:
headers
body parsing
response formatting
status codes
routes
*/

const http = require('http');

const data = JSON.stringify({
  title: 'foo',
  body: 'bar',
  userId: 1
});

const options = {
  hostname: 'localhost', // The server we're calling
  port: 3000, // HTTP default port
  path: '/posts', // API endpoint
  method: 'POST', // HTTP method
  headers: { // Custom headers
    'Content-Type': 'application/json',
    'Content-Length': data.length
  }
};

//creating the request
const req = http.request(options, (res) => {
  let responseBody = '';

  res.on('data', (chunk) => {
    responseBody += chunk; // Collects data from response
  });

  res.on('end', () => {
    console.log('Status:', res.statusCode);
    console.log('Response:', responseBody);
  });
});

req.on('error', (error) => {
  console.error('Request error:', error); // Error handling
});

req.write(data); // write the json body
req.end(); // send the request

/*
gammastack@gammastack-MS-7B33:~$ curl http://localhost:3000/
Hello from GET!
gammastack@gammastack-MS-7B33:~$ 
gammastack@gammastack-MS-7B33:~$ curl -X POST http://localhost:3000/create -H "Content-Type: application/json" -d '{"name": "Alice"}'
{"message":"Data created","data":{"name":"Alice"}}
gammastagammastack@gammastack-MS-7B33:~$ curl -X POST http://localhost:3000/update -H "Content-Type: application/json" -d '{"name": "Bob"}'
Route not foundg
*/