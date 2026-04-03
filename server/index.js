require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const filesRouter = require("./routes/files");
const queriesRouter = require("./routes/queries");
const clientsRouter = require("./routes/clients");
const reviewsRouter = require("./routes/reviews");

const app = express();

app.use(cors());
app.use(express.json());

// API routes
app.use("/api/files", filesRouter);
app.use("/api/queries", queriesRouter);
app.use("/api/clients", clientsRouter);
app.use("/api/reviews", reviewsRouter);

// Serve React frontend from dist/
const distPath = path.join(__dirname, "../dist");
app.use(express.static(distPath));

// All non-API routes serve the React app (for client-side routing)
app.get("/{*path}", (req, res) => {
  res.sendFile(path.join(distPath, "index.html"));
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB Atlas connected");
    app.listen(process.env.PORT || 5000, () => {
      console.log(`🚀 Server running on port ${process.env.PORT || 5000}`);
    });
  })
  .catch((err) => console.error("❌ MongoDB connection error:", err));
