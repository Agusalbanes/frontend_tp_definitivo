import React from 'react';
import './../../styles/components.css';

const ProductFilters = ({
    categories,
    selectedCategory,
    onCategoryChange,
    priceRange,
    onPriceRangeChange,
    onClearFilters
}) => {
    return (
        <div className="product-filters">
            <h3>Filtros</h3>

            <div className="filter-section">
                <h4>Categorías</h4>
                <select
                    value={selectedCategory}
                    onChange={(e) => onCategoryChange(e.target.value)}
                    className="filter-select"
                >
                    <option value="">Todas las categorías</option>
                    {categories.map(category => (
                        <option key={category.id} value={category.id}>
                            {category.name}
                        </option>
                    ))}
                </select>
            </div>

            <div className="filter-section">
                <h4>Precio</h4>
                <div className="price-range">
                    <input
                        type="range"
                        min="0"
                        max="1000"
                        value={priceRange}
                        onChange={(e) => onPriceRangeChange(Number(e.target.value))}
                        className="price-slider"
                    />
                    <span>Hasta ${priceRange}</span>
                </div>
            </div>

            <button className="clear-filters" onClick={onClearFilters}>
                Limpiar Filtros
            </button>
        </div>
    );
};

export default ProductFilters;