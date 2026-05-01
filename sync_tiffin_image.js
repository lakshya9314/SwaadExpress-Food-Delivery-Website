import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, '.env') });

async function update() {
  try {
    await mongoose.connect(process.env.MONGODB_URL);
    
    // Update Restaurant Image
    const Restaurant = mongoose.model('Restaurant', new mongoose.Schema({ name: String, image: String }, { strict: false }));
    const resRest = await Restaurant.updateMany(
      { name: "Mummy's Tiffin" },
      { $set: { image: "/foods/mummys_tiffin.png" } }
    );
    console.log(`✅ Updated Mummy's Tiffin Restaurant: ${resRest.modifiedCount} matches`);

    // Update Any Related Dishes if necessary (though the user specifically showed the restaurant card)
    const Dish = mongoose.model('Dish', new mongoose.Schema({ category: String, image: String }, { strict: false }));
    const resDish = await Dish.updateMany(
      { category: "Homemade" },
      { $set: { image: "/foods/mummys_tiffin.png" } }
    );
     console.log(`✅ Updated Homemade Dishes: ${resDish.modifiedCount} matches`);

    process.exit(0);
  } catch (e) {
    console.error(e);
    process.exit(1);
  }
}
update();
