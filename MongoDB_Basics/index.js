import express from 'express';

import mongoose from 'mongoose';

const app = express();
const PORT = 8000;

// Connection
mongoose.connect("mongodb://127.0.0.1:27017/MongoDB_Tutorial")
.then(() => {
    console.log("MongoDB Connected");
})
.catch((err) => {
    console.log("Mongo Error", err);
})

// Schema
const userSchema = new mongoose.Schema(
{
        firstname:{
            type: String,
            required: true,
        },
        lastname:{
            type: String,
        },
        email: {
            type: String,
            unique: true,
            required: true,
        },
        jobTitle :{
            type: String,
        },
        gender:{
            type: String,
        }
}, { timestamps: true });

const User = mongoose.model("user", userSchema);

app.use(express.urlencoded({extended: false}));

app.get("/users", async (req, res) => {
  const allDbUsers = await User.find({});
  const HTML = `<ul>${allDbUsers.map((user) => `<li>${user.firstname} - ${user.email}</li>`).join("")}</ul>`;
  res.send(HTML);
});

app.post("/api/users", async (req, res) => {
    const body = req.body;
    if(
        !body ||
        !body.first_name ||
        !body.last_name ||
        !body.email ||
        !body.gender ||
        !body.job_title
    ){
        return res.status(400).json({msg: "All fields are req..."});
    }

    await User.create({
        firstname: body.first_name,
        lastname: body.last_name,
        email: body.email,
        gender: body.gender,
        jobTitle: body.job_title
    });

    return res.status(201).json({msg: "success"})
});

app.get("/api/users", async (req, res) => 
{
    const allDbUsers = await User.find({});
    
    return res.json(allDbUsers);   
});

app
  .route('/api/users/:id') 
  .get(async (req, res) => {
    const user = await User.findById(req.params.id);
    
    if (!user) {
      return res.status(404).json({ error: "User not found" }); 
    }
    
    res.setHeader("X-MyName", "Vaibhav Shukla"); 
    
    return res.json(user);
  })
  .patch(async (req, res) => {
    const body = req.body;

    const user = await User.findByIdAndUpdate(req.params.id, { lastname: body.last_name });
    
    return res.json({status : "Success", user });
  })

  .delete(async (req, res) => {
    await User.findByIdAndDelete(req.params.id);
    
    return res.send({msg : "deleted"});
  });

app.listen(PORT, () => console.log(`Server Started at PORT:${PORT}!!`));
