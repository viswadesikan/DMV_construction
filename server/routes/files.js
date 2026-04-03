const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const File = require("../models/File");

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, "../uploads")),
  filename: (req, file, cb) => cb(null, `${Date.now()}_${file.originalname}`),
});

const upload = multer({ storage });

// Get all files
router.get("/", async (req, res) => {
  const { category, subcategory } = req.query;
  const filter = {};
  if (category) filter.category = category;
  if (subcategory) filter.subcategory = subcategory;
  const files = await File.find(filter).sort({ createdAt: -1 });
  res.json(files);
});

// Upload file
router.post("/", upload.single("file"), async (req, res) => {
  const { name, category, subcategory } = req.body;
  const file = new File({
    name,
    category,
    subcategory,
    filePath: req.file ? `/uploads/${req.file.filename}` : null,
    fileType: req.file ? req.file.mimetype : null,
  });
  await file.save();
  res.status(201).json(file);
});

// Delete file
router.delete("/:id", async (req, res) => {
  const file = await File.findByIdAndDelete(req.params.id);
  if (!file) return res.status(404).json({ error: "File not found" });

  // Delete from disk
  if (file.filePath) {
    const fullPath = path.join(__dirname, "..", file.filePath);
    if (fs.existsSync(fullPath)) fs.unlinkSync(fullPath);
  }
  res.json({ success: true });
});

module.exports = router;
