const express = require("express");
const dotenv = require("dotenv");


dotenv.config();

const app= express();
const PORT = process.env.PORT||3000;

app.use(express.json());

app.get("/", (req, res) => {
    res.send("My Week 2 API");
});

app.post("/user", (req,res) => {
const {name,email} = req.body;

if(!name || !email){
    return res.status(400).json({
        error:'name and email are required'
    });
}

res.send(`Hello, ${name}!`);
});

app.get("/user/:id", (req,res) =>{
    const id = req.params.id;

    res.send(`User ID: ${id} profile`);
});


//static html
const path= require('path');
app.use(express.static(path.join(__dirname,'public')));


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

console.log("Reached end of file");
