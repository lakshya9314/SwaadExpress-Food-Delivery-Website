import mongoose from "mongoose";
import Dish from "./models/dish.model.js";
import dotenv from "dotenv";
dotenv.config();

async function check() {
  await mongoose.connect(process.env.MONGODB_URL);
  const dishes = await Dish.find({ name: /Tandoori Chicken/ });
  console.log("Found Dishes:", dishes.length);
  dishes.forEach(d => console.log(`- ${d.name} (${d.category}): ${d.image}`));
  await mongoose.disconnect();
}

check();
