import express from 'express';

import { connectMongoDb } from './connection.js';

import { router } from './routes/url.js';

const app = express();
const PORT = 8000;

connectMongoDb("mongodb://127.0.0.1:27017/URL_Shortner")
.then(() => {
    console.log("MongoDB Connected !!");
});

app.use(express.json());

app.use("/", router);

app.listen(PORT, () => {console.log(`Server Started at PORT:${PORT}`);});
