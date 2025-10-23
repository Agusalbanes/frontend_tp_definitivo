import React from 'react';
import Header from '../common/Header';
import Footer from '../common/Footer';
import CartSidebar from '../cart/CartSidebar';
import './../../styles/components.css';

const Layout = ({
    children,
    cartItems,
    isCartOpen,
    onCartToggle,
    onCloseCart,
    onUpdateCartQuantity,
    onRemoveFromCart,
    onSearch  // ← Nueva prop
}) => {
    return (
        <div className="layout">
            <Header
                cartItemsCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
                onCartToggle={onCartToggle}
                onSearch={onSearch}  // ← Pasar al Header
            />
            <main className="main-content">
                {children}
            </main>
            <Footer />

            <CartSidebar
                isOpen={isCartOpen}
                onClose={onCloseCart}
                cartItems={cartItems}
                onUpdateQuantity={onUpdateCartQuantity}
                onRemoveItem={onRemoveFromCart}
            />
        </div>
    );
};

export default Layout;