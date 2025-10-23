import React from 'react';
import './../../styles/components.css';

const CartItem = ({ item, onUpdateQuantity, onRemove }) => {
    return (
        <div className="cart-item">
            <div className="cart-item-image">
                <img src={item.image} alt={item.name} />
            </div>
            <div className="cart-item-info">
                <h4 className="cart-item-name">{item.name}</h4>
                <p className="cart-item-price">${item.price}</p>
                <div className="cart-item-actions">
                    <div className="quantity-controls">
                        <button 
                            className="quantity-btn decrease"
                            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                        >
                            -
                        </button>
                        <span className="quantity-display">{item.quantity}</span>
                        <button 
                            className="quantity-btn increase"
                            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        >
                            +
                        </button>
                    </div>
                    <button 
                        className="remove-btn"
                        onClick={() => onRemove(item.id)}
                    >
                        Eliminar
                    </button>
                </div>
            </div>
            <div className="cart-item-total">
                <strong>${(item.price * item.quantity).toFixed(2)}</strong>
            </div>
        </div>
    );
};

export default CartItem;