const mongoose = require("mongoose");

const FileSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, required: true },
  subcategory: { type: String },
  fileUrl: { type: String },
  publicId: { type: String },
  fileType: { type: String },
  isPublic: { type: Boolean, default: false },
  clientId: { type: mongoose.Schema.Types.ObjectId, ref: "Client", default: null },
}, { timestamps: true });

module.exports = mongoose.model("File", FileSchema);
