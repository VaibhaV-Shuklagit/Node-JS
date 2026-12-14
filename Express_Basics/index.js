import express from 'express';

const app = express();

app.get("/", (req, res) => 
{
    return res.send("Hello From Home Page");
}); // This is called Routing

// Routing's Structure:
// app.METHOD(PATH, HANDLER)

app.get("/about", (req, res) => 
{
    return res.send(`Hello ${req.query.name}`); 
}); // This will handle the get request on /about path

app.listen(8000, () => console.log("Server Started !!")); // Starting the Server on Port 8000

