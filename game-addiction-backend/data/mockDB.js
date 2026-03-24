// In-memory mock database for the prototype

const users = [
  { id: 'user1', email: 'test@example.com', name: 'Test User' }
];

const usageLogs = [
  // pre-populate some data for test@example.com
  { id: '1', userId: 'user1', gameName: 'Valorant', durationHours: 2, date: new Date(Date.now() - 86400000 * 2).toISOString().split('T')[0] },
  { id: '2', userId: 'user1', gameName: 'Genshin Impact', durationHours: 4, date: new Date(Date.now() - 86400000 * 1).toISOString().split('T')[0] }
];

module.exports = { users, usageLogs };
