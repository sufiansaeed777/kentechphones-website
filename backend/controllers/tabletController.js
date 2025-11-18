// controllers/tabletController.js
const Tablet = require('../models/Tablet');

// Utility function to escape special regex characters
const escapeRegExp = (string) => {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); 
};

// Get repairs for a tablet by brand and model using query parameters
// Example: GET /api/tablets/repairs?brand=Apple&model=IPad%203th%20Gen%20(A1430,%20A1416,%20A1403)
const getTabletRepairs = async (req, res) => {
  try {
    const { brand, model } = req.query;
    if (!brand || !model) {
      return res.status(400).json({ message: 'Please provide both brand and model.' });
    }
    // Escape brand and model strings before building regex patterns.
    const escapedBrand = escapeRegExp(brand.trim());
    const escapedModel = escapeRegExp(model.trim());
    
    const tablet = await Tablet.findOne({
      brand: new RegExp(`^${escapedBrand}$`, 'i'),
      model: new RegExp(`^${escapedModel}$`, 'i'),
    });
    
    if (!tablet) {
      return res.status(404).json({ message: 'Tablet not found' });
    }
    res.json(tablet.repairs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Other functions in the controller remain unchanged
const getAllTablets = async (req, res) => {
  try {
    const tablets = await Tablet.find({});
    res.json(tablets);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const insertTablets = async (req, res) => {
  try {
    const inserted = await Tablet.insertMany(req.body);
    res.status(201).json(inserted);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getTabletById = async (req, res) => {
  try {
    const tablet = await Tablet.findById(req.params.id);
    if (!tablet) {
      return res.status(404).json({ message: 'Tablet not found' });
    }
    res.json(tablet);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const updateTablet = async (req, res) => {
  try {
    const updated = await Tablet.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) {
      return res.status(404).json({ message: 'Tablet not found' });
    }
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const deleteTablet = async (req, res) => {
  try {
    const deleted = await Tablet.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Tablet not found' });
    }
    res.json({ message: 'Tablet deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  getAllTablets,
  insertTablets,
  getTabletById,
  updateTablet,
  deleteTablet,
  getTabletRepairs,  // Newly added endpoint
};
