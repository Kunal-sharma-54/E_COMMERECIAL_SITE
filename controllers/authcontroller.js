const usermodel=require('../models/user-model');
const bcrypt = require('bcrypt');
const jwt= require('jsonwebtoken');
const cookieParser = require('cookie-parser');
const { generatetoken } = require('../utils/generatetoken');
const express = require('express');
const indexrouter=require('../routes/index');



module.exports.registeruser = async function(req,res){
    try{
        let{fullname ,email,password}=req.body;

        let isvalid= await usermodel.findOne({email});
        if(isvalid){ req.flash("error","you already have an account");
        return res.redirect('/');}

        bcrypt.genSalt(10, function(err,salt){
            bcrypt.hash(password , salt, async function(err,hash){
                if(err){
                    req.flash("error", "Email or password is incorrect");
                    return res.redirect('/');
                } 
       
                else{
                    let user= await usermodel.create({
                        fullname,
                        password: hash,
                        email,
                    });
                    let token=generatetoken(user);
                    res.cookie("token",token);
                    res.redirect('/');
                }
              
            })
        })

    }catch(err){
        console.log(err.message);
    }
    
}

module.exports.loginuser = async function(req,res){
    let{email ,password} =req.body;

    let user= await usermodel.findOne({email});
    if(!user){ req.flash("error","email or password are incorrect"); return res.redirect('/');}

    bcrypt.compare(password,user.password,function(err,result){
        if(!result){
            req.flash("error","email or password are incorrect");
            res.redirect('/');
        }
        else{
            let token=generatetoken(user);
            res.cookie("token",token);
            return res.redirect('/shop');
        }
    })

}
module.exports.logout = function (req, res) {
    res.clearCookie("token"); 
    res.redirect("/"); 
};
