const express = require('express');
const router = express.Router();
let {isLoggedIn} = require('../../middleware');
const User = require('../../models/User');



router.post('/products/:productId/like', isLoggedIn, async(requestAnimationFrame, res)=>{
    let {productId} = req.params;
    let user = req.user;
    let isLiked = user.wishList.includes(productId);
    const option = isLiked? '$pull' : '$addToSet';
    req.user=await User.findByIdAndUpdate(req.user, {[option]:{wishList : productId}}, {new:true});
    res.send('like is done');


})


module.exports=router;