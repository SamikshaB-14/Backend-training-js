const express = require('express');
const app = express();
const jwt = require("jsonwebtoken");
const fs = require("fs").promises; //  Promise-based fs
const local = require("./local.json");

// Home route
app.get("/getAll", (req, res) => {
  res.send("Nothing to see here, visit /createToken to create your token.");
});

// Route to create a token and save it to a file
app.get("/createToken", async (req, res) => {
  const user = { name: "Ram", favColor: "blue", id: "123" };

  const token = jwt.sign({ user }, "TOP_SECRET_KEY");

  console.log("Token:", token);

  try {
    await fs.writeFile(
      "local.json",
      JSON.stringify({ Authorization: `Bearer ${token}` })
    );
    console.log("Token written to local.json");
    res.send("Token created and saved! Now visit /profile or /wrongsecret.");
  } catch (error) {
    console.error("Error writing token:", error);
    res.status(500).send("Failed to save token.");
  }
});

app.get("/profile", async(req, res) => {
    
    console.log("Authorization token: ", local.Authorization);

    const result = await jwt.verify(
        local.Authorization.substring(7), // to take actual token, passing to jwt to verify
        "TOP_SECRET_KEY"
    );
    result.message = "we were able to decrypt the token because we have a valid secret in the app, and the token, the user is inside the token."
    
    console.log("result: ", result);
    
    res.json(result);
});

// when something is wrong in token 
app.get("/wrongsecret", async(req, res, next) => {
    
    try {
        await jwt.verify (local.Authorization.substring(7),"INCORRECT_SECRET"); // comes out bad and causes an error

        res.send("/profile");
    } catch (error) {
        console.log("Error:", error);
        return res.status(400).send("You failed to hack or you have invalid token!");
    }
  
    res.send("Wrong secret route");
});

// Start the server
app.listen(3000, () => {
  console.log("Listening on port 3000");
});
