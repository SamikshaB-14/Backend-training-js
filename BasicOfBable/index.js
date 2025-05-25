// Setting bable with express

// const express = require('express');
import express from 'express'; //-> not support
const app = express();
const port = 3000;

app.get('/', (req, res) => {
    res.send('Hello sam!'); //<- here we will change
})

app.listen(port, ()=> {
    console.log("Example app listening at http://localhost:3000");
})