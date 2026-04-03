const mongoose = require("mongoose");

const QuerySchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String },
  message: { type: String, required: true },
}, { timestamps: true });

module.exports = mongoose.model("Query", QuerySchema);
