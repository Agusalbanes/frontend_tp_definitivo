import React, { useState, useEffect } from 'react';
import ProductGrid from '../components/product/ProductGrid';
import './../styles/components.css';

const Home = ({ onAddToCart }) => {
    const [featuredProducts, setFeaturedProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    // Cargar productos destacados de la API
    useEffect(() => {
        const fetchFeaturedProducts = async () => {
            try {
                const response = await fetch('http://localhost:3001/api/products');
                const products = await response.json();

                // Filtrar productos disponibles y destacados, o tomar los primeros 4
                const availableProducts = products.filter(product => {
                    const status = product.status?.toUpperCase().trim();
                    return (
                        status === "AVAILABLE" ||
                        status === "DISPONIBLE" ||
                        status === "ACTIVE" ||
                        status === "ACTIVO" ||
                        (product.stock > 0 && !status)
                    );
                });

                // Tomar productos destacados o los primeros 4 disponibles
                const featured = availableProducts
                    .filter(product => product.highlighted)
                    .slice(0, 4);

                // Si no hay suficientes destacados, completar con otros disponibles
                if (featured.length < 4) {
                    const additionalProducts = availableProducts
                        .filter(product => !product.highlighted)
                        .slice(0, 4 - featured.length);
                    setFeaturedProducts([...featured, ...additionalProducts]);
                } else {
                    setFeaturedProducts(featured);
                }

            } catch (error) {
                console.error('Error fetching featured products:', error);
                // En caso de error, usar productos de ejemplo
                setFeaturedProducts([
                    {
                        id: 1,
                        name: 'Laptop Gaming',
                        price: 1299.99,
                        image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=300&h=200&fit=crop',
                        status: "AVAILABLE",
                        stock: 10
                    },
                    {
                        id: 2,
                        name: 'Smartphone Pro',
                        price: 799.99,
                        image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300&h=200&fit=crop',
                        status: "AVAILABLE",
                        stock: 15
                    }
                ]);
            } finally {
                setLoading(false);
            }
        };

        fetchFeaturedProducts();
    }, []);

    if (loading) {
        return (
            <div className="home-page">
                <div className="loading-container">
                    <div className="loading"></div>
                    <p>Cargando productos destacados...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="home-page">
            <section className="hero">
                <div className="hero-content">
                    <h1>Bienvenido a MiTienda</h1>
                    <p>Los mejores productos al mejor precio</p>
                    <a href="/products" className="cta-button">Descubrir Productos</a>
                </div>
            </section>

            <section className="products-section">
                <h2 className="section-title">Productos Destacados</h2>
                <ProductGrid
                    products={featuredProducts}
                    onAddToCart={onAddToCart}
                    showAdminInfo={false} // No mostrar info admin en el home
                />
            </section>
        </div>
    );
};

export default Home;