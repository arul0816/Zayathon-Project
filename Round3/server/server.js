import 'dotenv/config';
import express from "express";
import cors from "cors";

import cookieParser from "cookie-parser";

import connectDB from "./config/mongodb.js";
import pool from "./config/mysql.js";

import authRouter from "./routes/authRoutes.js";
import userRouter from "./routes/userRoutes.js";
import aiAptitudeRoutes from "./routes/aiAptitudeRoutes.js";
import geminiChatRoutes from "./routes/geminiChatRoutes.js";
import deepResearchRoutes from "./routes/deepResearchRoutes.js";

import careerRoutes from "./routes/careerRoutes.js";
import courseRoutes from "./routes/courseRoutes.js";
const app = express();

/* ======================
   DATABASE CONNECTIONS
====================== */

// MongoDB
connectDB();

// MySQL (test once on startup)
(async () => {
  try {
    await pool.query("SELECT 1");
    console.log("✅ MySQL connected successfully");
  } catch (err) {
    console.error("❌ MySQL connection failed:", err);
    console.error("DB config:", {
      host: process.env.DB_HOST || "localhost",
      user: process.env.DB_USER || "root",
      database: process.env.DB_NAME || "career_guidance",
    });
  }
})();

/* ======================
   MIDDLEWARE
====================== */

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));
app.use(cookieParser());

app.use(
  cors({
    origin: ["http://localhost:5173"],
    credentials: true,
  })
);

/* ======================
   ROUTES
====================== */

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "EduAdvisor API is running 🚀",
  });
});

app.get("/api/test", (req, res) => {
  res.json({ success: true, message: "Server working fine ✅" });
});
app.use(express.json()); 
app.use("/api/auth", authRouter);
app.use("/api/user", userRouter);
app.use("/api/ai/aptitude", aiAptitudeRoutes);
app.use("/api/gemini-chat", geminiChatRoutes);
app.use("/api/research", deepResearchRoutes);
app.use("/api/careers", careerRoutes);
app.use("/api/courses", courseRoutes);

/* ======================
   ERROR HANDLING
====================== */

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.url}`,
  });
});

/* ======================
   SERVER START
====================== */

const PORT = Number(process.env.PORT) || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
