const express=require('express');
const User=require('../model/User.js');
const jwt=require('jsonwebtoken');
const router=express.Router();

// Sign-up API
router.post('/signup', async(req,res)=>{
    try {
        const signup=await User.create(req.body);
        res.json(signup);
    } catch (error) {
        console.error("Signup error:", error);
        res.status(422).json({message:"Error in signup", error: error.message});
    }

})

router.post('/login',async(req,res)=>{
    try {
        const {email,password}=req.body;
        const login=await User.findOne({email});
        if(!login || login.password!==password){
            return res.status(422).json({message:"Invalid Credentials"});
        }
        // Create Token
        const token=jwt.sign({_id:login._id},process.env.JWT_SECRET, {expiresIn:"1d"});
        res.status(200).json({message:"Logged In Successfully",token});
    } catch (error) {
        console.error("Login error:", error);
        res.status(500).json({message:"Error in login"});
    }
})

// Get All Users
router.get("/AllUsers", async(req,res)=>{
    try {
        const allusers= await User.find();
        res.status(200).json({messgae:"Success", data:allusers});
        
    } catch (error) {
        res.status(500).json({message:error.message});
    }
})

// Update user by id
router.put("/updateUser/:id", async(req,res)=>{
    try {
        const updateuser = await User.findByIdAndUpdate({_id:req.params.id}, req.body,{new:true});
        res.status(200).json({message:"User updated successfully",updateuser});
    } catch (error) {
        res.status(500).json(error.message);
    }
})

// Delete user by id
router.delete("/DeleteUser/:id", async(req,res)=>{
    try {
        const deleteuser = await User.findByIdAndDelete({_id:req.params.id});
        res.status(200).json({message:"User deleted successfully",deleteuser});
    } catch (error) {
        res.status(500).json(error.message);
    }
})


module.exports=router;