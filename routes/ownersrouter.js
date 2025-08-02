const express = require('express');
const router= express.Router();
const ownermodle =require("../models/owner-model");


if(process.env.NODE_ENV === "development"){
    router.post('/create', async function(req,res){
        let owner=await ownermodle.find();
        if(owner.length>0){
            return res.status(503).send("you can not create owner");
        }
        let { fullname,email,password,gstin} =req.body;
        let createduser=await ownermodle.create({
            fullname,
            email,
            password, 
            gstin
        })
        res.status(201).send(createduser);
    })
    
}

router.get('/admin',function(req,res){
    let success=req.flash("success");
    res.render('createproduct', {success});
})

module.exports= router;