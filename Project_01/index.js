import express from 'express';

import users from './MOCK_DATA.json' with { type: 'json' };

import fs from 'fs';

const app = express();
const PORT = 8000;

// Middleware handles the req and res operations between the client and sever sides

app.use(express.urlencoded({extended: false})); // Inbuilt - Middleware

// app.use((req, res, next) => {
// res.send("Request Rejected !!"); // middlewares can even let or stop req from going to server side or next middleware
                                    // as we here we didn't provide any next(), then the req will never reach to further routes or middlewares
// });
app.use((req, res, next) => {
  fs.appendFile("log.txt", `${Date.now()}: ${req.method}: ${req.path}`, (err, data)=>
    {
      next(); // to call next middleware in the stack or to call route where the req has been sent 
    });
});

// Sending HTML data directly (SSR)
app.get("/users", (req, res) => {
  const HTML = `<ul>${users.map((user) => `<li>${user.first_name}</li>`).join("")}</ul>`;
  res.send(HTML);
});

app.post("/api/users", (req, res) => {
    const body = req.body;
    users.push({...body, id: users.length + 1});
    fs.writeFile("./MOCK_DATA.json", JSON.stringify(users), (err, data) => {
        return res.json({status: "success", id: users.length});
    });
});

// Grouped HTTP methods on /api/users/:id
app
  .route('/api/users/:id') // /:id is a dynamic path parameter
  .get((req, res) => {
    const id = Number(req.params.id);
    const user = users.find((user) => user.id === id);
    
    if (!user) {
      return res.status(404).json({ error: "User not found" }); // sending the status code as well
    }
      res.setHeader("X-MyName", "Vaibhav Shukla"); // Custom Header
      // Always add X to custom headers
    return res.json(user);
  })
  .patch((req, res) => {
    const id = Number(req.params.id);
    const index = users.findIndex((user) => user.id === id);
    
    const body = req.body;
    users[index] = {...users[index], ...body}; // always use this method to modify or add  

    fs.writeFile("./MOCK_DATA.json", JSON.stringify(users, null, 2), (err, data) => { // we have to overwrite even to modify small entry in the JSON file
        return res.json({status: "successfully Patched", data: users[index]});
    });
  })

  .delete((req, res) => {
    const id = Number(req.params.id);
    const index = users.findIndex((user) => user.id === id);

    const body = req.body;
    const deleteddata = users.splice(index, 1); // used to delete the entry from the starting index uptosome counts inplace

    fs.writeFile("./MOCK_DATA.json", JSON.stringify(users, null, 2), (err, data) => {
        return res.json({status: "successfully Deleted", "deleted data": deleteddata});
    });
  });

app.listen(PORT, () => console.log(`Server Started at PORT:${PORT}!!`));
