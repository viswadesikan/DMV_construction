const express = require("express");
const jwt = require("jsonwebtoken");
const Client = require("../models/Client");

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || "dmv_secret_key";

// Admin: get all clients
router.get("/", async (req, res) => {
  const clients = await Client.find().select("-password").sort({ createdAt: -1 });
  res.json(clients);
});

// Admin: create client
router.post("/", async (req, res) => {
  const { name, username, password, phone, projectName } = req.body;
  const exists = await Client.findOne({ username });
  if (exists) return res.status(400).json({ error: "Username already exists" });
  const client = new Client({ name, username, password, phone, projectName });
  await client.save();
  res.status(201).json({ _id: client._id, name: client.name, username: client.username, phone: client.phone, projectName: client.projectName });
});

// Admin: delete client
router.delete("/:id", async (req, res) => {
  await Client.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

// Client: login
router.post("/login", async (req, res) => {
  const { username, password } = req.body;
  const client = await Client.findOne({ username });
  if (!client) return res.status(401).json({ error: "Invalid credentials" });
  const valid = await client.comparePassword(password);
  if (!valid) return res.status(401).json({ error: "Invalid credentials" });
  const token = jwt.sign({ clientId: client._id, name: client.name }, JWT_SECRET, { expiresIn: "7d" });
  res.json({ token, clientId: client._id, name: client.name, projectName: client.projectName });
});

module.exports = router;
