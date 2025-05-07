import express from "express";
import { Connection } from "pg";
import postgres from "./postgres/postgres.js";
import router from './view/routes.js'

const app = express();

app.use(router);

const PORT = 8000;

app.listen(PORT, ()=> {
    console.log(`Server is running at PORT : ${PORT}`)
})

postgres.connection();