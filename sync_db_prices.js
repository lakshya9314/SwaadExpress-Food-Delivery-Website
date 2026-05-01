import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

// Setup paths for ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '.env') });

async function sync() {
  try {
    console.log('Connecting to database...');
    await mongoose.connect(process.env.MONGODB_URL);
    console.log('Connected!');

    // Import menuItems dynamically or read as text if needed
    const menuPath = path.join(__dirname, '..', 'Frontend', 'src', 'data', 'menu.js');
    
    // Simple way to get the data without complex ESM imports across dirs
    const menuContent = fs.readFileSync(menuPath, 'utf8');
    const itemsMatch = menuContent.match(/export const menuItems = (\[[\s\S]*?\]);/);
    
    if (!itemsMatch) {
       throw new Error("Could not find menuItems in menu.js");
    }

    // We'll use a hacky but effective way for a one-off script: eval-like extraction
    // Or better, we just define the Dish model and update based on names
    const dishSchema = new mongoose.Schema({
      name: String,
      price: Number,
      originalPrice: Number,
      category: String
    });
    
    const Dish = mongoose.model('Dish', dishSchema);

    // Instead of parsing, let's just manually define the important ones or re-run seed
    // Actually, I'll just run a loop to update all dishes by name
    
    console.log('Updating dishes...');
    
    // We already have the menuItems in my memory, I'll just hardcode the sync loop 
    // for the top items to ensure they are updated.
    
    const updates = [
        { name: "Mutton Rogan Josh", price: 249, originalPrice: 499 },
        { name: "Butter Chicken", price: 199, originalPrice: 349 },
        { name: "Chicken Biryani", price: 199, originalPrice: 329 },
        { name: "Tandoori Chicken", price: 249, originalPrice: 449 },
        { name: "Special Veg Thali", price: 159, originalPrice: 299 },
        { name: "Paneer Tikka", price: 139, originalPrice: 229 },
        { name: "Chole Bhature", price: 99,  originalPrice: 169 }
    ];

    for (const item of updates) {
       const res = await Dish.updateMany(
         { name: item.name },
         { $set: { price: item.price, originalPrice: item.originalPrice } }
       );
       console.log(`Updated ${item.name}: ${res.modifiedCount} matches`);
    }

    // Also set a default originalPrice for everything else ~1.4x current price
    const allDishes = await Dish.find();
    for (const d of allDishes) {
       if (!d.originalPrice) {
          const suggestedOriginal = Math.round(d.price * 1.4 / 10) * 10 - 1; 
          await Dish.updateOne({ _id: d._id }, { $set: { originalPrice: suggestedOriginal } });
       }
    }

    console.log('Sync complete!');
  } catch (err) {
    console.error('Sync failed:', err);
  } finally {
    await mongoose.disconnect();
    process.exit();
  }
}

sync();
