import React from 'react';

export default function TypingIndicator() {
  return (
    <div className="message-bubble message-assistant">
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <span style={{ fontSize: '1.2rem', flexShrink: 0 }}>🤖</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
          <span>Typing</span>
          <div className="typing-dots">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </div>
    </div>
  );
}