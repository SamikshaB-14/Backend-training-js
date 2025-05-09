/* Middleware is a function that accepts three argument
   when we use express instance then that middleware if for whole app - app.use(middlewareFunction)
syntax - 
app.use((req, res, next) => {
  console.log("This is syntac for generic middleware");
  next(); // Pass control to the next middleware or route
});
*/

const express = require('express');
const app = express();

app.use(express.json()); // Middleware to parse JSON request bodies

app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
    console.log("Request Log");
    console.log("Params:", req.params);
    console.log("Query:", req.query);
    console.log("Body:", req.body);
    next(); // tells to continue to the next middleware or route handler
});

// getting request param id
app.get('/user/:id', (req, res) => {
    res.send(`User ID is ${req.params.id}`);
}); 
/*
GET - http://localhost:3000/user/42?role=admin
output - User ID is 42

here req.params : {id:'42'}
req.query : {role:'admin'}
*/

// route expecting json body
app.post('/search', (req, res) => {
    res.send(`Searching for ${req.body.keyword}`);
});
/*
POST - http://localhost:3000/search
json - {
    "keyword": "nodejs"
}
*/

app.listen(3000, () => {
    console.log("Server is running on http://localhost:3000");
});