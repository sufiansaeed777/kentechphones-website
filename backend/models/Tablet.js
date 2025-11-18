// models/Tablet.js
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

const tabletSchema = new mongoose.Schema({
  brand: { type: String, required: true },
  model: { type: String, required: true },
  image: { type: String },
  repairs: [repairSchema],
});

// Make sure the model name remains "Tablet"
module.exports = mongoose.model('Tablet', tabletSchema);
