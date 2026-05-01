import express from "express"
import dotenv   from "dotenv"
dotenv.config()

process.on('uncaughtException', (err) => {
  console.error('UNCAUGHT EXCEPTION! 💥 Shutting down...');
  console.error(err.name, err.message, err.stack);
  process.exit(1);
});

process.on('unhandledRejection', (err) => {
  console.error('UNHANDLED REJECTION! 💥 Shutting down...');
  console.error(err.name, err.message, err.stack);
  process.exit(1);
});

import connectDb from "./config/db.js"
import cookieParser from "cookie-parser"
import authRouter from "./routes/auth.routes.js"
import cors from "cors"
import paymentRouter from "./routes/payment.routes.js"
import orderRouter from "./routes/order.routes.js"
import rewardRouter from "./routes/reward.routes.js"
import ownerRouter from "./routes/owner.routes.js"
import dishRouter from "./routes/dish.routes.js"
import storeConfigRouter from "./routes/storeConfig.routes.js"
import restaurantRouter from "./routes/restaurant.routes.js"
import tiffinConfigRouter from "./routes/tiffinConfig.routes.js"
import chatRouter from "./routes/chat.routes.js"
import Message from "./models/message.model.js"

import { createServer } from "http";
import { Server } from "socket.io";

const app=express()
const port=process.env.PORT || 5000
const allowedOrigins = new Set([
    "http://localhost:5173",
    "http://localhost:5174",
    "http://localhost:5175",
    "http://127.0.0.1:5173",
    "http://127.0.0.1:5174",
    "http://127.0.0.1:5175",
]);

const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: Array.from(allowedOrigins),
    credentials: true,
  }
});
app.set("io", io);

io.on("connection", (socket) => {
  console.log("KDS & Chat Sync connected:", socket.id);
  
  socket.on("join-kitchen", () => {
    socket.join("kitchenRoom");
  });

  socket.on("join-chat", (userId) => {
    console.log(`User ${userId} joined their chat room`);
    socket.join(`chat-${userId}`);
  });

  socket.on("send-message", async (data) => {
    try {
      const { sender, receiver, text, chatType } = data;
      const newMsg = await Message.create({ sender, receiver, text, chatType });
      
      // If receiver is null (initial support request), send to supportLeaders room
      if (!receiver && chatType === "support") {
          io.to("supportLeaders").emit("new-support-request", newMsg);
      } else {
          io.to(`chat-${receiver}`).emit("receive-message", newMsg);
      }
      
      // Always send back to sender for confirmation
      io.to(`chat-${sender}`).emit("receive-message", newMsg);
    } catch (err) {
      console.error("Socket send-message error:", err);
    }
  });

  socket.on("join-support-admin", () => {
    socket.join("supportLeaders");
    console.log("Owner joined support team room");
  });
});

app.use(cors({
    origin: (origin, cb) => {
        if (!origin) return cb(null, true);
        if (allowedOrigins.has(origin)) return cb(null, true);
        return cb(new Error("Not allowed by CORS"));
    },
    credentials:true
}))
app.use(express.json())
app.use(cookieParser())
app.use("/api/auth",authRouter)
app.use("/api/payments", paymentRouter)
app.use("/api/orders", orderRouter)
app.use("/api/rewards", rewardRouter)
app.use("/api/owner", ownerRouter)
app.use("/api/dishes", dishRouter)
app.use("/api/store-config", storeConfigRouter)
app.use("/api/restaurants", restaurantRouter)
app.use("/api/tiffin-config", tiffinConfigRouter)
app.use("/api/chat", chatRouter)

import { seedSpinWheelIfEmpty } from "./seed/spinWheelSeed.js"

httpServer.listen(port, () => {
  connectDb().then(() => seedSpinWheelIfEmpty()).catch(() => {})
  console.log(`Server started at ${port} with WebSockets`)
})
