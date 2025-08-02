const express = require('express');
const app=express();
const path = require('path');
const cookieparser= require('cookie-parser');
const db = require('./config/mongoose-connection');
const flash = require('connect-flash');
const expresssession = require('express-session');
const indexrouter =require('./routes/index');

const ownersrouter = require('./routes/ownersrouter');
const usersrouter = require('./routes/usersrouter');
const productsrouter = require('./routes/productsrouter');
require('dotenv').config();

app.set("view engine","ejs");
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,'public')));
app.use(cookieparser());
app.use(
    expresssession({
        resave:false,
        saveUninitialized: false,
        secret: process.env.EXPRESSION_SESSION_SECRET,
    })
);
app.use(flash());
app.use('/',indexrouter);

app.use('/owners', ownersrouter);
app.use('/users', usersrouter);
app.use('/products', productsrouter);



app.listen(3000);