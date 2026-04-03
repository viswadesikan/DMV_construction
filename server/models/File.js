const mongoose = require("mongoose");

const FileSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, required: true },
  subcategory: { type: String },
  filePath: { type: String },
  fileType: { type: String },
}, { timestamps: true });

module.exports = mongoose.model("File", FileSchema);
