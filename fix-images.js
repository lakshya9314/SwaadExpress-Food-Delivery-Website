import mongoose from "mongoose";
import Dish from "./models/dish.model.js";

async function fix() {
  try {
    await mongoose.connect("mongodb+srv://2021bcalakshya9609_db_user:9jofkEHVIzUfEXrp@cluster0.7zkrvps.mongodb.net/mathurs_food_app");
    console.log("Connected to MongoDB");

    const lassi = await Dish.findOneAndUpdate(
      { name: "Mango Lassi" },
      { $set: { image: "/foods/mango-lassi.png" } }
    );
    const chai = await Dish.findOneAndUpdate(
      { name: "Masala Chai" },
      { $set: { image: "/foods/masala-chai.png" } }
    );

    console.log("Updated Lassi:", !!lassi);
    console.log("Updated Chai:", !!chai);

    await mongoose.disconnect();
    console.log("Done.");
  } catch (error) {
    console.error("Error:", error);
    process.exit(1);
  }
}

fix();
