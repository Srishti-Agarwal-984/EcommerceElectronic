
const mongoose = require('mongoose');
const Review = require('./Review');
const User = require('./User');
let productSchema = new mongoose.Schema({
    name:{
        type:String,
        trim:true,
        required:true
    },
    img:{
        type:String,
        trim:true,
        //default:'https://via.placeholder.com/150'
    },
    price:{
        type:Number,
        min:0,
        //required:true
    },
    desc:{
        type:String,
        trim:true
    },
    avgRating:{
        type:Number,
        default:0
    },
    reviews:[
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Review'
        }
    ],
    author:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }
});


// middleware to delete all reviews associated with a product when the product is deleted

// middleware jo behind the secen monodb operations karwane par use hota hai and iske andar pre and post middleware hote hain which are basically 
// used over the schema and before the model

// is a js class
productSchema.post('findOneAndDelete', async function(product){
    if(product.reviews.length>0){
       await Review.deleteMany({_id:{$in:product.reviews}})
    }
})




let Product = mongoose.model('Product',productSchema);


// dummy data 
// Product.insertMany([
//Product.insertMany([{},{},{},{}]);

module.exports = Product;

