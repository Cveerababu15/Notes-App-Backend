const mongoose = require('mongoose');
const noteSchema=new mongoose.Schema({
    title:{type:String,required:true,message:"Title is required"},
    content:{type:String,required:true,message:"Content is required"}
})
module.exports=mongoose.model("note",noteSchema);