import mongoose from "mongoose";
import dotenv from "dotenv";
import Order from "./models/order.model.js";
import User from "./models/user.model.js";

dotenv.config();

const dummyOrders = [
  {
    status: "Placed",
    customer: { name: "Ananya Sharma", phone: "9876543210", address: "B-22, Shyam Nagar, Jaipur" },
    amount: 540,
    items: [
      { itemId: "item1", name: "Paneer Butter Masala", price: 280, qty: 1 },
      { itemId: "item2", name: "Garlic Naan", price: 60, qty: 3 },
      { itemId: "item3", name: "Jeera Rice", price: 80, qty: 1 }
    ],
    payment: { method: "razorpay", status: "paid" },
    specialInstructions: "Make it extra spicy!"
  },
  {
    status: "Accepted",
    customer: { name: "Rohan Verma", phone: "9123456780", address: "C-scheme, Jaipur" },
    amount: 1120,
    items: [
      { itemId: "item4", name: "Family Pizza Fest", price: 950, qty: 1 },
      { itemId: "item5", name: "Coke", price: 85, qty: 2 }
    ],
    payment: { method: "cod", status: "pending" },
    specialInstructions: "Add extra oregano"
  },
  {
    status: "Preparing",
    customer: { name: "Priya Singh", phone: "9000123456", address: "Malviya Nagar, Sector 4, Jaipur" },
    amount: 220,
    items: [
      { itemId: "item6", name: "Masala Dosa", price: 160, qty: 1 },
      { itemId: "item7", name: "Filter Coffee", price: 60, qty: 1 }
    ],
    payment: { method: "razorpay", status: "paid" },
    specialInstructions: ""
  },
  {
    status: "Packed",
    customer: { name: "Aman Gupta", phone: "9988776655", address: "Lalkothi, Jaipur" },
    amount: 850,
    items: [
      { itemId: "item8", name: "Chicken Biryani", price: 380, qty: 2 },
      { itemId: "item9", name: "Raita", price: 45, qty: 2 }
    ],
    payment: { method: "razorpay", status: "paid" },
    specialInstructions: ""
  }
];

async function seedOrders() {
  await mongoose.connect(process.env.MONGODB_URL);
  console.log("Connected to MongoDB.");
  
  // Find a random user to assign as the generic order creator.
  let user = await User.findOne({ role: "user" });
  if (!user) {
    user = await User.findOne();
  }
  
  if (!user) {
    console.log("No users found to act as order creator.");
    process.exit(1);
  }

  // Create orders
  for (const data of dummyOrders) {
    const order = new Order({
      ...data,
      user: user._id
    });
    await order.save();
    console.log("Added order:", data.status);
  }

  console.log("Data seeded successfully!");
  process.exit(0);
}

seedOrders();
