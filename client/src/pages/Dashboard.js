import React, { useState, useEffect } from 'react';
import { wasteAPI } from '../services/api';

const Dashboard = ({ user }) => {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const response = await wasteAPI.getDashboard();
      setDashboardData(response.data);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading dashboard...</div>;
  }

  const { todayEntry, monthlyTotals, ecoScore, badge } = dashboardData || {};

  return (
    <div className="page-container">
      <h1 className="page-title">Dashboard</h1>
      
      <div className="dashboard-grid">
        <div className="dashboard-card">
          <h3 className="card-title">Today's Waste</h3>
          <div className="card-value">
            {todayEntry ? todayEntry.total_waste.toFixed(1) : '0.0'}
          </div>
          <div className="card-unit">kg</div>
        </div>

        <div className="dashboard-card">
          <h3 className="card-title">Monthly Total</h3>
          <div className="card-value">
            {monthlyTotals.totalWaste.toFixed(1)}
          </div>
          <div className="card-unit">kg</div>
        </div>

        <div className="dashboard-card">
          <h3 className="card-title">CO₂ Saved</h3>
          <div className="card-value">
            {monthlyTotals.co2Saved.toFixed(1)}
          </div>
          <div className="card-unit">kg</div>
        </div>

        <div className="dashboard-card">
          <h3 className="card-title">Landfill Reduced</h3>
          <div className="card-value">
            {monthlyTotals.landfillReduced.toFixed(1)}
          </div>
          <div className="card-unit">kg</div>
        </div>

        <div className="dashboard-card">
          <h3 className="card-title">Eco Score</h3>
          <div className="card-value">{ecoScore}</div>
          <div className="card-unit">points</div>
        </div>

        <div className="dashboard-card">
          <h3 className="card-title">Current Badge</h3>
          <div className="card-value" style={{ fontSize: '1.5rem' }}>
            {badge === 'Green Beginner' && '🌱'}
            {badge === 'Recycling Champion' && '♻️'}
            {badge === 'Eco Warrior' && '🌍'}
          </div>
          <div className="card-unit">{badge}</div>
        </div>
      </div>

      {!todayEntry && (
        <div className="dashboard-card" style={{ textAlign: 'center', marginTop: '2rem' }}>
          <h3>📝 Don't forget to log today's waste!</h3>
          <p style={{ marginTop: '1rem', color: '#666' }}>
            Track your daily waste to improve your eco score and help the environment.
          </p>
          <a href="/input" className="btn-primary" style={{ 
            display: 'inline-block', 
            marginTop: '1rem', 
            textDecoration: 'none',
            width: 'auto',
            padding: '0.8rem 2rem'
          }}>
            Add Today's Entry
          </a>
        </div>
      )}

      <div className="dashboard-card" style={{ marginTop: '2rem' }}>
        <h3 className="card-title">💡 Eco Tips</h3>
        <ul style={{ textAlign: 'left', lineHeight: '1.8' }}>
          <li>Separate wet and dry waste for better recycling</li>
          <li>Compost organic waste to reduce landfill burden</li>
          <li>Recycle paper, plastic, and metal items</li>
          <li>Reduce single-use items in your daily life</li>
        </ul>
      </div>
    </div>
  );
};

export default Dashboard;