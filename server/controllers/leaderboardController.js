const { dbHelpers } = require('../config/database');

const getLeaderboard = async (req, res) => {
  try {
    const users = await dbHelpers.all(
      'SELECT id, name, eco_score, badge FROM users ORDER BY eco_score DESC LIMIT 50'
    );

    const leaderboard = users.map((user, index) => ({
      rank: index + 1,
      name: user.name,
      ecoScore: user.eco_score,
      badge: user.badge
    }));

    res.json({ leaderboard });
  } catch (error) {
    console.error('Get leaderboard error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

const getUserRank = async (req, res) => {
  try {
    const userId = req.user.userId;

    // Get user's current score
    const user = await dbHelpers.get(
      'SELECT eco_score FROM users WHERE id = ?',
      [userId]
    );

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Count users with higher scores
    const result = await dbHelpers.get(
      'SELECT COUNT(*) as count FROM users WHERE eco_score > ?',
      [user.eco_score]
    );

    const rank = (result.count || 0) + 1;

    res.json({ rank, ecoScore: user.eco_score });
  } catch (error) {
    console.error('Get user rank error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

module.exports = {
  getLeaderboard,
  getUserRank
};