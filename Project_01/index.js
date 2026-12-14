import express from 'express';

import users from './MOCK_DATA.json' with { type: 'json' };

import fs from 'fs';

const app = express();
const PORT = 8000;

app.use(express.urlencoded({extended: false}));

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
      return res.status(404).json({ error: "User not found" });
    }
    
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
