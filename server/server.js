
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const rateLimit = require("express-rate-limit");

const connectDB = require("./config/db");

const {
  errorHandler,
  notFound,
} = require("./middleware/errorHandler");

// API Routes
const authRoutes = require("./routes/authRoutes");
const programRoutes = require("./routes/programRoutes");
const newsRoutes = require("./routes/newsRoutes");
const donationRoutes = require("./routes/donationRoutes");
const contactRoutes = require("./routes/contactRoutes");
const volunteerRoutes = require("./routes/volunteerRoutes");

// Initialize Express
const app = express();

// Trust Hostinger's reverse proxy
app.set("trust proxy", 1);

// ======================================
// 1. SECURITY MIDDLEWARE
// ======================================

app.use(helmet());

// ======================================
// 2. CORS CONFIGURATION
// ======================================

const allowedOrigins = (process.env.CLIENT_URL || "")
  .split(",")
  .map((url) => url.trim().replace(/\/$/, ""))
  .filter(Boolean);

// Allow localhost during development
if (process.env.NODE_ENV !== "production") {
  allowedOrigins.push(
    "http://localhost:5173",
    "http://localhost:3000"
  );
}

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests without an Origin header
      if (!origin) {
        return callback(null, true);
      }

      const normalizedOrigin = origin.replace(/\/$/, "");

      if (allowedOrigins.includes(normalizedOrigin)) {
        return callback(null, true);
      }

      return callback(
        new Error("Not allowed by CORS")
      );
    },
    credentials: true,
  })
);

// ======================================
// 3. BODY PARSING
// ======================================

app.use(express.json({ limit: "10mb" }));

app.use(
  express.urlencoded({
    extended: true,
    limit: "10mb",
  })
);

// ======================================
// 4. LOGGING
// ======================================

app.use(morgan("combined"));

// ======================================
// 5. ROOT API
// ======================================

app.get("/api", (req, res) => {
  res.status(200).json({
    success: true,
    message: "HDS Neki Foundation API is running",
    version: "1.0.0",
    health: "/api/health",
    endpoints: {
      auth: "/api/auth",
      programs: "/api/programs",
      news: "/api/news",
      donations: "/api/donations",
      contacts: "/api/contacts",
      volunteers: "/api/volunteers",
    },
  });
});

// ======================================
// 6. HEALTH CHECK
// ======================================

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    status: "ok",
    organization: "HDS Neki Foundation",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

// ======================================
// 7. RATE LIMITING
// ======================================

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many requests. Please try again later.",
  },
});

app.use("/api", limiter);

// ======================================
// 8. DATABASE CONNECTION
// ======================================

app.use("/api", async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    console.error(
      "MongoDB Connection Error:",
      error.message
    );

    res.status(503).json({
      success: false,
      message: "Database connection failed",
    });
  }
});

// ======================================
// 9. API ROUTES
// ======================================

app.use("/api/auth", authRoutes);

app.use("/api/programs", programRoutes);

app.use("/api/news", newsRoutes);

app.use("/api/donations", donationRoutes);

app.use("/api/contacts", contactRoutes);

app.use("/api/volunteers", volunteerRoutes);

// ======================================
// 10. NOT FOUND HANDLER
// ======================================

app.use(notFound);

// ======================================
// 11. GLOBAL ERROR HANDLER
// ======================================

app.use(errorHandler);

// ======================================
// 12. START HOSTINGER NODE.JS SERVER
// ======================================

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, "0.0.0.0", () => {
  console.log("--------------------------------------");
  console.log("HDS NEKI FOUNDATION API");
  console.log("--------------------------------------");
  console.log(`Server running on port: ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || "development"}`);
  console.log("API: /api");
  console.log("Health: /api/health");
  console.log("--------------------------------------");
});

// Handle unexpected server errors
server.on("error", (error) => {
  console.error("Server startup error:", error);
  process.exit(1);
});

// Graceful shutdown
process.on("SIGTERM", () => {
  console.log("SIGTERM received. Closing server...");

  server.close(async () => {
    try {
      const mongoose = require("mongoose");

      await mongoose.disconnect();

      console.log("MongoDB disconnected.");
      process.exit(0);
    } catch (error) {
      console.error("Shutdown error:", error);
      process.exit(1);
    }
  });
});
