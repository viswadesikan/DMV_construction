const express = require("express");
const Query = require("../models/Query");

const router = express.Router();

// Submit a query (guest)
router.post("/", async (req, res) => {
  const { name, phone, email, message } = req.body;
  const query = new Query({ name, phone, email, message });
  await query.save();
  res.status(201).json({ success: true });
});

// Get all queries (admin)
router.get("/", async (req, res) => {
  const queries = await Query.find().sort({ createdAt: -1 });
  res.json(queries);
});

module.exports = router;
