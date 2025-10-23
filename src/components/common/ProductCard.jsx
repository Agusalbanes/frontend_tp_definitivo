import React from 'react';
import './../../styles/components.css';

const ProductCard = ({ product, onAddToCart, showAdminInfo = false, statusMap = {} }) => {
    const handleAddToCart = () => {
        if (onAddToCart && isProductAvailable(product)) {
            onAddToCart(product, 1);
        }
    };

    const handleImageError = (e) => {
        e.target.style.display = 'none';
        e.target.nextSibling.style.display = 'flex';
    };

    // Función mejorada para verificar disponibilidad
    const isProductAvailable = (product) => {
        const status = product.status?.toUpperCase().trim();
        const hasStock = (product.stock > 0);

        return (
            status === "AVAILABLE" ||
            status === "DISPONIBLE" ||
            status === "ACTIVE" ||
            status === "ACTIVO" ||
            (hasStock && !status) // Si tiene stock y no hay status
        );
    };

    const isAvailable = isProductAvailable(product);

    return (
        <div className="product-card">
            <div className="product-image">
                <img
                    src={product.image}
                    alt={product.name}
                    onError={handleImageError}
                />
                <div className="image-placeholder">
                    <span>📷</span>
                    <p>Imagen no disponible</p>
                </div>
                {product.highlighted && (
                    <div className="product-badge highlighted-badge">⭐ Destacado</div>
                )}
                {!isAvailable && (
                    <div className="product-badge unavailable-badge">No Disponible</div>
                )}
            </div>

            <div className="product-info">
                <h3 className="product-name">{product.name}</h3>
                <p className="product-price">${product.price}</p>

                {/* Solo mostrar descripción si es corta, para no ocupar mucho espacio */}
                {product.description && product.description.length < 100 && (
                    <p className="product-description-short">{product.description}</p>
                )}

                {/* Información admin SOLO si showAdminInfo es true */}
                {showAdminInfo && (
                    <div className="admin-info">
                        <div className="product-details">
                            <span className={`status ${product.status?.toLowerCase().replace(' ', '-')}`}>
                                {statusMap[product.status] || product.status || "Sin estado"}
                            </span>
                            <span className="stock">Stock: {product.stock || 0}</span>
                            {product.category && (
                                <span className="category">Categoría: {product.category}</span>
                            )}
                        </div>
                        {product.description && product.description.length >= 100 && (
                            <p className="product-description">{product.description}</p>
                        )}
                    </div>
                )}

                <button
                    className={`add-to-cart-btn ${!isAvailable ? 'disabled' : ''}`}
                    onClick={handleAddToCart}
                    disabled={!isAvailable}
                >
                    {isAvailable ? 'Agregar al Carrito' : 'No Disponible'}
                </button>
            </div>
        </div>
    );
};

export default ProductCard;