// controllers/phoneController.js
const Phone = require('../models/Phone');

// Get all phones
exports.getAllPhones = async (req, res) => {
  try {
    const phones = await Phone.find({});
    res.json(phones);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Create or insert many phones
exports.insertPhones = async (req, res) => {
  try {
    const inserted = await Phone.insertMany(req.body);
    res.status(201).json(inserted);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// (Optional) Get single phone by ID
exports.getPhoneById = async (req, res) => {
  try {
    const phone = await Phone.findById(req.params.id);
    if (!phone) {
      return res.status(404).json({ message: 'Phone not found' });
    }
    res.json(phone);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// (Optional) Update a phone
exports.updatePhone = async (req, res) => {
  try {
    const updated = await Phone.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) {
      return res.status(404).json({ message: 'Phone not found' });
    }
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// (Optional) Delete a phone
exports.deletePhone = async (req, res) => {
  try {
    const deleted = await Phone.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Phone not found' });
    }
    res.json({ message: 'Phone deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// -----------------------
// Additional function: Get repairs for a phone by brand and model
// -----------------------

// Utility function to escape special regex characters
const escapeRegExp = (string) => {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
};

// Get repairs for a phone using query parameters, e.g.:
// GET /api/phones/repairs?brand=Apple&model=iPhone%2016%20Pro
exports.getPhoneRepairs = async (req, res) => {
  try {
    const { brand, model } = req.query;
    if (!brand || !model) {
      return res.status(400).json({ message: 'Please provide both brand and model.' });
    }
    const escapedBrand = escapeRegExp(brand.trim());
    const escapedModel = escapeRegExp(model.trim());

    const phone = await Phone.findOne({
      brand: new RegExp(`^${escapedBrand}$`, 'i'),
      model: new RegExp(`^${escapedModel}$`, 'i'),
    });
    
    if (!phone) {
      return res.status(404).json({ message: 'Phone not found' });
    }
    res.json(phone.repairs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
