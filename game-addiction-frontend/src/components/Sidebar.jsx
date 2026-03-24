import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Shield, LogOut, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

function Sidebar() {
  const { user, logout } = useAuth();

  return (
    <div style={{
      width: '250px',
      background: 'var(--card-bg)',
      borderRight: '1px solid var(--border)',
      display: 'flex',
      flexDirection: 'column',
      padding: '1.5rem'
    }}>
      <div style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <Shield size={32} color="var(--primary)" />
        <h2 style={{ fontSize: '1.25rem', marginBottom: 0 }}>GAController</h2>
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <NavLink to="/dashboard" style={({ isActive }) => ({
          display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem',
          borderRadius: '8px', textDecoration: 'none',
          background: isActive ? 'rgba(14, 165, 233, 0.1)' : 'transparent',
          color: isActive ? 'var(--primary)' : 'var(--text-muted)'
        })}>
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </NavLink>

        <NavLink to="/parental-control" style={({ isActive }) => ({
          display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem',
          borderRadius: '8px', textDecoration: 'none',
          background: isActive ? 'rgba(14, 165, 233, 0.1)' : 'transparent',
          color: isActive ? 'var(--primary)' : 'var(--text-muted)'
        })}>
          <Shield size={20} />
          <span>Parental Control</span>
        </NavLink>
      </div>

      <div style={{ marginTop: 'auto', borderTop: '1px solid var(--border)', paddingTop: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
          <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <User size={20} color="white" />
          </div>
          <div>
            <div style={{ fontWeight: 600 }}>{user?.name}</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{user?.email}</div>
          </div>
        </div>
        <button className="btn" style={{ width: '100%', background: 'transparent', color: 'var(--danger)', border: '1px solid var(--danger)' }} onClick={logout}>
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </div>
  );
}

export default Sidebar;
