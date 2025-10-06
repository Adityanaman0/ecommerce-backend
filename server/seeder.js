require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/productModel');
const products = require('./data/seedData');

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce-advanced', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.error('MongoDB connection error:', err));

const seedProducts = async () => {
  try {
    await Product.deleteMany();
    console.log('Products deleted');

    // Create a dummy user ID for seeding
    const dummyUserId = new mongoose.Types.ObjectId();

    const productsWithUser = products.map(product => ({
      ...product,
      user: dummyUserId,
    }));

    await Product.insertMany(productsWithUser);
    console.log('Products seeded successfully');
    
    process.exit();
  } catch (error) {
    console.error('Error seeding products:', error);
    process.exit(1);
  }
};

seedProducts();
