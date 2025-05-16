// importing v4 function from the uuid package
const { v4: uuidv4 } = require('uuid');
const user = require('../../DAY_15/Cascade/models/user');

// simulating a simple in memory database as a js object
const usersDB = {};

function createUser(name, email) {
    const id = uuidv4();

    usersDB[id] = {
        id, // this will keep uuid inside the object
        name,
        email,
        createAt: new Date()
    };

    console.log(`User created : ${id}`);
    return id;
}

function getUser(id) {
    const user = usersDB[id];

    if(!user) {
        console.log(`User with id ${id} not found !`);
        return null;
    }

    console.log(`User found: `, user);
    return user;
}

function listUsers() {
    console.log("All the users");
    for(const id in usersDB) {
        console.log(`${id}: ${usersDB[id].name} (${usersDB[id].email})`);
    }
}

const user1ID = createUser("Ashok", "ashok@email.com");
const user2ID = createUser("Bipasa", "bipasa@basu.com");

getUser(user1ID);

listUsers();