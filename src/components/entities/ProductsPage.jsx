import { useEffect, useState } from "react";
import ProductGrid from "../product/ProductGrid";
import ProductFilters from "../product/ProductFilters";
import "../../styles/components.css";

const ProductsPage = ({ onAddToCart, searchTerm = "" }) => {
    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedCategory, setSelectedCategory] = useState('');
    const [priceRange, setPriceRange] = useState(10000);

    // Cargar productos
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await fetch('http://localhost:3001/api/products');
                if (!response.ok) throw new Error('Error al cargar productos');

                const productsData = await response.json();
                console.log('Productos cargados:', productsData);

                setProducts(productsData);
                setFilteredProducts(productsData);

                // Extraer categorías únicas
                const categoryNames = [...new Set(productsData
                    .filter(product => product.category && typeof product.category === 'string' && product.category.trim() !== '')
                    .map(product => product.category.trim())
                )];

                const uniqueCategories = categoryNames.map((name) => ({
                    id: name,
                    name: name
                }));

                setCategories(uniqueCategories);
            } catch (error) {
                console.error('Error fetching products:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    // Aplicar filtros
    useEffect(() => {
        let filtered = [...products];

        // Filtro por búsqueda
        if (searchTerm && searchTerm.trim() !== '') {
            const term = searchTerm.toLowerCase().trim();
            filtered = filtered.filter(product => {
                const nameMatch = product.name?.toLowerCase().includes(term);
                const descMatch = product.description?.toLowerCase().includes(term);
                return nameMatch || descMatch;
            });
        }

        // Filtro por categoría
        if (selectedCategory && selectedCategory.trim() !== '') {
            filtered = filtered.filter(product =>
                product.category?.trim() === selectedCategory
            );
        }

        // Filtro por precio
        filtered = filtered.filter(product => {
            const price = Number(product.price) || 0;
            return price <= priceRange;
        });

        setFilteredProducts(filtered);
    }, [products, searchTerm, selectedCategory, priceRange]);

    const handleClearFilters = () => {
        setSelectedCategory('');
        setPriceRange(10000);
    };

    // Transformar productos para el ProductGrid
    const transformProductsForGrid = (products) => {
        return products.map(product => ({
            id: product._id || product.id,
            name: product.name,
            price: product.price,
            description: product.description,
            image: product.image || '/api/placeholder/300/200/667eea/ffffff',
            category: product.category,
            status: product.status,
            stock: product.stock,
            highlighted: product.highlighted
        }));
    };

    if (loading) {
        return (
            <div className="products-page">
                <div className="loading-container">
                    <div className="loading"></div>
                    <p>Cargando productos...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="products-page">
            <div className="page-header">
                <h1>Nuestros Productos</h1>
                <p>Encuentra lo que buscas al mejor precio</p>
            </div>

            <div className="products-layout">
                <aside className="filters-sidebar">
                    <ProductFilters
                        categories={categories}
                        selectedCategory={selectedCategory}
                        onCategoryChange={setSelectedCategory}
                        priceRange={priceRange}
                        onPriceRangeChange={setPriceRange}
                        onClearFilters={handleClearFilters}
                    />
                </aside>

                <main className="products-main">
                    <div className="products-header">
                        <div className="results-info">
                            <p>
                                {filteredProducts.length} producto{filteredProducts.length !== 1 ? 's' : ''} encontrado{filteredProducts.length !== 1 ? 's' : ''}
                            </p>
                            {(searchTerm || selectedCategory || priceRange < 10000) && (
                                <span className="filters-active">(Filtros activos)</span>
                            )}
                        </div>
                    </div>

                    <ProductGrid
                        products={transformProductsForGrid(filteredProducts)}
                        onAddToCart={onAddToCart}
                        showAdminInfo={false}
                    />

                    {filteredProducts.length === 0 && products.length > 0 && (
                        <div className="no-products">
                            <h3>No se encontraron productos</h3>
                            <p>Intenta con otros filtros o términos de búsqueda</p>
                            <button onClick={handleClearFilters} className="clear-filters-btn">
                                Limpiar Filtros
                            </button>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
}

export default ProductsPage;