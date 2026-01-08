const { dbHelpers } = require('../config/database');

const addWasteEntry = async (req, res) => {
  try {
    const { date, wetWaste, dryWaste, recyclableWaste } = req.body;
    const userId = req.user.userId;

    // Check if entry already exists for this date
    const existingEntry = await dbHelpers.get(
      'SELECT * FROM waste_entries WHERE user_id = ? AND date = ?',
      [userId, date]
    );

    if (existingEntry) {
      return res.status(400).json({ error: 'Entry already exists for this date' });
    }

    const totalWaste = parseFloat(wetWaste) + parseFloat(dryWaste) + parseFloat(recyclableWaste);
    const co2Saved = parseFloat(recyclableWaste) * 0.5;
    const landfillReduced = parseFloat(recyclableWaste) * 0.8;

    // Insert waste entry
    const result = await dbHelpers.run(
      `INSERT INTO waste_entries 
       (user_id, date, wet_waste, dry_waste, recyclable_waste, total_waste, co2_saved, landfill_reduced) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [userId, date, parseFloat(wetWaste), parseFloat(dryWaste), parseFloat(recyclableWaste), totalWaste, co2Saved, landfillReduced]
    );

    // Get the created entry
    const wasteEntry = await dbHelpers.get(
      'SELECT * FROM waste_entries WHERE id = ?',
      [result.id]
    );

    // Update user's eco score
    await updateEcoScore(userId);

    res.status(201).json({
      message: 'Waste entry added successfully',
      entry: wasteEntry
    });
  } catch (error) {
    console.error('Add waste entry error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

const getUserWasteEntries = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { month, year } = req.query;

    let sql = 'SELECT * FROM waste_entries WHERE user_id = ?';
    let params = [userId];

    if (month && year) {
      sql += ' AND strftime("%m", date) = ? AND strftime("%Y", date) = ?';
      params.push(month.padStart(2, '0'), year);
    }

    sql += ' ORDER BY date DESC';

    const entries = await dbHelpers.all(sql, params);

    res.json({ entries });
  } catch (error) {
    console.error('Get waste entries error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

const getDashboardData = async (req, res) => {
  try {
    const userId = req.user.userId;
    const today = new Date().toISOString().split('T')[0];
    const currentMonth = new Date().getMonth() + 1;
    const currentYear = new Date().getFullYear();

    // Get today's entry
    const todayEntry = await dbHelpers.get(
      'SELECT * FROM waste_entries WHERE user_id = ? AND date = ?',
      [userId, today]
    );

    // Get current month entries
    const monthEntries = await dbHelpers.all(
      `SELECT * FROM waste_entries 
       WHERE user_id = ? 
       AND strftime("%m", date) = ? 
       AND strftime("%Y", date) = ?`,
      [userId, currentMonth.toString().padStart(2, '0'), currentYear.toString()]
    );

    // Calculate monthly totals
    const monthlyTotals = monthEntries.reduce((acc, entry) => ({
      totalWaste: acc.totalWaste + entry.total_waste,
      co2Saved: acc.co2Saved + entry.co2_saved,
      landfillReduced: acc.landfillReduced + entry.landfill_reduced,
      recyclableWaste: acc.recyclableWaste + entry.recyclable_waste
    }), { totalWaste: 0, co2Saved: 0, landfillReduced: 0, recyclableWaste: 0 });

    // Get user info
    const user = await dbHelpers.get(
      'SELECT eco_score, badge FROM users WHERE id = ?',
      [userId]
    );

    res.json({
      todayEntry,
      monthlyTotals,
      ecoScore: user?.eco_score || 0,
      badge: user?.badge || 'Green Beginner'
    });
  } catch (error) {
    console.error('Get dashboard data error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

const updateEcoScore = async (userId) => {
  try {
    // Get all user entries
    const entries = await dbHelpers.all(
      'SELECT * FROM waste_entries WHERE user_id = ?',
      [userId]
    );

    if (!entries || entries.length === 0) return;

    // Calculate eco score
    const totalEntries = entries.length;
    const totalWaste = entries.reduce((sum, entry) => sum + entry.total_waste, 0);
    const totalRecyclable = entries.reduce((sum, entry) => sum + entry.recyclable_waste, 0);
    
    const avgWaste = totalWaste / totalEntries;
    const recyclingRate = totalRecyclable / totalWaste;
    
    // Score calculation (lower waste = higher score, higher recycling = bonus)
    let ecoScore = Math.max(0, 100 - avgWaste * 10);
    ecoScore += recyclingRate * 20; // Recycling bonus
    ecoScore += totalEntries * 2; // Consistency bonus
    ecoScore = Math.min(100, Math.round(ecoScore));

    // Determine badge
    let badge = 'Green Beginner';
    if (ecoScore >= 80) badge = 'Eco Warrior';
    else if (ecoScore >= 50) badge = 'Recycling Champion';

    // Update user
    await dbHelpers.run(
      'UPDATE users SET eco_score = ?, badge = ? WHERE id = ?',
      [ecoScore, badge, userId]
    );
  } catch (error) {
    console.error('Error updating eco score:', error);
  }
};

module.exports = {
  addWasteEntry,
  getUserWasteEntries,
  getDashboardData
};