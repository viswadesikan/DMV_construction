const express = require("express");
const File = require("../models/File");
const { cloudinary, upload } = require("../config/cloudinary");

const router = express.Router();

// Get public files (guest view)
router.get("/public", async (req, res) => {
  try {
    const { category, subcategory } = req.query;
    const filter = { isPublic: true };
    if (category) filter.category = category;
    if (subcategory) filter.subcategory = subcategory;
    const files = await File.find(filter).sort({ createdAt: -1 });
    res.json(files);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get client files
router.get("/client/:clientId", async (req, res) => {
  try {
    const files = await File.find({ clientId: req.params.clientId }).sort({ createdAt: -1 });
    res.json(files);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all files (admin)
router.get("/", async (req, res) => {
  try {
    const files = await File.find().sort({ createdAt: -1 }).populate("clientId", "name username");
    res.json(files);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Upload file (Cloudinary)
router.post("/", upload.single("file"), async (req, res) => {
  try {
    const { name, category, subcategory, clientId, isPublic } = req.body;
    const file = new File({
      name,
      category,
      subcategory,
      fileUrl: req.file ? req.file.path : null,
      publicId: req.file ? req.file.filename : null,
      fileType: req.file ? req.file.mimetype : null,
      isPublic: isPublic === "true",
      clientId: clientId || null,
    });
    await file.save();
    res.status(201).json(file);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Toggle public/private
router.patch("/:id/toggle-public", async (req, res) => {
  try {
    const file = await File.findById(req.params.id);
    if (!file) return res.status(404).json({ error: "File not found" });
    file.isPublic = !file.isPublic;
    await file.save();
    res.json(file);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Assign file to client
router.patch("/:id/assign", async (req, res) => {
  try {
    const file = await File.findByIdAndUpdate(
      req.params.id,
      { clientId: req.body.clientId || null },
      { new: true }
    );
    res.json(file);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete file (also removes from Cloudinary)
router.delete("/:id", async (req, res) => {
  try {
    const file = await File.findByIdAndDelete(req.params.id);
    if (!file) return res.status(404).json({ error: "File not found" });
    if (file.publicId) {
      await cloudinary.uploader.destroy(file.publicId, { resource_type: "auto" });
    }
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
