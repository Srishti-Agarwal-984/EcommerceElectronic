const express = require('express');

const Product  = require('../models/Product');// ye ../ isliye kyuki yeh routes folder ke andar hai aur models folder ek level upar hai 
const router = express.Router()// mini instance 
const Review = require('../models/Review');
const {isProductAuthor ,validateProduct, validateReview, isLoggedIn, isSeller} = require('../middleware');


// to show all products
router.get('/products', isLoggedIn, async(req,res)=>{
    try{
        let products = await Product.find({})// ye promise return karta hai isliye async await lagaya hai
        res.render('products/index', {products});
    }
    catch(e){
        console.log(e.message);
        res.status(500).render("error", {err: e.message});// error.ejs file create karni padegi views folder ke andar   
    }
})

// to show form to create new product
router.get('/products/new',isLoggedIn, (req, res)=>{
    try{
        res.render('products/new');
    }
    catch(e){
        console.log(e.message);
        res.status(500).render('error', {err: e.message});// error.ejs file create karni padegi views folder ke andar   
    }
})




// to actually create a new product
router.post('/products', validateProduct, isLoggedIn, isSeller, async(req, res)=>{
    //console.log(req.body);
    try{
        let {name, img, price, desc} = req.body;// destructuring
        await Product.create({name, img, price, desc, author:req.user._id});
        // await Product.insertOne({name, img, price, desc});// ye ek mongoose ka model hai jisme humne schema define kiya hai
        // product.save();// ye bhi promise return karta hai
        req.flash('success','product added successfully')
        res.redirect('/products');// redirect to the products page
    }
    catch(e){
        console.log(e.message);
        res.status(500).render('error', {err: e.message});// error.ejs file create karni padegi views folder ke andar   
    }   
})

// to show a particular product
router.get('/products/:id',isLoggedIn, async(req,res)=>{
    try{
        let {id} = req.params;
        let foundproduct = await Product.findById(id).populate('reviews');// populate isliye kyuki hume reviews bhi chahiye product ke sath
        res.render('products/show',{foundproduct, success : req.flash('success')});
    }
    catch(e){
        console.log(e.message);
        res.status(500).render('error', {err: e.message});// error.ejs file create karni padegi views folder ke andar   
    }


})

// to show edit form

router.get('/products/:id/edit', isLoggedIn, async(req,res)=>{
    try{
        let {id}=req.params;
        let foundproduct= await Product.findById(id);
        res.render('products/edit',{foundproduct});
    }
    catch(e){
        console.log(e.message);
        res.status(500).render('error', {err: e.message});// error.ejs file create karni padegi views folder ke andar       

    }

})



// to update a particular product
router.patch('/products/:id', validateProduct, isLoggedIn,async(req,res)=>{
    try{
        let {id} = req.params;
        let {name, img, price, desc} = req.body;
        await Product.findByIdAndUpdate(id, {name, img, price, desc});// runValidators:true isliye kyuki agar humne schema me koi validation lagaya hai toh wo bhi chalega
        req.flash('success','product edited successfully')
        res.redirect(`/products/${id}`);// redirect to the show page of the updated product 
    }
    catch(e){
        console.log(e.message);
        res.status(500).render('error', {err: e.message});// error.ejs file create karni padegi views folder ke andar       
    }

 });

// delete a particular product

router.delete('/products/:id',isLoggedIn, isProductAuthor, async(req,res)=>{
    try{
        let {id}= req.params;
        const product = await Product.findById(id);
        //console.log(products.reviews)
        for(let id of product.reviews){
            await Review.findByIdAndDelete(id);
        }// delete all reviews associated with the product
        await Product.findByIdAndDelete(id);
        req.flash('success','product deleted successfully')
        res.redirect('/products');
    }
    catch(e){
        console.log(e.message);
        res.status(500).render('error', {err: e.message});// error.ejs file create karni padegi views folder ke andar       
    }
})














module.exports = router;