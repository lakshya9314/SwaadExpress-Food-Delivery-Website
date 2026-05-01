import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

const userSchema = new mongoose.Schema({}, { strict: false });
const User = mongoose.model('User', userSchema);

const orderSchema = new mongoose.Schema({}, { strict: false });
const Order = mongoose.model('Order', orderSchema);

async function check() {
  try {
    await mongoose.connect(process.env.MONGODB_URL);
    const userCount = await User.countDocuments();
    const orderCount = await Order.countDocuments();
    const owners = await User.countDocuments({ role: 'owner' });
    const users = await User.countDocuments({ role: 'user' });
    const staff = await User.countDocuments({ role: 'restaurant' });
    const drivers = await User.countDocuments({ role: 'deliveryBoy' });
    
    // const orders = await Order.find().limit(5);
    const orderStatuses = await Order.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);

    console.log('--- DB Check ---');
    console.log('Total Users:', userCount);
    console.log('  Owners:', owners);
    console.log('  Customers:', users);
    console.log('  Restaurant Staff:', staff);
    console.log('  Delivery Boys:', drivers);
    console.log('Total Orders:', orderCount);
    console.log('Order Statuses:', JSON.stringify(orderStatuses, null, 2));
    
    process.exit(0);
  } catch (e) {
    console.error(e);
    process.exit(1);
  }
}

check();
