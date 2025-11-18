// routes/tabRoutes.js
const express = require('express');
const router = express.Router();
const {
  getAllTablets,
  insertTablets,
  getTabletById,
  updateTablet,
  deleteTablet,
  getTabletRepairs,
} = require('../controllers/tabletController');

// GET all tablets
router.get('/', getAllTablets);

// POST to batch insert tablets
router.post('/batchInsert', insertTablets);

// GET repairs for a tablet by brand and model
router.get('/repairs', getTabletRepairs);

// GET a single tablet by ID
router.get('/:id', getTabletById);

// UPDATE a tablet by ID
router.put('/:id', updateTablet);

// DELETE a tablet by ID
router.delete('/:id', deleteTablet);

module.exports = router;
