const { response } = require('express');
const User = require('../Models/user');
//insert a datat in user table (registartion form)

const jwt =require('jsonwebtoken')
//Token generate function
require('dotenv').config();
const generateToken=(response)=>{
    return jwt.sign({id:response.id},
        process.env.jWt_SECRET,{
            expiresIn:process.env.JWT_EXPRIES_IN
        }
    );
};

const create = async(req,res) =>{
try{
   const email = req.body.email
    const check =await User.findOne({where:{email}})
    if(check){
 return res.status(400).json({
message:'email already register pls go to  login page'})
 }
const response =await User.create(req.body);

const token =generateToken(response);
res.status(200).json({success:"Registertion ho gaya",data:response,token})

 }

catch(error){
res.status(500).json("error",error)
}
}
//Login condition check email and password 
const login =async(req,res )=>{
    try{
        const email=req.body.email;
        const check =await User.findOne({where:{email}})
        if(!check)
            return res.status(400).json({
        message:'email not found pls register now'})
        if(check.password !== req.body.password){
            return res.status(400).json({
                message:'invalid password'
            })
        }
            const token = generateToken(check);
        
        res.status(200).json({success:"login kar diya",data:check,token})
    }
    catch(error){
        res.status(500).json("error",error)
    }
}
module.exports ={create,login};