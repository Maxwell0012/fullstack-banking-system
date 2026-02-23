import React, { createContext, useState, useContext } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    // 1. INITIALIZE: Check browser memory first when the app loads
    const [authData, setAuthData] = useState(() => {
        const savedData = localStorage.getItem('jlm_auth');
        return savedData ? JSON.parse(savedData) : null;
    });

    const login = (userId, password) => {
        const token = btoa(`${userId}:${password}`);
        const data = { userId, token };
        
        // 2. SAVE: Put it in React state AND browser memory
        setAuthData(data);
        localStorage.setItem('jlm_auth', JSON.stringify(data));
    };

    const logout = () => {
        // 3. CLEAR: Remove it from React state AND browser memory
        setAuthData(null);
        localStorage.removeItem('jlm_auth');
    };

    return (
        <AuthContext.Provider value={{ authData, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);