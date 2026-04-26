const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const Review = require('../models/Review');
const {validateProduct, validateReview} = require('../middleware');
// const flash  = require('connect-flash');
// //const Review = require('../models/Review');
// app.use(flash());
router.post('/products/:id/review', validateReview, async(req,res)=>{
    try{
        let {comment,rating} = req.body;
        let {id}=req.params;
        const product = await Product.findById(id);
        const review = new Review({rating,comment})
        //console.log(review);
        product.reviews.push(review);// reviews is in product schema
        await review.save();
        await product.save();
        req.flash('success', 'Review added succesfully')
        res.redirect(`/products/${id}`)
        //res.send('Creating a new review for product with id '+req.params.id);   
    }
    catch(e){
        console.log(e.message);
        res.status(500).render('error', {err: e.message});// error.ejs file create karni padegi views folder ke andar   
    }
});


router.delete('/products/:id/review/:id1',async(req,res)=>{

    try{
        let {id,id1}=req.params;
        const product = await Product.findById(id);
        //console.log(product);
        //console.log(product.reviews);
        product.reviews.pull(id1);// reviews is in product schema
        await Review.findByIdAndDelete(id1);// delete review from reviews collection
        await product.save();
        res.redirect(`/products/${id}`)
        //res.send('Creating a new review for product with id '+req.params.id);  
    } 
    catch(e){
        console.log(e.message);
        res.status(500).render('error', {err: e.message});// error.ejs file create karni padegi views folder ke andar   
    }
});

module.exports = router;
