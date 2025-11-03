const express = require('express');
const app = express();
const path = require('path');
const userModel = require('./Models/user');


app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({extended: true}));

app.use(express.static(path.join(__dirname, 'public')));

// show foam 
app.get("/", function(req, res){
    res.render("index");
})

// create
app.post("/create", async(req, res) => {
    let {name, email, image} = req.body;
    let createUser = await userModel.create({
        name: name,
        email: email,
        image: image
    })

    res.redirect("/read");
})

// show all users 
app.get("/read", async (req, res) => {
    let alluser = await userModel.find();
    res.render("read", {users: alluser});

})

// delete users 
app.get("/delete/:id", async (req, res) => {
    let deleteuser = await userModel.findOneAndDelete({_id: req.params.id});
    res.redirect("/read");

})


// show Edit foam 
app.get("/edit/:id", async(req, res)=> {
    let user = await userModel.findOne({_id: req.params.id});
    res.render("edit", {user});
})

// edit
app.post("/edit/:id", async(req, res) => {
    let {name, email, image} = req.body;
    let editUser = await userModel.findByIdAndUpdate({_id: req.params.id}, {
        name: name,
        email: email,
        image: image
    }, {new: true})

    res.redirect("/read");
})

app.listen(3000)