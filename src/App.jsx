import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from "./components/layout/Layout";
import Home from "./pages/Home";
import { UsersPage, ProductsPage, CategoriesPage } from "./components/entities";
/* import "./styles/globals.css"; */
import "./styles/components.css";

const App = () => {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [globalSearchTerm, setGlobalSearchTerm] = useState('');

  // Función para agregar productos al carrito
  const addToCart = (product, quantity = 1) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id);
      
      if (existingItem) {
        return prevItems.map(item =>
          item.id === product.id 
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        return [...prevItems, { ...product, quantity }];
      }
    });
  };

  // Función para actualizar cantidad
  const updateCartQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
      return;
    }
    
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  // Función para eliminar producto del carrito
  const removeFromCart = (productId) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
  };

  // Función para vaciar carrito
  const clearCart = () => {
    setCartItems([]);
  };

  return(
    <BrowserRouter>
      <Layout 
        cartItems={cartItems}
        isCartOpen={isCartOpen}
        onCartToggle={() => setIsCartOpen(!isCartOpen)}
        onCloseCart={() => setIsCartOpen(false)}
        onUpdateCartQuantity={updateCartQuantity}
        onRemoveFromCart={removeFromCart}
        onSearch={setGlobalSearchTerm}
      >
        <Routes>
          <Route path="/" element={<Home onAddToCart={addToCart} />} />
          <Route path="/users" element={<UsersPage />} />
          <Route path="/products" element={
            <ProductsPage 
              onAddToCart={addToCart}
              searchTerm={globalSearchTerm}
            />
          } />
          <Route path="/categories" element={<CategoriesPage onAddToCart={addToCart} />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}

export default App;