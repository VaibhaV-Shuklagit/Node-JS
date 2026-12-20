import express from 'express';

import userRouter from './routes/user.js';

import { connectMongoDb } from './connection.js';

import {logReqRes} from './middlewares/index.js';

const app = express();
const PORT = 8000;

// Connection
connectMongoDb("mongodb://127.0.0.1:27017/MongoDB_Tutorial")
.then(() => {
    console.log("MongoDB Connected !!");
});

app.use(express.urlencoded({extended: false}));

app.use(logReqRes("log.txt"));
// Routes
app.use("/api/user", userRouter);

app.listen(PORT, () => console.log(`Server Started at PORT:${PORT}!!`));
