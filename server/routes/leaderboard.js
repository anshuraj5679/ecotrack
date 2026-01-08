const express = require('express');
const { getLeaderboard, getUserRank } = require('../controllers/leaderboardController');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

router.get('/', authenticateToken, getLeaderboard);
router.get('/rank', authenticateToken, getUserRank);

module.exports = router;