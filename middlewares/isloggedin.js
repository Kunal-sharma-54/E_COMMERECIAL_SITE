const usermodel = require('../models/user-model');

const jwt = require('jsonwebtoken');


module.exports = async function(req,res,next){
    try{
        if(!req.cookies.token){
        req.flash("error","you need to be login");
        return res.redirect('/');
    }
    else{
        let decoded =jwt.verify(req.cookies.token,process.env.JWT_KEY);
        let user=await usermodel.findOne({email:decoded.email}).select("-password");
        req.user =user;
        next();
    }
    }catch(err){
        
        req.flash("error","something went wrong");
        
        res.redirect('/');
    }
}