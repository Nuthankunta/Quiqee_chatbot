import { useState } from 'react';

export default function Login({ onLogin }) {
  const [name, setName] = useState('');

  return (
    <div className="app-wrapper">
      <div className="login-card">
        <h1>🚀 Welcome to Chatbot AI</h1>
        <input
          className="input-field"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="👤 Your display name"
          required
        />
        <button
          className="button"
          onClick={() => onLogin({ name: name.trim() })}
          disabled={!name.trim()}
        >
          💬 Start Chatting
        </button>
        <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: '#64748B', textAlign: 'center' }}>
          🤖 Powered by Ollama Llama3 - Make sure Ollama is running locally
        </p>
      </div>
    </div>
  );
}
