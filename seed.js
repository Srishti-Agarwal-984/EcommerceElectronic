const mongoose = require('mongoose');

const Product  = require('./models/Product');




const products = [
    {
        name:"Iphone 14pro",
        img:"https://images.unsplash.com/photo-1694570149728-b1011c2a772b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGlwaG9uZSUyMDE0cHJvfGVufDB8fDB8fHww",
        price:130000,
        desc:"This is the latest phone from apple"
    },
    {
        name:"Macbook pro",
        img:"https://images.unsplash.com/photo-1569770218135-bea267ed7e84?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8TWFjYm9vayUyMHByb3xlbnwwfHwwfHx8MA%3D%3D",
        price:150000,
        desc:"This is the latest laptop from apple"
    },
    {
        name:"Airpods",
        img:"https://images.unsplash.com/photo-1614651462377-4f3fe3e2c262?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGFwcGxlJTIwZWFycG9kc3xlbnwwfHwwfHx8MA%3D%3D",
        price:20000,
        desc:"This is the latest wireless earbuds from apple"   
    },
    {
        name:"Apple watch",
        img:"https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGFwcGxlJTIwd2F0Y2h8ZW58MHx8MHx8fDA%3D",
        price:40000,
        desc:"This is the latest smartwatch from apple"
    },
    {
        name:"Samsung S23 ultra",
        img:"https://images.unsplash.com/photo-1706372124814-417e2f0c3fe0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fHNhbXN1bmclMjBwaG9uZSd8ZW58MHx8MHx8fDA%3D",
        price:120000,
        desc:"This is the latest phone from samsung"
    }
]
// mongoose connection
async function seedDB(){
    await Product.insertMany(products);
    console.log('db seeded successfully');
}

module.exports = seedDB;
