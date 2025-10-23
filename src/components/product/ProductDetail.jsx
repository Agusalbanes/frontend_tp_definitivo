import React, { useState } from 'react';
import './../../styles/components.css';

const ProductDetail = ({ product, onAddToCart }) => {
    const [quantity, setQuantity] = useState(1);

    const handleQuantityChange = (change) => {
        const newQuantity = quantity + change;
        if (newQuantity >= 1 && newQuantity <= 10) {
            setQuantity(newQuantity);
        }
    };

    const handleAddToCart = () => {
        onAddToCart(product, quantity);
        setQuantity(1);
    };

    return (
        <div className="product-detail">
            <div className="product-detail-image">
                <img src={product.image} alt={product.name} />
            </div>
            <div className="product-detail-info">
                <h1 className="product-detail-name">{product.name}</h1>
                <p className="product-detail-price">${product.price}</p>
                <p className="product-detail-description">
                    {product.description || 'Descripción del producto no disponible.'}
                </p>
                
                <div className="quantity-selector">
                    <label>Cantidad:</label>
                    <div className="quantity-controls">
                        <button 
                            className="quantity-btn decrease"
                            onClick={() => handleQuantityChange(-1)}
                            disabled={quantity <= 1}
                        >
                            -
                        </button>
                        <span className="quantity-display">{quantity}</span>
                        <button 
                            className="quantity-btn increase"
                            onClick={() => handleQuantityChange(1)}
                            disabled={quantity >= 10}
                        >
                            +
                        </button>
                    </div>
                </div>

                <button 
                    className="add-to-cart-btn large"
                    onClick={handleAddToCart}
                >
                    Agregar al Carrito - ${(product.price * quantity).toFixed(2)}
                </button>

                <div className="product-features">
                    <h3>Características:</h3>
                    <ul>
                        <li>✅ Envío gratis</li>
                        <li>✅ Devolución en 30 días</li>
                        <li>✅ Garantía del fabricante</li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;