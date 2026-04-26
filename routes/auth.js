const express = require('express');
const User = require('../models/User');
const passport = require('passport');
const router = express.Router();


 // to show the form for signup

router.get('/register', (req,res)=>{
    res.render('auth/signup');
})


// actaully register user in my db 


router.post('/register', async(req, res)=>{
    try{
       let {email, password, username, role} = req.body;
        const user = new User({email, username,role});
        const newUser = await User.register(user,password)
        //res.send(newUser);
        // res.redirect('/login')
        req.login(newUser, function(err){
            if(err){
                return next(err)
            }
            req.flash('success', 'welcome, you are registered successfully')
            return res.redirect('/products');
        }) 
    }
    catch(e){
        req.flash('error', e.message)
        // res.status(500).render('error', {err: e.message});// error.ejs file create karni padegi views folder ke andar   
        res.redirect('/register')
    }   
    


} )


// to get login form
router.get('/login', (req,res)=>{
    res.render('auth/login');
})





// to actually login via that db
// db ki help se login karna hai


router.post('/login',
    passport.authenticate('local', {
        failureRedirect:'/login',
        failureMessage:true
    }) ,
    (req, res)=>{
        console.log(req.user)
        req.flash('success', 'welcome back')
        res.redirect('/products'); 
})

// logout
router.get('/logout', (req,res)=>{
    ()=>{
        req.logout();

    }
    req.flash('success', 'Good buy, see you again')
    res.redirect('/login');

})












module.exports = router;
