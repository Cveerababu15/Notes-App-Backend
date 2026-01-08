const express=require('express');
const Note=require('../model/Note.js');
const authMiddleware = require('../middleware/authMiddleware.js');
const router=express.Router();

// Create Note API
router.post('/create', authMiddleware, async(req,res)=>{
    try {
        const note=await Note.create(req.body);
        res.send(note);
    } catch (error) {
        res.status(500).send(error);
        
    }
})
// Get All Notes API
router.get('/AllNotes', authMiddleware, async(req,res)=>{
    try {
        const notes= await Note.find();
        res.send(notes);
    } catch (error) {
        res.status(500).send(error);
    }
})

// Updating the Notes
router.put('/notes/:id', authMiddleware, async(req,res)=>{
    try {
        const updatenote=await Note.findByIdAndUpdate({_id:req.params.id},req.body,{new:true});
        res.send(updatenote);
    } catch (error) {
        res.status(400).send(error);
    }
})

// Delete the note
router.delete("/delete/:id", authMiddleware, async(req,res)=>{
    try {
        await Note.findByIdAndDelete({_id:req.params.id});
        res.status(200).send("Deleted Successfully");
    } catch (error) {
        res.status(400).send(error);
        
    }
})

module.exports=router;