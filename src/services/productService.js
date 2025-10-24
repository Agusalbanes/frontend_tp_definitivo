// services/productService.js
import axios from 'axios';
import { API_CONFIG, buildApiUrl } from '../config/api';

const api = axios.create({
    baseURL: API_CONFIG.BASE_URL,
    timeout: 5000,
});

console.log('🔗 Conectando a:', API_CONFIG.BASE_URL);

export const productService = {
    getProducts: async () => {
        try {
            console.log(`📤 GET ${buildApiUrl(API_CONFIG.PRODUCT.GET_ALL)}`);
            const response = await api.get(API_CONFIG.PRODUCT.GET_ALL);
            console.log('✅ Productos cargados:', response.data);
            return response.data;
        } catch  {
            console.warn('🔄 Backend no disponible, usando datos de ejemplo');
            return getExampleProducts();
        }
    },

    getProduct: async (id) => {
        try {
            const response = await api.get(`${API_CONFIG.PRODUCT.FIND_BY_ID}/${id}`);
            return response.data;
        } catch  {
            console.warn(`🔄 Producto ${id} desde datos de ejemplo`);
            const product = getExampleProducts().find(p => p.id === parseInt(id));
            if (!product) throw new Error('Producto no encontrado');
            return product;
        }
    },

    getCategories: async () => {
        try {
            const response = await api.get(API_CONFIG.CATEGORY.GET_ALL);
            return response.data;
        } catch  {
            console.warn('🔄 Categorías desde datos de ejemplo');
            return ['electronics', 'clothing', 'home', 'sports'];
        }
    },

    searchProducts: async (query) => {
        try {
            const response = await api.get(`${API_CONFIG.PRODUCT.FIND_BY_NAME}/${query}`);
            return response.data;
        } catch  {
            console.warn('🔄 Búsqueda local');
            const products = getExampleProducts();
            return products.filter(p => 
                p.name.toLowerCase().includes(query.toLowerCase()) ||
                p.description.toLowerCase().includes(query.toLowerCase())
            );
        }
    },

    // Métodos adicionales para admin
    createProduct: async (productData) => {
        try {
            const response = await api.post(API_CONFIG.PRODUCT.CREATE, productData);
            return response.data;
        } catch {
            throw new Error('Error creando producto');
        }
    },

    updateProduct: async (id, productData) => {
        try {
            const response = await api.put(`${API_CONFIG.PRODUCT.UPDATE}/${id}`, productData);
            return response.data;
        } catch  {
            throw new Error('Error actualizando producto');
        }
    },

    deleteProduct: async (id) => {
        try {
            const response = await api.delete(`${API_CONFIG.PRODUCT.DELETE}/${id}`);
            return response.data;
        } catch  {
            throw new Error('Error eliminando producto');
        }
    }
};

function getExampleProducts() {
    return [
        {
            id: 1,
            name: 'iPhone 14 Pro',
            description: 'El último smartphone de Apple con Dynamic Island.',
            price: 999.99,
            image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=300',
            category: 'electronics',
            rating: 4.8,
            reviewCount: 215,
            inStock: true
        },
        {
            id: 2,
            name: 'Samsung Galaxy S23',
            description: 'Potente Android con Snapdragon 8 Gen 2.',
            price: 849.99,
            image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300',
            category: 'electronics',
            rating: 4.6,
            reviewCount: 189,
            inStock: true
        },
        {
            id: 3,
            name: 'MacBook Air M2',
            description: 'Laptop ultradelgada con chip M2.',
            price: 1199.99,
            image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=300',
            category: 'electronics',
            rating: 4.9,
            reviewCount: 342,
            inStock: true
        }
    ];
}