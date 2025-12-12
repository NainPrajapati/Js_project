const express = require("express");
const mongoose = require("mongoose");
const PORT = 1111;

const app = express();
app.use(express.urlencoded({ extended: true }))
const connect = mongoose.connect("mongodb://localhost:27017/Practice")

if(connect)
{
    console.log("MongoDB Database Connected Successfully!..");
}
else{
    console.log("Error Connecting MongoDB Database!..");
}
const useSchema = new mongoose.Schema(
    {
        name:String,
        city:String,
        email:String
    }
);

const user = mongoose.model("user",useSchema);

app.post("/add",async(req,res)=>
{
    const { name, city, email } = req.body;
    const newUser = new user({name,city,email});
    await newUser.save();

    res.send(`<h2>User Added Successfully!..</h2>
            <p>Name:${name}</p>
            <p>City:${city}</p>
            <p>Email:${email}</p>
            <a href ="/form"> Go Back</a>`);
});

app.get("/",(req,res)=>
{
    res.sendFile(__dirname+"/add.html");
});

app.get("/users",async(req,res)=>
{
    const allUser = await user.find();
    let html=
    `<h1>All Users : </h1>
    <table border="1" cellpadding="10">
        <tr>
            <th>Name</th>
            <th>City</th>
            <th>Email</th>
            <th>Edit</th>
            <th>Delete</th>
        </tr>`;
    allUser.forEach(u=>
    {
        html+=
        `<tr>
            <td>${u.name}</td>
            <td>${u.city}</td>
            <td>${u.email}</td>
            <td><a href="/edit/${u._id}">Edit</a></td>
            <td><a href="/delete/${u._id}">Delete</a></td>
        </tr>`;
    }
    );
    html+=
    `</table>
    <br>
    <a href = "/form"> Add New User</a>`;
    res.send(html);
});

app.get("/delete/:id",async(req,res)=>
{
    const id = req.params.id;
    await user.findByIdAndDelete(id);
    res.send(`<h2> User Deleted Successfully!..</h2>
        <a href ="/users"> Back To Users</a>`);
});

app.get("/edit/:id",async(req,res)=>
{
    const id = req.params.id;
    const u = await user.findById(id);

    const html=`<h2> Edit User</h2>
                <form action="/update/${id}" method="POST">
                <label>Name:</label>
                <input type="text" name="name" value="${u.name}" required><br><br>
                <label>City:</label>
                <input type="text" name="city" value="${u.city}" required><br><br>
                <label>Email:</label>
                <input type="text" name="email" value="${u.email}" required><br><br>
                <button type="submit">Update</button>
                </form>
                <br>
                <a href="/users"> 
                <button>Back to Users</button></a>`;
    res.send(html);
});

app.post("/update/:id",async(req,res)=>
{
    const id=req.params.id;
    await user.findByIdAndUpdate(id,req.body);

    res.send(`<h2> User Updated Successfully!..</h2>
        <a href="/users"> Back To Users</a>`);
});



app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});