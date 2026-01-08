import React, { useState, useEffect } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line, Pie, Bar } from 'react-chartjs-2';
import { wasteAPI } from '../services/api';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

const Analytics = () => {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());

  useEffect(() => {
    fetchAnalyticsData();
  }, [selectedMonth, selectedYear]);

  const fetchAnalyticsData = async () => {
    try {
      const response = await wasteAPI.getEntries({
        month: selectedMonth,
        year: selectedYear
      });
      setEntries(response.data.entries);
    } catch (error) {
      console.error('Error fetching analytics data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading analytics...</div>;
  }

  // Prepare data for charts
  const sortedEntries = entries.sort((a, b) => new Date(a.date) - new Date(b.date));
  
  // Line chart data - Daily waste trend
  const lineChartData = {
    labels: sortedEntries.map(entry => new Date(entry.date).getDate()),
    datasets: [
      {
        label: 'Total Waste (kg)',
        data: sortedEntries.map(entry => entry.total_waste),
        borderColor: '#4CAF50',
        backgroundColor: 'rgba(76, 175, 80, 0.1)',
        tension: 0.4,
      },
      {
        label: 'Recyclable Waste (kg)',
        data: sortedEntries.map(entry => entry.recyclable_waste),
        borderColor: '#2196F3',
        backgroundColor: 'rgba(33, 150, 243, 0.1)',
        tension: 0.4,
      }
    ],
  };

  // Pie chart data - Waste type distribution
  const totalWetWaste = entries.reduce((sum, entry) => sum + entry.wet_waste, 0);
  const totalDryWaste = entries.reduce((sum, entry) => sum + entry.dry_waste, 0);
  const totalRecyclableWaste = entries.reduce((sum, entry) => sum + entry.recyclable_waste, 0);

  const pieChartData = {
    labels: ['Wet Waste', 'Dry Waste', 'Recyclable Waste'],
    datasets: [
      {
        data: [totalWetWaste, totalDryWaste, totalRecyclableWaste],
        backgroundColor: ['#FF6384', '#36A2EB', '#4CAF50'],
        hoverBackgroundColor: ['#FF6384', '#36A2EB', '#4CAF50'],
      },
    ],
  };

  // Bar chart data - Weekly comparison
  const weeklyData = {};
  entries.forEach(entry => {
    const week = Math.ceil(new Date(entry.date).getDate() / 7);
    if (!weeklyData[week]) {
      weeklyData[week] = { total: 0, recyclable: 0 };
    }
    weeklyData[week].total += entry.total_waste;
    weeklyData[week].recyclable += entry.recyclable_waste;
  });

  const barChartData = {
    labels: Object.keys(weeklyData).map(week => `Week ${week}`),
    datasets: [
      {
        label: 'Total Waste (kg)',
        data: Object.values(weeklyData).map(data => data.total),
        backgroundColor: '#FF6384',
      },
      {
        label: 'Recyclable Waste (kg)',
        data: Object.values(weeklyData).map(data => data.recyclable),
        backgroundColor: '#4CAF50',
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
    },
  };

  return (
    <div className="page-container">
      <h1 className="page-title">Analytics</h1>
      
      <div className="dashboard-card" style={{ marginBottom: '2rem' }}>
        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Month</label>
            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(parseInt(e.target.value))}
              className="form-input"
            >
              {Array.from({ length: 12 }, (_, i) => (
                <option key={i + 1} value={i + 1}>
                  {new Date(2024, i).toLocaleString('default', { month: 'long' })}
                </option>
              ))}
            </select>
          </div>
          
          <div className="form-group">
            <label className="form-label">Year</label>
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(parseInt(e.target.value))}
              className="form-input"
            >
              <option value={2024}>2024</option>
              <option value={2025}>2025</option>
              <option value={2026}>2026</option>
            </select>
          </div>
        </div>
      </div>

      {entries.length === 0 ? (
        <div className="dashboard-card" style={{ textAlign: 'center' }}>
          <h3>No data available for the selected period</h3>
          <p>Start logging your waste entries to see analytics!</p>
        </div>
      ) : (
        <div className="analytics-container">
          <div className="chart-card">
            <h3 className="chart-title">Daily Waste Trend</h3>
            <Line data={lineChartData} options={chartOptions} />
          </div>

          <div className="chart-card">
            <h3 className="chart-title">Waste Type Distribution</h3>
            <Pie data={pieChartData} options={chartOptions} />
          </div>

          <div className="chart-card">
            <h3 className="chart-title">Weekly Comparison</h3>
            <Bar data={barChartData} options={chartOptions} />
          </div>

          <div className="dashboard-card">
            <h3 className="card-title">Monthly Summary</h3>
            <div className="dashboard-grid">
              <div>
                <div className="card-value">{entries.length}</div>
                <div className="card-unit">Days Logged</div>
              </div>
              <div>
                <div className="card-value">
                  {(totalWetWaste + totalDryWaste + totalRecyclableWaste).toFixed(1)}
                </div>
                <div className="card-unit">Total Waste (kg)</div>
              </div>
              <div>
                <div className="card-value">{totalRecyclableWaste.toFixed(1)}</div>
                <div className="card-unit">Recycled (kg)</div>
              </div>
              <div>
                <div className="card-value">
                  {((totalRecyclableWaste / (totalWetWaste + totalDryWaste + totalRecyclableWaste)) * 100 || 0).toFixed(1)}%
                </div>
                <div className="card-unit">Recycling Rate</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Analytics;