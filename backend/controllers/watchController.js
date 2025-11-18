// controllers/watchController.js
const Watch = require('../models/Watch');

// Utility function to escape special regex characters
const escapeRegExp = (string) => {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
};

// Get all watches
const getAllWatches = async (req, res) => {
  try {
    const watches = await Watch.find({});
    res.json(watches);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Insert multiple watches (batch insert)
const insertWatches = async (req, res) => {
  try {
    const inserted = await Watch.insertMany(req.body);
    res.status(201).json(inserted);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get a single watch by ID
const getWatchById = async (req, res) => {
  try {
    const watch = await Watch.findById(req.params.id);
    if (!watch) {
      return res.status(404).json({ message: 'Watch not found' });
    }
    res.json(watch);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update a watch
const updateWatch = async (req, res) => {
  try {
    const updated = await Watch.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) {
      return res.status(404).json({ message: 'Watch not found' });
    }
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete a watch
const deleteWatch = async (req, res) => {
  try {
    const deleted = await Watch.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Watch not found' });
    }
    res.json({ message: 'Watch deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get repairs for a watch by brand and model
const getWatchRepairs = async (req, res) => {
  try {
    const { brand, model } = req.query;
    if (!brand || !model) {
      return res.status(400).json({ message: 'Please provide both brand and model.' });
    }

    // Log the raw query parameters for debugging
    console.log('Raw query parameters:', { brand, model });

    // Escape special characters and construct regular expressions for exact match (case-insensitive)
    const trimmedModel = model.trim();
    const escapedModel = escapeRegExp(trimmedModel);
    const modelRegex = new RegExp(`^${escapedModel}$`, 'i');
    console.log("Constructed model regex:", modelRegex);
    console.log("Regex test (should be true):", modelRegex.test(trimmedModel));

    const escapedBrand = escapeRegExp(brand.trim());
    const brandRegex = new RegExp(`^${escapedBrand}$`, 'i');
    console.log('Brand regex:', brandRegex);

    // Find the watch with an exact match on brand and model
    const watch = await Watch.findOne({
      brand: brandRegex,
      model: modelRegex,
    });

    if (!watch) {
      console.log('No watch found for:', { brand, model });
      return res.status(404).json({ message: 'Watch not found' });
    }
    console.log('Found watch:', watch);
    res.json(watch.repairs);
  } catch (err) {
    console.error('getWatchRepairs error:', err);
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  getAllWatches,
  insertWatches,
  getWatchById,
  updateWatch,
  deleteWatch,
  getWatchRepairs,
};
