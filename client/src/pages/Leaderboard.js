import React, { useState, useEffect } from 'react';
import { leaderboardAPI } from '../services/api';

const Leaderboard = () => {
  const [leaderboard, setLeaderboard] = useState([]);
  const [userRank, setUserRank] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLeaderboardData();
  }, []);

  const fetchLeaderboardData = async () => {
    try {
      const [leaderboardResponse, rankResponse] = await Promise.all([
        leaderboardAPI.getLeaderboard(),
        leaderboardAPI.getUserRank()
      ]);
      
      setLeaderboard(leaderboardResponse.data.leaderboard);
      setUserRank(rankResponse.data);
    } catch (error) {
      console.error('Error fetching leaderboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getRankBadgeClass = (rank) => {
    if (rank === 1) return 'rank-1';
    if (rank === 2) return 'rank-2';
    if (rank === 3) return 'rank-3';
    return 'rank-other';
  };

  const getBadgeEmoji = (badge) => {
    switch (badge) {
      case 'Green Beginner': return '🌱';
      case 'Recycling Champion': return '♻️';
      case 'Eco Warrior': return '🌍';
      default: return '🌱';
    }
  };

  if (loading) {
    return <div className="loading">Loading leaderboard...</div>;
  }

  return (
    <div className="page-container">
      <h1 className="page-title">Community Leaderboard</h1>
      
      {userRank && (
        <div className="dashboard-card" style={{ marginBottom: '2rem', textAlign: 'center' }}>
          <h3 className="card-title">Your Current Rank</h3>
          <div className="dashboard-grid">
            <div>
              <div className="card-value">#{userRank.rank}</div>
              <div className="card-unit">Rank</div>
            </div>
            <div>
              <div className="card-value">{userRank.ecoScore}</div>
              <div className="card-unit">Eco Score</div>
            </div>
          </div>
        </div>
      )}

      <div className="leaderboard-table">
        <table className="table">
          <thead>
            <tr>
              <th>Rank</th>
              <th>Name</th>
              <th>Badge</th>
              <th>Eco Score</th>
            </tr>
          </thead>
          <tbody>
            {leaderboard.map((user) => (
              <tr key={user.rank}>
                <td>
                  <span className={`rank-badge ${getRankBadgeClass(user.rank)}`}>
                    {user.rank}
                  </span>
                </td>
                <td>
                  <strong>{user.name}</strong>
                </td>
                <td>
                  <span style={{ marginRight: '0.5rem' }}>
                    {getBadgeEmoji(user.badge)}
                  </span>
                  {user.badge}
                </td>
                <td>
                  <strong>{user.ecoScore}</strong> points
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {leaderboard.length === 0 && (
        <div className="dashboard-card" style={{ textAlign: 'center' }}>
          <h3>No users on the leaderboard yet</h3>
          <p>Be the first to start tracking your waste and climb the ranks!</p>
        </div>
      )}

      <div className="dashboard-card" style={{ marginTop: '2rem' }}>
        <h3 className="card-title">🏆 How Eco Score Works</h3>
        <div style={{ textAlign: 'left', lineHeight: '1.8' }}>
          <p><strong>Lower total waste</strong> = Higher base score</p>
          <p><strong>Higher recycling rate</strong> = Bonus points</p>
          <p><strong>Consistent daily logging</strong> = Consistency bonus</p>
          <p><strong>Badge levels:</strong></p>
          <ul style={{ marginLeft: '2rem', marginTop: '0.5rem' }}>
            <li>🌱 Green Beginner (0-49 points)</li>
            <li>♻️ Recycling Champion (50-79 points)</li>
            <li>🌍 Eco Warrior (80+ points)</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;