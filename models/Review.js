const mongoose = require('mongoose');
let reviewSchema = new mongoose.Schema({
    rating:{
        type:Number,
        min:0,
        max:5,
        //required:true
    },
    comment:{
        type:String,
        trim:true,
        //required:true
    }
}, {timestamps:true});// createdAt, updatedAt
// timestamps will create two fields createdAt and updatedAt
// whenever we create a new review it will automatically add createdAt and updatedAt fields
// whenever we update a review it will automatically update the updatedAt field     

let Review = mongoose.model('Review',reviewSchema);


// dummy data 
// Product.insertMany([
//Product.insertMany([{},{},{},{}]);

module.exports = Review;

