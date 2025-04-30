const { Client } = require('pg');
const express = require('express');

const app = express();
app.use(express.json());



// PostgreSQL connection configuration
const con = new Client({
    host: "localhost",
    user: "postgres",
    port: 5432,
    password: "1234",
    database: "user"
});

con.connect()
    .then(() => console.log("Postgres connected!"))
    .catch((error) => {
        console.log("Postgres connection error!");
        console.log(error);
    });



/*
  POST /postData
  Inserts a new user into the database.

  Sample Request Body:
  {
    "name": "Ram",
    "city": "Delhi",
    "education": "B.Tech"
  }

  Sample Response:
  "The user data has been inserted!"
*/
app.post('/postData', (req, res) => {
    const { name, city, education } = req.body;
    const insert_query = 'INSERT INTO users (name, city, education) VALUES ($1, $2, $3)';

    con.query(insert_query, [name, city, education], (err, result) => {
        if (err) {
            return res.status(500).send(err);
        }
        res.send("The user data has been inserted!");
    });
});



/*
  GET /getData
  Fetches all users from the database.

  Sample Response:
  [
    {
      "name": "Ram",
      "city": "Delhi",
      "education": "B.Tech"
    },
    {
      "name": "Sham",
      "city": "Jaipur",
      "education": "B.Com"
    }
  ]
*/
app.get('/getData', (req, res) => {
    const select_query = 'SELECT * FROM users';

    con.query(select_query, (err, result) => {
        if (err) {
            return res.status(500).send(err);
        }
        res.send(result.rows);
    });
});



/*
  GET /getbyName/:name
  Fetches a user by their name.

  Example: GET /getbyName/Ganga

  Sample Response:
  [
    {
      "name": "Ganga",
      "city": "Kolkata",
      "education": "M.A"
    }
  ]
*/
app.get('/getbyName/:name', (req, res) => {
    const name = req.params.name;
    const get_query = 'SELECT * FROM users WHERE name = $1';

    con.query(get_query, [name], (err, result) => {
        if (err) {
            return res.status(500).send(err);
        }
        res.send(result.rows);
    });
});



/*
  PUT /putData/:name
  Updates city and education of a user by name.

  Example: PUT /putData/Ram

  Sample Request Body:
  {
    "city": "Mumbai",
    "education": "M.Tech"
  }

  Sample Response:
  {
    "message": "User has been updated!",
    "updated": {
      "name": "Ram",
      "city": "Mumbai",
      "education": "M.Tech"
    }
  }
*/
app.put('/putData/:name', (req, res) => {
    const name = req.params.name;
    const { city, education } = req.body;

    const update_query = 'UPDATE users SET city = $2, education = $3 WHERE name = $1 RETURNING *';

    con.query(update_query, [name, city, education], (error, result) => {
        if (error) {
            return res.status(500).send(error);
        }

        if (result.rowCount === 0) {
            return res.status(404).send({ message: "No user found with that name." });
        }

        res.send({
            message: "User has been updated!",
            updated: result.rows[0]
        });
    });
});



/*
  DELETE /deleteData/:name
  Deletes a user by their name.

  Example: DELETE /deleteData/Sham

  Sample Response:
  {
    "message": "User has been deleted.",
    "deleted": {
      "name": "Sham",
      "city": "Jaipur",
      "education": "B.Com"
    }
  }
*/
app.delete('/deleteData/:name', (req, res) => {
    const name = req.params.name;
    const delete_query = 'DELETE FROM users WHERE name = $1 RETURNING *';

    con.query(delete_query, [name], (error, result) => {
        if (error) {
            return res.status(500).send(error);
        }

        if (result.rowCount === 0) {
            return res.status(404).send({ message: "No user found with that name to delete." });
        }

        res.send({
            message: "User has been deleted.",
            deleted: result.rows[0]
        });
    });
});




//  Server listener

app.listen(3000, () => {
    console.log("Server is running at: http://localhost:3000");
});
