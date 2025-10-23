import React from 'react';
import CartItem from './CartItem';
import './../../styles/components.css';

const CartSidebar = ({ isOpen, onClose, cartItems, onUpdateQuantity, onRemoveItem }) => {
    const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    return (
        <>
            <div className={`cart-overlay ${isOpen ? 'active' : ''}`} onClick={onClose}></div>
            <div className={`cart-sidebar ${isOpen ? 'open' : ''}`}>
                <div className="cart-header">
                    <h2>Tu Carrito ({cartItems.length})</h2>
                    <button className="close-cart" onClick={onClose}>×</button>
                </div>
                <div className="cart-content">
                    {cartItems.length === 0 ? (
                        <div className="cart-empty">
                            <div className="cart-empty-icon">🛒</div>
                            <h3>Tu carrito está vacío</h3>
                            <p>Agrega algunos productos para comenzar</p>
                            <button className="continue-shopping" onClick={onClose}>
                                Continuar Comprando
                            </button>
                        </div>
                    ) : (
                        <>
                            <div className="cart-items-list">
                                {cartItems.map(item => (
                                    <CartItem 
                                        key={item.id}
                                        item={item}
                                        onUpdateQuantity={onUpdateQuantity}
                                        onRemove={onRemoveItem}
                                    />
                                ))}
                            </div>
                            <div className="cart-total">
                                <h3>Total:</h3>
                                <div className="cart-total-amount">${total.toFixed(2)}</div>
                                <button className="checkout-btn">
                                    Finalizar Compra
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </>
    );
};

export default CartSidebar;