import React, { useState } from 'react';
import { useUsage } from '../context/UsageContext';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { AlertTriangle, Clock, Activity, Target } from 'lucide-react';

function Dashboard() {
  const { logs, alerts, addLog } = useUsage();
  const [gameName, setGameName] = useState('');
  const [duration, setDuration] = useState('');

  const handleAddLog = (e) => {
    e.preventDefault();
    if (gameName && duration) {
      addLog(gameName, duration);
      setGameName('');
      setDuration('');
    }
  };

  const today = new Date().toISOString().split('T')[0];
  const todaysLogs = logs.filter(l => l.date === today);
  const totalHoursToday = todaysLogs.reduce((sum, log) => sum + log.durationHours, 0);

  // Group by game for today
  const gameStats = {};
  todaysLogs.forEach(log => {
    gameStats[log.gameName] = (gameStats[log.gameName] || 0) + log.durationHours;
  });
  const mostUsedGame = Object.keys(gameStats).sort((a, b) => gameStats[b] - gameStats[a])[0] || 'None';

  // Group by date for chart
  const weeklyDataMap = {};
  for(let i=6; i>=0; i--) {
    const d = new Date(Date.now() - i * 86400000).toISOString().split('T')[0];
    weeklyDataMap[d] = 0;
  }
  logs.forEach(log => {
    if (weeklyDataMap[log.date] !== undefined) {
      weeklyDataMap[log.date] += log.durationHours;
    }
  });
  const chartData = Object.keys(weeklyDataMap).map(date => ({
    name: date.slice(5),
    hours: weeklyDataMap[date]
  }));

  return (
    <div>
      <h1 style={{ marginBottom: '2rem' }}>Dashboard</h1>

      {alerts.map((alert, idx) => (
        <div key={idx} className="glass-card" style={{ 
          marginBottom: '1.5rem', 
          borderColor: alert.type === 'danger' ? 'var(--danger)' : 'var(--warning)',
          background: alert.type === 'danger' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(245, 158, 11, 0.1)',
          display: 'flex', alignItems: 'center', gap: '1rem'
        }}>
          <AlertTriangle color={alert.type === 'danger' ? 'var(--danger)' : 'var(--warning)'} size={24} />
          <strong style={{ color: alert.type === 'danger' ? '#fca5a5' : '#fcd34d' }}>{alert.message}</strong>
        </div>
      ))}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'rgba(14, 165, 233, 0.1)', padding: '1rem', borderRadius: '12px' }}>
            <Clock size={32} color="var(--primary)" />
          </div>
          <div>
            <div style={{ color: 'var(--text-muted)' }}>Today's Usage</div>
            <div style={{ fontSize: '2rem', fontWeight: 600 }}>{totalHoursToday.toFixed(1)} <span style={{ fontSize: '1rem', color: 'var(--text-muted)', fontWeight: 400 }}>hrs</span></div>
          </div>
        </div>

        <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'rgba(16, 185, 129, 0.1)', padding: '1rem', borderRadius: '12px' }}>
            <Activity size={32} color="var(--secondary)" />
          </div>
          <div>
            <div style={{ color: 'var(--text-muted)' }}>Most Played Today</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 600, textTransform: 'capitalize' }}>{mostUsedGame}</div>
          </div>
        </div>

        <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'rgba(245, 158, 11, 0.1)', padding: '1rem', borderRadius: '12px' }}>
            <Target size={32} color="var(--warning)" />
          </div>
          <div>
            <div style={{ color: 'var(--text-muted)' }}>Addiction Status</div>
            <div style={{ fontSize: '1.25rem', fontWeight: 600, color: totalHoursToday > 5 ? 'var(--danger)' : totalHoursToday > 3 ? 'var(--warning)' : 'var(--secondary)' }}>
              {totalHoursToday > 5 ? 'High Risk' : totalHoursToday > 3 ? 'Warning' : 'Healthy'}
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '1.5rem' }}>
        <div className="glass-card" style={{ minHeight: '400px' }}>
          <h3 style={{ marginBottom: '1.5rem' }}>Weekly Overview</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis dataKey="name" stroke="var(--text-muted)" />
              <YAxis stroke="var(--text-muted)" />
              <Tooltip cursor={{ fill: 'rgba(255,255,255,0.05)' }} contentStyle={{ background: 'var(--card-bg)', border: '1px solid var(--border)', borderRadius: '8px' }} />
              <Bar dataKey="hours" fill="var(--primary)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="glass-card">
          <h3 style={{ marginBottom: '1.5rem' }}>Simulate Usage</h3>
          <p style={{ color: 'var(--text-muted)', marginBottom: '1rem', fontSize: '0.9rem' }}>
            Since browser cannot track external games, manually input game usage to test the detection system.
          </p>
          <form onSubmit={handleAddLog}>
            <input 
              className="input-field" 
              placeholder="Game Name (e.g. Valorant)" 
              value={gameName}
              onChange={e => setGameName(e.target.value)}
              required
            />
            <input 
              type="number"
              step="0.1"
              className="input-field" 
              placeholder="Duration in Hours" 
              value={duration}
              onChange={e => setDuration(e.target.value)}
              required
            />
            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
              Log Activity
            </button>
          </form>
          
          {totalHoursToday > 3 && (
            <div style={{ marginTop: '2rem' }}>
              <h4 style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Recommendations</h4>
              <ul style={{ paddingLeft: '1.2rem', color: 'var(--secondary)', fontSize: '0.9rem' }}>
                <li style={{ marginBottom: '0.5rem' }}>Take a 15-minute walk outside.</li>
                <li style={{ marginBottom: '0.5rem' }}>Drink a glass of water and rest your eyes.</li>
                <li style={{ marginBottom: '0.5rem' }}>Consider reading a book or studying.</li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
