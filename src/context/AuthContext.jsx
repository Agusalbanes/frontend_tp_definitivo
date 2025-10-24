// context/AuthContext.js
import { createContext } from 'react';

const AuthContext = createContext({
    user: null,
    login: () => { },
    register: () => { },
    logout: () => { },
    loading: false,
    error: '',
    success: '', // Nuevo
    clearError: () => { },
    clearSuccess: () => { },
    clearAllMessages: () => { },
    isAuthenticated: false
});

export default AuthContext;