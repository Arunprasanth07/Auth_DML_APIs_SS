const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();
const SECRET_KEY = process.env.JWT_SECRET;


const orderRoutes = require("./routes/orderRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();
app.use(cors());
app.use(express.json());

// DB Connection
const connectDB = require("./config/db");
connectDB();

// Routes
app.use("/api/v1/orders", orderRoutes);
app.use("/api/v1/auth", authRoutes);

const PORT = process.env.PORT || 8010;
app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
