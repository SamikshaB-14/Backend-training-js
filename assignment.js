// importing express
const express = require('express');
const app = express();
const PORT = 3000;

// Middleware to parse JSON
app.use(express.json());

const users = [
    { name: 'shubham', city: 'indore', education: 'B.E' }
];

// GET - to read all users or filter by name
// GET http://localhost:3000/users
// GET http://localhost:3000/users?name=shubham
app.get('/users', (req, res) => {
    const nameQuery = req.query.name;

    if (nameQuery) {
        const matchedUser = users.find(u => u.name.toLowerCase() === nameQuery.toLowerCase());
        if (!matchedUser) {
            return res.status(404).send('User not found');
        }
        return res.json(matchedUser);
    }
    res.json(users);
});

// POST - to create a new user
// POST http://localhost:3000/users
/* {
  "name": "rahul",
  "city": "delhi",
  "education": "MCA"
}

 */
app.post('/users', (req, res) => {
    const newUser = {
        name: req.body.name,
        city: req.body.city,
        education: req.body.education
    };

    if (!newUser.name) return res.status(400).send('Name is required');
    if (!newUser.city) return res.status(400).send("City is required credential");
    if (!newUser.education) return res.status(400).send("Education is required to save the info.")
    users.push(newUser);
    res.status(201).json(newUser);
});

// PUT - to update a user based on name
// PUT http://localhost:3000/users
/*
{
  "name": "shubham",
  "city": "mumbai",
  "education": "M.Tech"
}

 */
app.put('/users', (req, res) => {
    const { name, city, education } = req.body;

    const user = users.find(u => u.name === name); 

    if (!user) {
        return res.status(404).send("User not found to update");
    }

    // Update fields
    if (name) user.name = name;
    if (city) user.city = city;
    if (education) user.education = education;

    res.json(user);
});

// DELETE - delete a user by name
// DELETE http://localhost:3000/users
// {
//   "name": "rahul"
// }

// DELETE - delete a user by name in the URL
router.delete('/:name', (req, res) => {
    const name = req.params.name;

    const index = users.findIndex(u => u.name === name);
    if (index === -1) {
        return res.status(404).send("User not found");
    }

    users.splice(index, 1);
    res.status(204).send(); // No content
});

// function is what starts your server and tells it to begin listening 
// for HTTP requests on a specific port (like 3000).
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
