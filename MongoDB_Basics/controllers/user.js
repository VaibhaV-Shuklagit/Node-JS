import {User} from '../models/user.js';

export async function handleGetAllusers(req, res)
{
  const allDbUsers = await User.find({});
  const HTML = `<ul>${allDbUsers.map((user) => `<li>${user.firstname} - ${user.email}</li>`).join("")}</ul>`;
  res.send(HTML);
}

export async function handleGetUserById(req, res)
{
    const user = await User.findById(req.params.id);
    
    if (!user) {
      return res.status(404).json({ error: "User not found" }); 
    }
    
    res.setHeader("X-MyName", "Vaibhav Shukla"); 
    
    return res.json(user);
}

export async function handleUpdateUserbyId(req, res)
{
    const body = req.body;

    const user = await User.findByIdAndUpdate(req.params.id, { lastname: body.last_name });
    
    return res.json({status : "Success", user });
}

export async function handleDeleteUserbyId(req, res)
{
    await User.findByIdAndDelete(req.params.id);
    
    return res.send({msg : "deleted"});
}

export async function handleCreateNewUser(req, res)
{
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

    const result = await User.create({
        firstname: body.first_name,
        lastname: body.last_name,
        email: body.email,
        gender: body.gender,
        jobTitle: body.job_title
    });

    return res.status(201).json({msg: "success", id: result._id});
}