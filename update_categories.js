import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, '.env') });

async function update() {
  try {
    console.log('Connecting to database...');
    await mongoose.connect(process.env.MONGODB_URL);
    console.log('Connected!');

    const Dish = mongoose.model('Dish', new mongoose.Schema({ name: String, category: String, badge: String }, { strict: false }));

    const updates = [
      { name: "Fresh Lime Soda", category: "Beverages", badge: "Healthy • Low Cal" },
      { name: "Phulka / Tawa Roti", category: "Breads", badge: "Healthy • Low Fat" },
      { name: "Missi Roti", category: "Breads", badge: "Healthy • Protein Rich" },
      { name: "Palak Paneer", category: "North Indian", badge: "Healthy • Iron Rich" },
      { name: "Steamed Veg Momos", category: "Starters", badge: "Healthy • Steamed" }
    ];

    console.log('Applying updates...');
    let totalUpdated = 0;

    for (const item of updates) {
      const res = await Dish.updateMany(
        { name: item.name },
        { $set: { category: item.category, badge: item.badge } }
      );
      console.log(`✅ ${item.name}: ${res.modifiedCount} updated`);
      totalUpdated += res.modifiedCount;
    }

    console.log(`\n🎉 DONE! Total ${totalUpdated} dishes updated.`);
    process.exit(0);
  } catch (e) {
    console.error('❌ Update failed:', e);
    process.exit(1);
  }
}

update();
