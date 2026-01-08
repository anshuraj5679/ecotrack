const express = require('express');
const { addWasteEntry, getUserWasteEntries, getDashboardData } = require('../controllers/wasteController');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

router.post('/entry', authenticateToken, addWasteEntry);
router.get('/entries', authenticateToken, getUserWasteEntries);
router.get('/dashboard', authenticateToken, getDashboardData);

module.exports = router;