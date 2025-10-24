// context/AuthProvider.jsx
import React, { useState, useEffect } from 'react';
import AuthContext from './AuthContext';
import { authService } from '../services/authService';

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        checkAuth();
    }, []);

    const checkAuth = async () => {
        try {
            const token = localStorage.getItem('token');
            if (token) {
                const userData = await authService.getProfile();
                setUser(userData);
            }
        } catch  {
            authService.logout();
            setUser(null);
        }
    };

    const login = async (email, password) => {
        try {
            setLoading(true);
            const response = await authService.login(email, password);

            localStorage.setItem('token', response.token);
            setUser(response.user);

            return { success: true, message: response.message, user: response.user };

        } catch (error) {
            const message = error.response?.data?.message || error.message;
            return { success: false, message };
        } finally {
            setLoading(false);
        }
    };

    const register = async (userData) => {
        try {
            setLoading(true);
            const response = await authService.register(userData);

            // Si hay token, hacer login automático
            if (response.token) {
                localStorage.setItem('token', response.token);

                if (response.user) {
                    setUser(response.user);
                } else {
                    const userProfile = await authService.getProfile();
                    setUser(userProfile);
                }

                return { success: true, message: response.message, user: response.user };
            } else {
                return { success: true, message: response.message, needsLogin: true };
            }

        } catch (error) {
            const message = error.response?.data?.message || error.message;
            return { success: false, message };
        } finally {
            setLoading(false);
        }
    };

    const logout = () => {
        authService.logout();
        setUser(null);
    };

    const value = {
        user,
        login,
        register,
        logout,
        loading,
        isAuthenticated: !!user
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};