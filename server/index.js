import express from "express";
import { Connection } from "pg";
import {connection} from "./postgres/postgres.js";
import router from './view/routes.js';
// import cors from 'cors';

const app = express();
app.use(express.json());
// app.use(cors())
app.use(router);

const PORT = 8000;

app.listen(PORT, ()=> {
    connection();
    console.log(`Server is running at PORT : ${PORT}`)
})

process.on('uncaughtException', (err) => {
    console.error("Uncaught Exception:", err);
  });
  
  process.on('unhandledRejection', (err) => {
    console.error("Unhandled Rejection:", err);
  });
  