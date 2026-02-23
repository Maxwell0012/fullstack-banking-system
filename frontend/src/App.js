import './App.css';
import { Routes, Route } from 'react-router-dom';
import HomePage from './HomePage';
import Account from './Account';
import LoginPage from './LoginPage';     // <-- NEW
import RegisterPage from './RegisterPage';
import Chatbot from './components/Chatbot'; // <-- NEW

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/dashboard" element={<Account />} />
        <Route path="/login" element={<LoginPage />} />         {/* <-- NEW */}
        <Route path="/register" element={<RegisterPage />} />   {/* <-- NEW */}
      </Routes>
       <Chatbot />
    </div>
  );
}

export default App;