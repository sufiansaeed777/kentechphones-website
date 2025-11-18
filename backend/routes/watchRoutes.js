// routes/watchRoutes.js
const express = require('express');
const router = express.Router();
const {
  getAllWatches,
  insertWatches,
  getWatchById,
  updateWatch,
  deleteWatch,
  getWatchRepairs,
} = require('../controllers/watchController');

router.get('/', getAllWatches);
router.post('/batchInsert', insertWatches);

// Place the repairs route before any parameterized routes
router.get('/repairs', getWatchRepairs);

router.get('/:id', getWatchById);
router.put('/:id', updateWatch);
router.delete('/:id', deleteWatch);

module.exports = router;
