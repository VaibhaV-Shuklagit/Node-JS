import express from 'express';

import path from 'path';

import { connectMongoDb } from './connection.js';

import { router } from './routes/url.js';

import staticRouter from './routes/static_router.js';

const app = express();
const PORT = 8000;

connectMongoDb("mongodb://127.0.0.1:27017/URL_Shortner")
.then(() => {
    console.log("MongoDB Connected !!");
});

app.set("view engine", "ejs");
app.set('views', path.resolve("./views"));

app.use(express.json());
app.use(express.urlencoded({extended: false}));

app.use("/home", staticRouter);
app.use("/", router);

app.listen(PORT, () => {console.log(`Server Started at PORT:${PORT}`);});
