const { required, ref } = require('joi');
const mongoose = require('mongoose');
const passportLocalMongoose  = require('passport-local-mongoose');
const Product = require('./Product');
















let userSchema = new mongoose.Schema({
    email:{
        type:String,
        trim:true,
        required:true
    },
    role:{
        type:String,
        required:true
    },
    cart:[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:'Product'
        }
    ],
    wishList:[
    ]

    
});// createdAt, updatedAt
// timestamps will create two fields createdAt and updatedAt
// whenever we create a new review it will automatically add createdAt and updatedAt fields
// whenever we update a review it will automatically update the updatedAt field     














userSchema.plugin(passportLocalMongoose);// jis naam se upar define kiya tha




// model se phele and schema ke baad











let User = mongoose.model('User',userSchema );
module.exports = User;