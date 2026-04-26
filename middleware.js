const {productSchema, reviewSchema} = require('./schema.js');
const Product = require('./models/Product.js')

const validateProduct = (req, res, next)=>{
    let {name, price,  img, desc} = req.body;
    let {error}=productSchema.validate({name, price, img, desc})
    if(error){
        return res.render('error', { err: error.details[0].message });
    }
    next();// go to the next middleware or route handler
}

const validateReview = (req, res, next)=>{
    let {rating, comment} = req.body;
    let {error}=reviewSchema.validate({rating, comment})// returns an object with error property    
    if(error){// if there is an error
        return res.render('error', { err: error.details[0].message });
    }
    next();// go to the next middleware or route handler

}
// peron login hai ki nahi hai
// login=true else false
const isLoggedIn = (req, res, next)=>{
    if(!req.isAuthenticated()){
        req.flash('error', 'please login first')
        return res.redirect('/login')
    }
    next();

}

const isSeller = (req, res, next)=>{
    if(!req.user.role){
        req.flash('error', 'you do not have he permission to do that');
        return res.redirect('/products');
    }
    else if(req.user.role !== 'seller'){
        req.flash('error', 'you do not have he permission to do that');
        return res.redirect('/products');
    }
    next();
}
 
const isProductAuthor = async(req, res, next)=>{
    let {id} = req.params// product id
    // console.log(id);
    // console.log(Product);
    let product = await Product.findById(id);// entire producr
    // if (!product) {
    //     req.flash('error', 'Product not found');
    //     return res.redirect('/products');
    // }
    if(!product.author.equals(req.user._id)){
        req.flash('error', 'you do not have he permission to do that');
        return res.redirect('/products');
    }
    next();



}

module.exports = {isProductAuthor, isSeller, validateProduct, validateReview, isLoggedIn};  