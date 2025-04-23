// importing server
const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json()); // middleware to parse json

// creating database to store object data
let users = ["Alice", "Bob"];

// GET - reading all users or by name (query)
// http://localhost:3000/users OR GET http://localhost:3000/users?name=Alice
app.get('/users', (req, res) => {
    const name = req.query.name;

    if (name) {
        const matchedUser = users.find(u => u.toLowerCase() === name.toLowerCase());
        if (!matchedUser) {
            return res.status(404).send('User not found');
        }
        return res.json(matchedUser);
    }

    res.json(users);
});

// POST - create a new user
// http://localhost:3000/users
//{
//    "name": "Charlie"
// }

app.post('/users', (req, res) => {
    const newUser = req.body.name;
    if (!newUser) return res.status(400).send('Name is required');

    users.push(newUser);
    res.status(201).json(newUser);
});

// PUT - update a user by index (id)
// http://localhost:3000/users/1
/*
{
  "name": "Updated Bob"
}*/
app.put('/users/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const newName = req.body.name;

    if (isNaN(id) || id < 0 || id >= users.length) {
        return res.status(404).send('User not found');
    }

    if (!newName) return res.status(400).send('Name is required');

    users[id] = newName;
    res.json({ id, name: newName });
});

// DELETE - delete a user by index (id)
// DELETE http://localhost:3000/users/index
app.delete('/users/:id', (req, res) => {
    const id = parseInt(req.params.id);

    if (isNaN(id) || id < 0 || id >= users.length) {
        return res.status(404).send('User not found');
    }

    users.splice(id, 1);
    res.status(204).send(); // No content
});

// to start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
