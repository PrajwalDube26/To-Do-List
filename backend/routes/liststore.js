const express=require('express');
const router=express.Router();
const List=require('../model/list');
const { body, validationResult } = require('express-validator');
var jwt = require('jsonwebtoken');

const jwt_secret='prajwalisgood$boy';

//Endpoint::1

router.post('/addlist',[

    body('title','enter name more than 2 character').isLength({ min: 3 })

],async(req,res)=>{
    

    const errors=validationResult(req);
    if(!errors.isEmpty())
    {
        return res.status(400).json({errors:errors.array()});
    }

    try 
    {
        const tokan=await req.header("auth-tokan");
        const user2=await jwt.verify(tokan,jwt_secret);

        const list_to_save=await new List({
            "userId":user2.user.id,
            "description":req.body.description,
            "priority":req.body.priority,
            "dueDate":req.body.dueDate,
            "title":req.body.title

        })

        const saved=await list_to_save.save();
        res.json(saved);
    } 
    catch (error) 
    {
        console.error(error.message);
        res.status(500).send({error:"internal server error occure"});
    }

})



//Endpoint::2 -- featchlists

router.post('/featchlists',async(req,res)=>{

    try 
    {
        const tokan=await req.header("auth-tokan");
        const user2=await jwt.verify(tokan,jwt_secret);
        const lists=await List.find({userId:user2.user.id});
        res.json(lists);
    } 
    catch (error) 
    {
        console.error(error.message);
        res.status(500).send("internal server error occure");
    }

})



//Endpoint::3 -- featchlistsbypriority

router.post('/featchlistsbypriority',async(req,res)=>{

    try 
    {
        const tokan=await req.header("auth-tokan");
        const user2=await jwt.verify(tokan,jwt_secret);
        const lists=await List.find({userId:user2.user.id,priority:"high"});
        res.json(lists);
    } 
    catch (error) 
    {
        console.error(error.message);
        res.status(500).send("internal server error occure");
    }

})



//Endpoint::4 -- delete

router.delete('/delete/:id',async(req,res)=>{


    try 
    {
        // const tokan=await req.header("auth-tokan");
        // const user2=await jwt.verify(tokan,jwt_secret);
        const lists=await List.findByIdAndDelete(req.params.id);
        res.json("deleted successfully");
    } 
    catch (error) 
    {
        console.error(error.message);
        res.status(500).send("internal server error occure");
    }

})



//Endpoint::5 -- edit

router.put('/edit/:id',[

    body('title','enter name more than 2 character').isLength({ min: 3 })

],async(req,res)=>{

    const errors=validationResult(req);
    if(!errors.isEmpty())
    {
        return res.status(400).json({errors:errors.array()});
    }

    try 
    {
        const lists=await List.findByIdAndUpdate(req.params.id, {
            $set: {
                title: req.body.title,
                description: req.body.description,
                status: req.body.status,
                priority: req.body.priority,
                dueDate: req.body.dueDate,
                updatedAt: Date.now()
            }
            },
            { new: true }
        );
        res.json(lists);
    } 
    catch (error) 
    {
        console.error(error.message);
        res.status(500).send("internal server error occure");
    }

})


module.exports=router;
