const express=require('express');
const router=express.Router();
const User=require('../model/user');
const { body, validationResult } = require('express-validator');
const bcrypt= require('bcryptjs');
var jwt = require('jsonwebtoken');

const jwt_secret='prajwalisgood$boy';


//Endpoint::1 SignUp (create new account).

router.post('/SignUp',[

    body('name','enter name more than 2 character').isLength({ min: 3 }),
    body('email','enter a valid email').isEmail(),
    body('password','enter password greater than 5 character').isLength({ min: 6 })
    
],async(req,res)=>{
    
    const errors=validationResult(req);
    if(!errors.isEmpty())
    { 
        return res.status(400).json({errors:errors.array()});
    }

    try 
    {
        let user=await User.findOne({email : req.body.email});
        console.log(user);
        if(user)
        {
            return res.status(400).json({error : "sorry user with this email already exits"});
        }

        const salt =await bcrypt.genSaltSync(10);
        const secpass=await bcrypt.hash(req.body.password,salt)

        user =await User.create({
            name:req.body.name,
            password:secpass,
            email:req.body.email 
        })

        const data={user:{id:user.id}};

        const authtokan=await jwt.sign(data,jwt_secret);
        console.log({authtokan});
        res.json({authtokan});
        
    } 
    catch (error) 
    {
        console.error(error.message);
        res.status(500).send({error:"internal server error occure"});
    }

})



//Endpoint::2 Login (create new account).

router.post('/Login',[

    body('email','enter a valid email').isEmail(),
    body('password','enter password greater than 5 character').isLength({ min: 6 })
    
],async(req,res)=>{
    
    const errors=validationResult(req);
    if(!errors.isEmpty())
    { 
        return res.status(400).json({errors:errors.array()});
    }

    try 
    {
        let user=await User.findOne({email:req.body.email})
        console.log(user);
        if(!user)
        {
            return res.status(401).send({error:"User with this email not exits"});
        }

        const passcompare = await bcrypt.compare(req.body.password,user.password);
        
        if(!passcompare)
        {
            return res.status(401).send({error:"try correct password"});
        }

        const data=({user:{id:user.id}});

        const authtokan=await jwt.sign(data,jwt_secret);
        console.log({authtokan});
        res.json({authtokan});
    } 
    catch (error) 
    {
        console.error(error.message);
        res.status(500).send({error:"internal server error occure"});
    }

})



//Endpoint::3 featchuser 

router.post('/featchuser',async(req,res)=>{
    
    try 
    {
        const tokan=req.header("auth-tokan");
        const user=await jwt.verify(tokan,jwt_secret);
        
        const user_to_featch=await User.findById(user.user.id);
        res.json(user_to_featch);
    } 
    catch (error) 
    {
        console.error(error.message);
        res.status(500).send("internal server error occure");
    }

})

module.exports=router;
