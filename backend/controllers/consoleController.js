// controllers/consoleController.js
const Console = require('../models/Console');

// @desc    Get all console documents
// @route   GET /api/consoles
// @access  Public
exports.getAllConsoles = async (req, res) => {
  try {
    const allConsoles = await Console.find();
    res.json(allConsoles);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a new console document
// @route   POST /api/consoles
// @access  Public (or restricted, if you add auth)
exports.createConsole = async (req, res) => {
  try {
    const newConsole = new Console(req.body);
    await newConsole.save();
    res.status(201).json(newConsole);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Optionally, you can have more controllers:
// e.g. getOneConsole, updateConsole, deleteConsole, etc.
