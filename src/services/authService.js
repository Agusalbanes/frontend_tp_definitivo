// services/authService.js
import axios from 'axios';
import { API_CONFIG } from '../config/api';

const api = axios.create({
    baseURL: API_CONFIG.BASE_URL,
    timeout: 10000,
});

export const authService = {
    login: async (email, password) => {
        const response = await api.post(API_CONFIG.USER.LOGIN, { 
            email, 
            password 
        });
        return response.data;
    },

    register: async (userData) => {
        const registerData = {
            name: userData.name,
            lastName: userData.lastName,
            email: userData.email,
            age: userData.age,
            password: userData.password
        };
        
        const response = await api.post(API_CONFIG.USER.CREATE, registerData);
        return response.data;
    },

    getProfile: async () => {
        const token = localStorage.getItem('token');
        if (!token) throw new Error('No token found');
        
        const payload = JSON.parse(atob(token.split('.')[1]));
        return {
            id: payload.id || payload.userId,
            email: payload.email || payload.userEmail,
            name: payload.name,
            lastName: payload.lastName,
            role: payload.role || 'user'
        };
    },

    logout: () => {
        localStorage.removeItem('token');
    }
};