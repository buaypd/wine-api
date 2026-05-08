import express from 'express';
import app from './app.js';
import dotenv from 'dotenv';
import  router from './routers/wine.routes.js';

//read environment variables
dotenv.config();
app.use(express.json());
app.use("/", router);

const port = process.env.PORT;
app.listen(port, () => {
    console.log(`Server started on http://localhost:${port}`);
})