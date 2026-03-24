require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Mock Data
const { users, usageLogs } = require('./data/mockDB');

// Auth Routes (Mock)
app.post('/api/auth/login', (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ error: 'Email required' });
  
  let user = users.find(u => u.email === email);
  if (!user) {
    // Auto register for prototype demo purposes
    user = { id: Date.now().toString(), email, name: email.split('@')[0] };
    users.push(user);
  }
  res.json({ token: 'mock-jwt-token', user });
});

// Usage Routes
app.get('/api/usage/:userId', (req, res) => {
  const { userId } = req.params;
  const logs = usageLogs.filter(log => log.userId === userId);
  res.json(logs);
});

app.post('/api/usage', (req, res) => {
  const { userId, gameName, durationHours, date } = req.body;
  if (!userId || !gameName || durationHours === undefined || !date) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  const newLog = { 
    id: Date.now().toString(), 
    userId, 
    gameName, 
    durationHours: Number(durationHours), 
    date 
  };
  usageLogs.push(newLog);
  res.json(newLog);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
