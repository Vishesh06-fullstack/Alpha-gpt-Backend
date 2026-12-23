import express from 'express';
import Thread from  "../models/Thread.js";
import getOpenApiResponse from "../utils/openai.js";
import { isAuthenticated } from '../middleware/authMiddleware.js';
const router = express.Router();

router.use(isAuthenticated);

router.post('/test' , async(req , res) => {
    try{
        const thread = new Thread({
            threadId : "12345",
            title : "Test thread"
        });
        const savedThread = await thread.save();
        res.send(savedThread);
    }
    catch(error){
        res.status(500).json({error : "An error occured while saving the thread"});
    }
})


// get all threads
router.get('/threads' , async(req , res) => {
    try{
        const thread = await Thread.find({user : req.user._id}).sort({updatedAt : -1});
        res.json(thread);
        
        // most recebt data
    }
    catch(error){
        res.status(500).json({error : "Unable to fetch Threads"});
    }
});

router.get("/thread/:threadId" , async(req , res) => {
    const {threadId} = req.params;
    try{
         const thread = await Thread.findOne({threadId , user : req.user._id});
         if(!thread){
            return res.status(404).json({error : "Thread not found"});
         }
         res.status(200).json(thread.message);
    }
    catch(error){
        res.status(500).json({error : "An error occured while fetching the threads"});
    }
})




router.delete("/thread/:threadId" , async(req , res) => {
    const {threadId} = req.params;
    try{
         const Deletedthread = await Thread.findOneAndDelete({threadId , user : req.user._id});
         if(!Deletedthread){
            return res.status(404).json({error : "thread not found"});
         }
         res.status(200).json({message : "Thread deleted successfully"});
    }
    catch(error){
        res.status(500).json({error : "An error occured while deleting  the threads"});
    }
});

// chat 
router.post("/chat" , async(req , res) => {
    const {threadId , message} = req.body;

    if(!threadId || !message){
        return res.status(400).json({error : "threadId and message are required"});
    }

    try{
        let thread = await Thread.findOne({threadId});

        if(thread && !thread.user.equals(req.user._id)){
            return res.status(404).json({
                error : "Thread not found"
            })
        }
        if(!thread ){
            thread = new Thread({
                threadId,
                user : req.user.id,
                title : message,
                message : [{role : "user" , content : message}]
            })
        }
        else{
            thread.message.push({role : "user" , content : message});
        }

        const assistantReply = await getOpenApiResponse(message);
        thread.message.push({role : "assistant" , content : assistantReply});
        thread.updatedAt = new Date();
        await thread.save();

        // res.json({reply : assistantReply});
        res.json({reply : assistantReply});
    }
    catch(error){
        res.status(500).json({error : "An error occured while processing the chat"});

    }
});


export default router;