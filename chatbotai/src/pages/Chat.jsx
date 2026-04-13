import { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header.jsx';
import MessageBubble from '../components/MessageBubble.jsx';
import InputBar from '../components/InputBar.jsx';
import MicButton from '../components/MicButton.jsx';
import TypingIndicator from '../components/TypingIndicator.jsx';
import { sendMessage } from '../utils/api.js';

export default function Chat({ session, onLogout }) {
  const navigate = useNavigate();
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const chatListRef = useRef(null);

  useEffect(() => {
    if (!session?.name) {
      navigate('/');
    }
  }, [session, navigate]);

  useEffect(() => {
    if (chatListRef.current) {
      chatListRef.current.scrollTop = chatListRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!draft.trim() || !session) return;

    const userMessage = { role: 'user', content: draft.trim(), timestamp: new Date() };
    const nextMessages = [...messages, userMessage];
    setMessages(nextMessages);
    setDraft('');
    setLoading(true);
    setError('');

    try {
      const assistantText = await sendMessage({ messages: nextMessages });
      setMessages((prev) => [...prev, { role: 'assistant', content: assistantText, timestamp: new Date() }]);
    } catch (err) {
      setError(err.message || 'Failed to send message.');
    } finally {
      setLoading(false);
    }
  };

  const handleRecord = () => {
    alert('Mic button is a stub; speech input is not implemented in this demo.');
  };

  return (
    <div className="app-wrapper">
      <div className="chat-card">
        <Header userName={session?.name ?? 'guest'} onLogout={onLogout} />
        <div className="chat-list" ref={chatListRef}>
          {messages.length === 0 ? (
            <p style={{ color: '#64748B' }}>Start chatting with the assistant by sending a message.</p>
          ) : (
            messages.map((m, idx) => <MessageBubble key={idx} role={m.role} text={m.content} timestamp={m.timestamp} />)
          )}
          {loading && <TypingIndicator />}
        </div>

        {error && <p style={{ color: '#dc2626' }}>{error}</p>}

        <div className="input-row">
          <MicButton onRecord={handleRecord} disabled={loading} />
          <InputBar value={draft} onChange={setDraft} onSubmit={handleSend} disabled={loading} />
        </div>
      </div>
    </div>
  );
}
