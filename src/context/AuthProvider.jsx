import { useState } from 'react';
import { AuthContext } from './AuthContext';

const STORAGE_KEY = 'auth_phone';
export function AuthProvider({ children }) {
    //read local
    const [phone, setPhone] = useState(() =>
        localStorage.getItem(STORAGE_KEY));

    const login = (phoneNumber) => {
        localStorage.setItem(STORAGE_KEY, phoneNumber);
        setPhone(phoneNumber);
    };
    const logout = () => {
        localStorage.removeItem(STORAGE_KEY);
        setPhone(null);
    };
    const value = { phone, isAuthenticated: Boolean(phone), login, logout };
    return <AuthContext.Provider value={value}>{children}
    </AuthContext.Provider>
}