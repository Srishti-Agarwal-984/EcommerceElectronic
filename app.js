const express = require('express');
const app  = express();
const path = require('path');
const mongoose = require('mongoose');
const seedDB = require('./seed');

// const Product  = require('./models/Product');   
// const Review  = require('./models/Review');
const methodOverride = require('method-override');

const ejsMate = require('ejs-mate');
const session = require('express-session');
const flash  = require('connect-flash');

const passport= require('passport')
const LocalStrategy = require('passport-local')

const User = require('./models/User');





const productRoutes = require('./routes/product');
const reviewRoutes = require('./routes/review');
const authRoutes = require('./routes/auth');
const cartRoutes = require('./routes/cart');
const paymentRoutes = require('./routes/payment');
const productapiRoutes = require('./routes/api/poductapi')

//middleware



// const dbU

// mongoose connection
mongoose.connect('mongodb://127.0.0.1:27017/shopping-sam-app')
.then(()=>{
    console.log('db connectd mongoose connected');

})
.catch((err)=>{
    console.log(err);
})


let configSession = {
    secret:'keybord cat',// kuch bhi hosakta hai secret
    resave:false,
    saveUninitialized: true,// false means if there is no session then do not create a session
    //cookie:{secure: true}//https only (https://localhost:8080    
    cookie:{
        httpOnly:true,
        expires: Date.now()+7*24*60*60*1000,
        maxAge:7*24*60*60*1000
    }
};
// ye method override hum isliye use karte hain kyuki html me sirf get and post method hi hote hain lekin hum put, patch, delete bhi use karna chahte hain toh uske liye hum method override use karte hain

app.use(methodOverride('_method'));

// ejs setup
app.engine('ejs', ejsMate);// ye tab chalta hai jab hum ejs ko as a template engine use karte hain
app.set('view engine', 'ejs');
app.set('views',path.join(__dirname,'views'));


// public setup
app.use(express.static(path.join(__dirname,'public')));
// to access form data
app.use(express.urlencoded({extended:true}));
// to access json data
app.use(express.json());
app.use(session(configSession));
app.use(flash());






app.use(passport.initialize());
app.use(passport.session());

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());











// middleware for locals
app.use((req,res, next)=>{
    res.locals.currentUser = req.user;
    res.locals.success = req.flash('success');
    res.locals.error = req.flash('error');
    next();
})

// Root route - redirect to products or login
app.get('/', (req, res) => {
    if(req.isAuthenticated()){
        return res.redirect('/products');
    }
    res.redirect('/login');
})


// PASSPORT
passport.use(new LocalStrategy(User.authenticate()));















app.use(productRoutes);// so that we can use all the routes defined in productRoutes
// seeding the database
//seedDB();// ek baar aun karke comment kardo nahi toh baar baar copy pastehoga
// jab bhi server start hoga tabhi ye function call hoga
app.use(reviewRoutes);// so that we can use all the routes defined in reviewRoutes



app.use(authRoutes);// so har incoming ke liya path change kiya jaye

app.use(productapiRoutes);

app.use(cartRoutes);
app.use(paymentRoutes);

















app.listen(8080,()=>{
    console.log('server connected');
})
