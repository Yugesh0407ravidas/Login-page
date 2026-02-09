const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require("bcryptjs");
const PORT = 3000;

const app = express();

const MONGO_URL="mongodb://localhost:27017/LogIn"

app.use(express.json())
app.use(cors());

mongoose.connect(MONGO_URL)
const db = mongoose.connection;
db.on('error',(err)=>{
    console.log("MongoDB connection error", err)
    
})
db.once('open',()=>{
    console.log('MongoDB is connected');
    
})

const userSchema = new mongoose.Schema({
    name: String,
    email:String,
    password: String
})
const User = mongoose.model('User',userSchema)


app.post('/register',async(req,res)=>{
    try {
        const hassPassword = await bcrypt.hashSync(req.body.password,10);
        const newUser = new User({
        name: req.body.name,
        email: req.body.email,
        password: hassPassword
    });
   
    const savedUser = await newUser.save()
    res.status(201).json(savedUser)
    } catch (error) {
        console.log("Error during registering", error)
        res.status(500).json({error: "internal server error"});
    }
})



app.listen(PORT)


