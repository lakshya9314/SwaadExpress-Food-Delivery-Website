import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, '.env') });

async function dump() {
  try {
    await mongoose.connect(process.env.MONGODB_URL);
    const Dish = mongoose.model('Dish', new mongoose.Schema({ name: String, category: String, badge: String }, { strict: false }));
    const healthyDishes = await Dish.find({ category: 'Healthy' });
    console.log(JSON.stringify(healthyDishes, null, 2));
    process.exit(0);
  } catch (e) {
    console.error(e);
    process.exit(1);
  }
}
dump();
