import { Routes, Route, useNavigate } from 'react-router-dom';
import Chat from './pages/Chat.jsx';
import Login from './pages/Login.jsx';

function App() {
  const navigate = useNavigate();
  const storedSession = JSON.parse(localStorage.getItem('chatbotSession') || 'null');

  const handleLogin = ({ name }) => {
    localStorage.setItem('chatbotSession', JSON.stringify({ name }));
    navigate('/chat');
  };

  const handleLogout = () => {
    localStorage.removeItem('chatbotSession');
    navigate('/');
  };

  return (
    <Routes>
      <Route path="/" element={<Login onLogin={handleLogin} />} />
      <Route
        path="/chat"
        element={
          <Chat
            session={storedSession}

            onLogout={handleLogout}
          />
        }
      />
    </Routes>
  );
}

export default App;
