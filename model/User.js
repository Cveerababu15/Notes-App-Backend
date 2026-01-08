const mongoose = require('mongoose');
const User=new mongoose.Schema({
    name:{type:String,required:true,message:'name is required'},
    email:{type:String,required:true,message:'email is required'},
    password:{type:String,required:true,message:'password is required'},
    date:{
        type:Date,
        default:Date.now()
    }
});
module.exports=mongoose.model("User",User);