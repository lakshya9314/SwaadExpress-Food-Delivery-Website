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
    const Dish = mongoose.model('Dish', new mongoose.Schema({ name: String, image: String }, { strict: false }));
    
    const res = await Dish.updateMany(
      { name: "Garden Greek Salad" },
      { $set: { image: "/foods/greek-salad.png" } }
    );
    
    console.log(`✅ Updated Garden Greek Salad: ${res.modifiedCount} matches`);
    process.exit(0);
  } catch (e) {
    console.error(e);
    process.exit(1);
  }
}
update();
