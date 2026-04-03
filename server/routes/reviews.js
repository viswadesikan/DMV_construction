const express = require("express");
const Review = require("../models/Review");

const router = express.Router();

// Get approved reviews (public)
router.get("/", async (req, res) => {
  const reviews = await Review.find({ approved: true }).sort({ createdAt: -1 });
  res.json(reviews);
});

// Get all reviews (admin)
router.get("/all", async (req, res) => {
  const reviews = await Review.find().sort({ createdAt: -1 });
  res.json(reviews);
});

// Submit review (guest)
router.post("/", async (req, res) => {
  const { name, rating, text } = req.body;
  const review = new Review({ name, rating, text });
  await review.save();
  res.status(201).json({ success: true });
});

// Approve review (admin)
router.patch("/:id/approve", async (req, res) => {
  const review = await Review.findByIdAndUpdate(req.params.id, { approved: true }, { new: true });
  res.json(review);
});

// Delete review (admin)
router.delete("/:id", async (req, res) => {
  await Review.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

module.exports = router;
