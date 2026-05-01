import mongoose from "mongoose";
import Dish from "./models/dish.model.js";
import dotenv from "dotenv";
dotenv.config();

async function check() {
  await mongoose.connect(process.env.MONGODB_URL);
  const dishes = await Dish.find({});
  console.log("Total Dishes in DB:", dishes.length);
  dishes.forEach(d => {
    console.log(`- ${d.name} | Category: ${d.category} | Active: ${d.isActive} | restaurantId: ${d.restaurantId}`);
  });
  await mongoose.disconnect();
}

check();
