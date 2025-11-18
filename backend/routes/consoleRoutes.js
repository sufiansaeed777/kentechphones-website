// consoleRoutes.js
const express = require('express');
const router = express.Router();
const Console = require('../models/Console');

// GET all console data
router.get('/', async (req, res) => {
  try {
    const consoles = await Console.find();
    res.json(consoles);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Example route: GET one console by model
router.get('/:model', async (req, res) => {
  try {
    const consoleDoc = await Console.findOne({ model: req.params.model });
    if (!consoleDoc) {
      return res.status(404).json({ error: 'Console not found' });
    }
    res.json(consoleDoc);
  } catch (error) {
    res.status(500).json({ error: 'Server error.' });
  }
});

module.exports = router;
