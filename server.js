require('dotenv').config();
const express=require('express');
const mongoose=require('mongoose');
const noteRoutes=require('./routes/noteRoute.js')
const User=require('./routes/authRoutes.js')
const app=express();
app.use(express.json());
app.use("/notes",noteRoutes)
app.use('/Users',User)
mongoose.connect("mongodb://localhost:27017/DATA")
.then(()=>console.log("Connected to MongoDB"))
.catch(err=>console.log("Could not connect to MongoDB",err));



app.listen(3000,()=>{
    console.log("Server is running on port 3000");
})
