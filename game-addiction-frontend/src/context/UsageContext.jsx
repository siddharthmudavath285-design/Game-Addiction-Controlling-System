import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

const UsageContext = createContext();

export const UsageProvider = ({ children }) => {
  const { user } = useAuth();
  const [logs, setLogs] = useState([]);
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    if (user) {
      fetchLogs();
      requestNotificationPermission();
    } else {
      setLogs([]);
    }
  }, [user]);

  const requestNotificationPermission = async () => {
    if ('Notification' in window && Notification.permission !== 'granted') {
      try {
        await Notification.requestPermission();
      } catch (err) {
        console.log('Notification permission error', err);
      }
    }
  };

  const showBrowserNotification = (title, body) => {
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification(title, { body });
    }
  };

  const fetchLogs = async () => {
    try {
      const res = await fetch(`http://localhost:5000/api/usage/${user.id}`);
      if (res.ok) {
        const data = await res.json();
        setLogs(data);
        checkAlerts(data);
      }
    } catch (err) {
      const localLogs = JSON.parse(localStorage.getItem('usageLogs') || '[]');
      setLogs(localLogs);
      checkAlerts(localLogs);
    }
  };

  const addLog = async (gameName, durationHours) => {
    const newLog = {
      userId: user.id,
      gameName,
      durationHours: Number(durationHours),
      date: new Date().toISOString().split('T')[0]
    };
    
    try {
      const res = await fetch('http://localhost:5000/api/usage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newLog)
      });
      if (res.ok) fetchLogs();
    } catch (err) {
      const localLogs = JSON.parse(localStorage.getItem('usageLogs') || '[]');
      localLogs.push({ ...newLog, id: Date.now().toString() });
      localStorage.setItem('usageLogs', JSON.stringify(localLogs));
      setLogs(localLogs);
      checkAlerts(localLogs);
    }
  };

  const checkAlerts = (currentLogs) => {
    const dailyTotals = {};
    currentLogs.forEach(log => {
      dailyTotals[log.date] = (dailyTotals[log.date] || 0) + log.durationHours;
    });

    const today = new Date().toISOString().split('T')[0];
    const todayTotal = dailyTotals[today] || 0;

    const newAlerts = [];

    // Rule 1 & 2
    if (todayTotal > 5) {
      newAlerts.push({ type: 'danger', message: 'High Risk Alert: Exceeded 5 hours of gaming today.' });
      showBrowserNotification('High Risk!', 'Exceeded 5 hours of gaming today.');
    } else if (todayTotal > 3) {
      newAlerts.push({ type: 'warning', message: 'Warning: More than 3 hours of gaming today. Take a break.' });
      showBrowserNotification('Warning', 'More than 3 hours of gaming today.');
    }

    // Rule 3: Increase for 3 consecutive days
    const sortedDates = Object.keys(dailyTotals).sort((a,b) => new Date(b) - new Date(a));
    if (sortedDates.length >= 3) {
      const d1 = dailyTotals[sortedDates[0]]; // latest
      const d2 = dailyTotals[sortedDates[1]];
      const d3 = dailyTotals[sortedDates[2]];
      if (d1 > d2 && d2 > d3) {
        newAlerts.push({ type: 'danger', message: 'Addiction Detected: Usage has increased for 3 consecutive days.' });
        showBrowserNotification('Addiction Detected', 'Usage increased for 3 consecutive days.');
      }
    }

    setAlerts(newAlerts);
  };

  return (
    <UsageContext.Provider value={{ logs, alerts, addLog }}>
      {children}
    </UsageContext.Provider>
  );
};

export const useUsage = () => useContext(UsageContext);
