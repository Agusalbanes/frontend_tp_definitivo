import React from 'react';
import ProductCard from '../common/ProductCard';
import './../../styles/components.css';

const ProductGrid = ({ products, onAddToCart, showAdminInfo = false, statusMap = {} }) => {
    return (
        <div className="product-grid">
            {products.map(product => (
                <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={onAddToCart}
                    showAdminInfo={showAdminInfo}
                    statusMap={statusMap}
                />
            ))}
        </div>
    );
};

export default ProductGrid;