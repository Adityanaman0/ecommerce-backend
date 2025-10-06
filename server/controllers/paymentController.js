const Razorpay = require('razorpay');
const catchAsyncErrors = require('../middleware/catchAsyncErrors');

// Initialize Razorpay
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// Create Razorpay order => /api/payment/razorpay/order
exports.createRazorpayOrder = catchAsyncErrors(async (req, res, next) => {
  const { amount } = req.body;

  const options = {
    amount: amount * 100, // amount in smallest currency unit (paise)
    currency: 'INR',
    receipt: `receipt_${Date.now()}`,
  };

  const order = await razorpay.orders.create(options);

  res.status(200).json({
    success: true,
    order,
    key_id: process.env.RAZORPAY_KEY_ID,
  });
});

// Verify Razorpay payment => /api/payment/razorpay/verify
exports.verifyRazorpayPayment = catchAsyncErrors(async (req, res, next) => {
  const crypto = require('crypto');
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

  const sign = razorpay_order_id + '|' + razorpay_payment_id;
  const expectedSign = crypto
    .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
    .update(sign.toString())
    .digest('hex');

  if (razorpay_signature === expectedSign) {
    res.status(200).json({
      success: true,
      message: 'Payment verified successfully',
      paymentId: razorpay_payment_id,
    });
  } else {
    res.status(400).json({
      success: false,
      message: 'Invalid signature',
    });
  }
});
