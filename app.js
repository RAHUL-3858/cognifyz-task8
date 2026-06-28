require("dotenv").config();

const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

const logger = require("./middleware/logger");
const taskRoutes = require("./routes/taskRoutes");
const startBackgroundJob = require("./jobs/backgroundJob");

const app = express();

// -------------------------
// Middleware
// -------------------------
app.use(express.json());          // Body Parsing
app.use(cors());                  // Enable CORS
app.use(morgan("dev"));           // Request Logging
app.use(logger);                  // Custom Logger

// -------------------------
// Home Route
// -------------------------
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "🚀 Advanced Server-Side Functionality API",
        task: "Cognifyz Task 8"
    });
});

// -------------------------
// API Routes
// -------------------------
app.use("/api/tasks", taskRoutes);

// -------------------------
// 404 Handler
// -------------------------
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route Not Found"
    });
});

// -------------------------
// Global Error Handler
// -------------------------
app.use((err, req, res, next) => {
    console.error(err.stack);

    res.status(500).json({
        success: false,
        message: "Internal Server Error"
    });
});

// -------------------------
// Background Job
// -------------------------
startBackgroundJob();

// -------------------------
// Start Server
// -------------------------
const PORT = process.env.PORT || 3005;

app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
});