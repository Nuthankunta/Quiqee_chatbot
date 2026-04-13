import React, { useState } from 'react';

export default function MessageBubble({ role, text, timestamp }) {
  const [copied, setCopied] = useState(false);
  const className = role === 'user' ? 'message-bubble message-user' : 'message-bubble message-assistant';
  const icon = role === 'user' ? '👤' : '🤖';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className={className}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
        <span style={{ fontSize: '1.2rem', flexShrink: 0 }}>{icon}</span>
        <div style={{ flex: 1 }}>
          <div>{text}</div>
          {timestamp && (
            <div style={{
              fontSize: '0.75rem',
              opacity: 0.7,
              marginTop: '0.25rem',
              textAlign: role === 'user' ? 'right' : 'left'
            }}>
              {formatTime(timestamp)}
            </div>
          )}
        </div>
        {role === 'assistant' && (
          <button
            onClick={handleCopy}
            className="copy-button"
            title="Copy message"
            style={{
              background: 'none',
              border: 'none',
              color: 'inherit',
              cursor: 'pointer',
              fontSize: '0.9rem',
              opacity: 0.7,
              transition: 'opacity 0.2s',
              flexShrink: 0,
              marginLeft: '0.5rem'
            }}
            onMouseEnter={(e) => e.target.style.opacity = '1'}
            onMouseLeave={(e) => e.target.style.opacity = '0.7'}
          >
            {copied ? '✅' : '📋'}
          </button>
        )}
      </div>
    </div>
  );
}
