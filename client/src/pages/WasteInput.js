import React, { useState } from 'react';
import { wasteAPI } from '../services/api';
import Notification from '../components/Notification';

const WasteInput = () => {
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    wetWaste: '',
    dryWaste: '',
    recyclableWaste: ''
  });
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await wasteAPI.addEntry(formData);
      setNotification({
        message: 'Waste entry added successfully! 🎉',
        type: 'success'
      });
      
      // Reset form
      setFormData({
        date: new Date().toISOString().split('T')[0],
        wetWaste: '',
        dryWaste: '',
        recyclableWaste: ''
      });
    } catch (error) {
      setNotification({
        message: error.response?.data?.error || 'Failed to add entry',
        type: 'error'
      });
    } finally {
      setLoading(false);
    }
  };

  const totalWaste = (
    parseFloat(formData.wetWaste || 0) + 
    parseFloat(formData.dryWaste || 0) + 
    parseFloat(formData.recyclableWaste || 0)
  ).toFixed(1);

  const co2Saved = (parseFloat(formData.recyclableWaste || 0) * 0.5).toFixed(1);
  const landfillReduced = (parseFloat(formData.recyclableWaste || 0) * 0.8).toFixed(1);

  return (
    <div className="page-container">
      <h1 className="page-title">Add Waste Entry</h1>
      
      <form onSubmit={handleSubmit} className="waste-form">
        <div className="form-group">
          <label className="form-label">Date</label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className="form-input"
            max={new Date().toISOString().split('T')[0]}
            required
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Wet Waste (kg)</label>
            <input
              type="number"
              name="wetWaste"
              value={formData.wetWaste}
              onChange={handleChange}
              className="form-input"
              step="0.1"
              min="0"
              placeholder="0.0"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Dry Waste (kg)</label>
            <input
              type="number"
              name="dryWaste"
              value={formData.dryWaste}
              onChange={handleChange}
              className="form-input"
              step="0.1"
              min="0"
              placeholder="0.0"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Recyclable Waste (kg)</label>
            <input
              type="number"
              name="recyclableWaste"
              value={formData.recyclableWaste}
              onChange={handleChange}
              className="form-input"
              step="0.1"
              min="0"
              placeholder="0.0"
              required
            />
          </div>
        </div>

        <div className="dashboard-grid" style={{ marginTop: '2rem', marginBottom: '2rem' }}>
          <div className="dashboard-card">
            <h3 className="card-title">Total Waste</h3>
            <div className="card-value">{totalWaste}</div>
            <div className="card-unit">kg</div>
          </div>

          <div className="dashboard-card">
            <h3 className="card-title">CO₂ Saved</h3>
            <div className="card-value">{co2Saved}</div>
            <div className="card-unit">kg</div>
          </div>

          <div className="dashboard-card">
            <h3 className="card-title">Landfill Reduced</h3>
            <div className="card-value">{landfillReduced}</div>
            <div className="card-unit">kg</div>
          </div>
        </div>

        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? 'Adding Entry...' : 'Add Entry'}
        </button>
      </form>

      <div className="dashboard-card" style={{ marginTop: '2rem' }}>
        <h3 className="card-title">📋 Waste Categories Guide</h3>
        <div style={{ textAlign: 'left', lineHeight: '1.8' }}>
          <p><strong>Wet Waste:</strong> Food scraps, vegetable peels, leftover food</p>
          <p><strong>Dry Waste:</strong> Paper, cardboard, non-recyclable plastics</p>
          <p><strong>Recyclable Waste:</strong> Plastic bottles, metal cans, glass, newspapers</p>
        </div>
      </div>

      {notification && (
        <Notification
          message={notification.message}
          type={notification.type}
          onClose={() => setNotification(null)}
        />
      )}
    </div>
  );
};

export default WasteInput;