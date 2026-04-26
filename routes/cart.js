const express = require('express');
const router = express.Router();
const {isLoggedIn} = require('../middleware');
const User = require('../models/User');
const Product = require('../models/Product');

//const Product = require('../models/Product');

// rout to see the cart
router.get('/user/cart', isLoggedIn, async(req, res)=>{
    let user = await User.findById(req.user._id).populate('cart');
    res.render('cart/cart', {user});


})




















// add karna hai 
// acually adding product to the cart 
router.post('/user/:productId/add',isLoggedIn, async(req, res)=>{
    let {productId}= req.params;
    let userId = req.user._id;
    let product = await Product.findById(productId);
    let user = await User.findById(userId);
    user.cart.push(product);
    await user.save();
    //console.log(user.cart);
    res.redirect('/user/cart');

})



module.exports = router;