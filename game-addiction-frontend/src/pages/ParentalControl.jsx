import React, { useState } from 'react';
import { ShieldAlert, CheckCircle, Lock } from 'lucide-react';

function ParentalControl() {
  const [limit, setLimit] = useState(3);
  const [saved, setSaved] = useState(false);
  const [blockedApps, setBlockedApps] = useState(['Valorant', 'League of Legends']);
  const [newApp, setNewApp] = useState('');

  const handleSave = () => {
    localStorage.setItem('dailyLimit', limit);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleAddApp = (e) => {
    e.preventDefault();
    if (newApp && !blockedApps.includes(newApp)) {
      setBlockedApps([...blockedApps, newApp]);
      setNewApp('');
    }
  };

  const removeApp = (app) => {
    setBlockedApps(blockedApps.filter(a => a !== app));
  };

  return (
    <div>
      <h1 style={{ marginBottom: '2rem' }}>Parental Control</h1>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) 2fr', gap: '1.5rem' }}>
        <div className="glass-card">
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Lock size={20} color="var(--primary)" /> Time Restrictions
          </h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
            Set a strict daily hour limit. If exceeded, simulated app blocking will activate.
          </p>

          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Daily Limit (Hours)</label>
          <input 
            type="number" 
            className="input-field" 
            value={limit}
            onChange={(e) => setLimit(e.target.value)}
          />

          <button className="btn btn-primary" style={{ width: '100%' }} onClick={handleSave}>
            Save Settings
          </button>

          {saved && (
            <div style={{ marginTop: '1rem', color: 'var(--secondary)', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem' }}>
              <CheckCircle size={16} /> Saved successfully!
            </div>
          )}
        </div>

        <div className="glass-card">
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
            <ShieldAlert size={20} color="var(--danger)" /> Blocked App Simulator
          </h3>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
            {blockedApps.map(app => (
              <div key={app} style={{ 
                background: 'rgba(239, 68, 68, 0.1)', 
                color: '#fca5a5',
                border: '1px solid var(--danger)',
                padding: '0.5rem 1rem',
                borderRadius: '8px',
                display: 'flex', alignItems: 'center', gap: '0.5rem'
              }}>
                {app}
                <button 
                  onClick={() => removeApp(app)}
                  style={{ background: 'transparent', border: 'none', color: '#fca5a5', cursor: 'pointer', fontSize: '1.2rem', lineHeight: 1 }}
                >×</button>
              </div>
            ))}
          </div>

          <form onSubmit={handleAddApp} style={{ display: 'flex', gap: '0.5rem' }}>
            <input 
              className="input-field" 
              style={{ marginBottom: 0 }}
              placeholder="Add game to blocklist..."
              value={newApp}
              onChange={(e) => setNewApp(e.target.value)}
            />
            <button type="submit" className="btn btn-secondary" style={{ whiteSpace: 'nowrap' }}>Add to Blocklist</button>
          </form>

          <div style={{ marginTop: '2rem', padding: '1rem', background: '#0F172A', borderRadius: '8px', border: '1px dashed var(--border)' }}>
            <h4 style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Simulation Overview</h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              In a native mobile application environment (e.g., React Native), the system would use native APIs connecting to this blocklist when the timer expires. For this web prototype, we visualize those settings here.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ParentalControl;
