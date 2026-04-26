const express = require('express');
const router = express.Router();

// GET - Payment page
router.get('/payment', (req, res) => {
    const { productId, amount, productinfo } = req.query;
    res.render('payment/payment', { amount, productinfo });
});

// POST - PayU Money gateway integration
router.post('/payment_gateway/payumoney', (req, res) => {
    // NOTE: Configure YOUR_MERCHANT_KEY and YOUR_MERCHANT_SALT in .env
    // This is a template - replace with your actual PayU credentials
    const txnid = 'TXN' + Date.now();
    req.body.txnid = txnid;
    
    if (req.user) {
        req.body.email = req.body.email || req.user.email || '';
        req.body.firstname = req.body.firstname || req.user.username || '';
    }

    const pay = req.body;
    const MERCHANT_KEY = process.env.PAYU_KEY || 'YOUR_MERCHANT_KEY';
    const MERCHANT_SALT = process.env.PAYU_SALT || 'YOUR_MERCHANT_SALT';

    const hashString = MERCHANT_KEY
        + '|' + pay.txnid
        + '|' + pay.amount
        + '|' + pay.productinfo
        + '|' + pay.firstname
        + '|' + pay.email
        + '|' + '||||||||||'
        + MERCHANT_SALT;

    // Hash generation - install 'jshashes' or use Node crypto
    // const crypto = require('crypto');
    // const hash = crypto.createHash('sha512').update(hashString).digest('hex');

    // For testing, redirect to success page
    req.flash('success', `Payment initiated for ₹${pay.amount}. Transaction ID: ${txnid}`);
    res.redirect('/payment/success?txnid=' + txnid + '&amount=' + pay.amount);
});

// Payment success
router.get('/payment/success', (req, res) => {
    const { txnid, amount } = req.query;
    res.render('payment/success', { txnid, amount });
});

// Payment failure
router.get('/payment/failure', (req, res) => {
    res.render('payment/failure');
});

module.exports = router;
