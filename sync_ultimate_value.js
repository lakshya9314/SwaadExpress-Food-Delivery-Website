import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '.env') });

async function sync() {
  try {
    console.log('Connecting to database...');
    await mongoose.connect(process.env.MONGODB_URL);
    console.log('Connected!');

    const menuItems = [
      { name: "Paneer Tikka", price: 109, originalPrice: 249 },
      { name: "Chilli Paneer", price: 119, originalPrice: 289 },
      { name: "Spring Rolls", price: 89, originalPrice: 189 },
      { name: "Idli Sambar", price: 49, originalPrice: 129 },
      { name: "Chicken Tikka", price: 129, originalPrice: 329 },
      { name: "Amritsari Fish Fry", price: 149, originalPrice: 419 },
      { name: "Chole Bhature", price: 89, originalPrice: 179 },
      { name: "Dal Makhani", price: 129, originalPrice: 249 },
      { name: "Masala Dosa", price: 79, originalPrice: 149 },
      { name: "Veg Biryani", price: 119, originalPrice: 249 },
      { name: "Special Veg Thali", price: 139, originalPrice: 329 },
      { name: "Chicken Biryani", price: 169, originalPrice: 349 },
      { name: "Butter Chicken", price: 179, originalPrice: 389 },
      { name: "Mutton Rogan Josh", price: 189, originalPrice: 489 },
      { name: "Cheese Burger", price: 79, originalPrice: 159 },
      { name: "Margherita Pizza", price: 129, originalPrice: 299 },
      { name: "Grilled Sandwich", price: 69, originalPrice: 149 },
      { name: "French Fries", price: 59, originalPrice: 129 },
      { name: "Mumbai Pav Bhaji", price: 79, originalPrice: 159 },
      { name: "Samosa Chaat", price: 59, originalPrice: 119 },
      { name: "Pani Puri (6 pcs)", price: 29, originalPrice: 89 },
      { name: "Aloo Paratha Box", price: 89, originalPrice: 179 },
      { name: "Hakka Noodles", price: 99, originalPrice: 229 },
      { name: "White Sauce Pasta", price: 119, originalPrice: 269 },
      { name: "Cold Coffee", price: 69, originalPrice: 139 },
      { name: "Mango Lassi", price: 59, originalPrice: 119 },
      { name: "Masala Chai", price: 15, originalPrice: 49 },
      { name: "Fresh Lime Soda", price: 39, originalPrice: 89 },
      { name: "Thick Oreo Shake", price: 89, originalPrice: 189 },
      { name: "Gulab Jamun", price: 49, originalPrice: 99 },
      { name: "Chocolate Brownie", price: 69, originalPrice: 149 },
      { name: "Tandoori Chicken", price: 199, originalPrice: 449 },
      { name: "Palak Paneer", price: 149, originalPrice: 289 },
      { name: "Chana Masala", price: 119, originalPrice: 229 },
      { name: "Dal Tadka", price: 109, originalPrice: 199 },
      { name: "Aloo Gobi", price: 99, originalPrice: 199 },
      { name: "Garlic Naan (2 pcs)", price: 29, originalPrice: 79 },
      { name: "Steamed Veg Momos", price: 89, originalPrice: 169 },
      { name: "Rasmalai (2 pcs)", price: 69, originalPrice: 149 },
      { name: "Authentic Filter Coffee", price: 29, originalPrice: 79 }
    ];

    const dishSchema = new mongoose.Schema({
      name: String,
      price: Number,
      originalPrice: Number
    });
    
    const Dish = mongoose.model('Dish', dishSchema);

    console.log(`Force-updating ${menuItems.length} items to Ultimate Value...`);
    
    let updatedCount = 0;
    for (const item of menuItems) {
       const res = await Dish.updateMany(
         { name: item.name },
         { $set: { price: item.price, originalPrice: item.originalPrice } }
       );
       if (res.modifiedCount > 0) {
          console.log(`✅ ${item.name} ➔ ₹${item.price}`);
          updatedCount += res.modifiedCount;
       }
    }

    console.log(`\n🎉 SYNC COMPLETE! Updated ${updatedCount} records.`);

  } catch (err) {
    console.error('❌ Sync failed:', err);
  } finally {
    await mongoose.disconnect();
    process.exit();
  }
}

sync();
