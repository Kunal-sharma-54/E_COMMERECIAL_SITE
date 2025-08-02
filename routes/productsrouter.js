const express = require('express');
const router= express.Router();
const upload =require('../config/multer-config');
const isloggedin=require('../middlewares/isloggedin');
const productmodel=require('../models/product-model');


router.post('/create',upload.single("image"), async function(req,res){
   try{
     let {name , price,discount,bgcolor,pannelcolor,textcolor}=req.body;

    let product=await productmodel.create({
        image: req.file.buffer,
        name,
        price,
        discount,
        bgcolor,
        pannelcolor,
        textcolor,
    });
    req.flash("success","succesfully created product");
    res.redirect("/owners/admin");
   }catch(err){
     res.send(err.message);
   }
});

module.exports=router;

