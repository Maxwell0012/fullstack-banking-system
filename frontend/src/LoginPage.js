import React, { useState } from 'react'; // <-- The missing 'useState' is added here
import { useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';
import './AuthForm.css';

function LoginPage() {
    const [userId, setUserId] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch(`http://localhost:8080/api/accounts/${userId}`, {
                method: 'GET',
                headers: {
                    'Authorization': 'Basic ' + btoa(`${userId}:${password}`)
                }
            });

            if (!response.ok) {
                throw new Error('Login failed! Please check your User ID and password.');
            }

            login(userId, password);
            
            alert('Login successful!');
            navigate('/dashboard');

        } catch (error) {
            console.error('Login error:', error);
            alert(error.message);
        }
    };

    return (
        <div className="auth-container">
            <form className="auth-form" onSubmit={handleLogin}>
                <h2>Login to JLM Bank</h2>
                <input 
                    type="text" 
                    placeholder="User ID" 
                    value={userId}
                    onChange={(e) => setUserId(e.target.value)}
                    required 
                />
                <input 
                    type="password" 
                    placeholder="Password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required 
                />
                <button type="submit">Login</button>
            </form>
        </div>
    );
}

export default LoginPage;