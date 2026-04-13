import React from 'react';

export default function Header({ userName, onLogout }) {
  return (
    <div className="header">
      <h2>🤖 Chatbot AI</h2>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <span style={{ color: '#e0e7ff', fontSize: '0.9rem' }}>
          👤 Signed in as <strong>{userName}</strong>
        </span>
        <button className="button" onClick={onLogout} style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
          🚪 Log out
        </button>
      </div>
    </div>
  );
}
