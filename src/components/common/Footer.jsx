import React from 'react';
import './../../styles/components.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-section">
                    <h3>MiTienda</h3>
                    <p>Tu ecommerce de confianza</p>
                </div>
                <div className="footer-section">
                    <h4>Enlaces</h4>
                    <ul>
                        <li><a href="/">Inicio</a></li>
                        <li><a href="/products">Productos</a></li>
                        <li><a href="/contact">Contacto</a></li>
                    </ul>
                </div>
            </div>
        </footer>
    );
};

export default Footer;