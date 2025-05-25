// Render is a cloud hosting platform primarily used for deploying web applications, including static sites and dynamic web apps, 
// allowing developers to easily host their projects with features like automatic deployments, native language runtimes, and 
// load-based auto scaling. Essentially, it's a service that helps developers quickly build and deploy their applications on the
// cloud.

const express = require("express");
const app = express();
const port = process.env.port || 8080;

app.get("/", (req, res) => {
    res.send("This file is using render and express for the purpose of deployment.");
});

app.listen(port, () => {
    console.log("Server started on port 8080");
}); 