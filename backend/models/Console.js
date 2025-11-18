// models/Console.js
const mongoose = require('mongoose');

const screenTypeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: String, required: true }
});

const repairSchema = new mongoose.Schema({
  repair: { type: String, required: true },
  price: { type: String, required: true },
  description: { type: String },
  screenTypes: [screenTypeSchema] // Optional: for screen repairs with multiple options
});

const consoleSchema = new mongoose.Schema({
  brand: { type: String, required: true },
  model: { type: String, required: true },
  image: { type: String },
  repairs: [repairSchema],
});

module.exports = mongoose.model('Console', consoleSchema);
