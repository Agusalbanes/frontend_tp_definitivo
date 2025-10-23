import React, { useState } from 'react';
import './../../styles/components.css';

const Header = ({ cartItemsCount, onCartToggle, onSearch }) => {
    const [searchTerm, setSearchTerm] = useState('');

    const handleSearch = (e) => {
        e.preventDefault();
        if (onSearch) {
            onSearch(searchTerm);
            // Redirigir a la página de productos si no estamos allí
            if (window.location.pathname !== '/products') {
                window.location.href = '/products';
            }
        }
    };

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
        // Búsqueda en tiempo real (opcional)
        if (onSearch && window.location.pathname === '/products') {
            onSearch(e.target.value);
        }
    };

    return (
        <header className="header">
            <div className="header-container">
                <div className="logo">
                    <h1>Mi<span>Tienda</span></h1>
                </div>

                <div className="search-bar">
                    <form onSubmit={handleSearch} className="search-form">
                        <input
                            type="text"
                            placeholder="Buscar productos..."
                            value={searchTerm}
                            onChange={handleSearchChange}
                            className="search-input"
                        />
                        <button type="submit" className="search-button">
                            🔍
                        </button>
                    </form>
                </div>

                <nav className="navigation">
                    <ul className="nav-list">
                        <li><a href="/">Inicio</a></li>
                        <li><a href="/products">Productos</a></li>
                        <li><a href="/categories">Categorías</a></li>
                    </ul>
                </nav>

                <div className="header-actions">
                    <button className="cart-button" onClick={onCartToggle}>
                        🛒 Carrito <span className="cart-count">({cartItemsCount})</span>
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;