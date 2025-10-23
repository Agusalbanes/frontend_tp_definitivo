import { useEffect, useState } from "react";
import ProductGrid from "../components/product/ProductGrid";
import ProductFilters from "../components/product/ProductFilters";
import useFetchProducts from "../hooks/products/useFetchProducts";
import "../App.css";
import "./../styles/components.css";

const ProductsPage = ({ onAddToCart, searchTerm = "" }) => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const { done, error, fetchProducts, loading } = useFetchProducts();
  
  const [selectedCategory, setSelectedCategory] = useState('');
  const [priceRange, setPriceRange] = useState(10000);
  const [isAdmin, setIsAdmin] = useState(false); // Cambiar a false para usuarios normales

  const statusMap = {
    "AVAILABLE": "Disponible",
    "NOT AVAILABLE": "No disponible", 
    "DISCONTINUED": "Descontinuado"
  };

  // Cargar productos
  useEffect(() => {
    const loadProducts = async () => {
      let res = null;
      if (!done) {
        res = await fetchProducts();
      }
      if (res) {
        console.log('Productos cargados:', res);
        setProducts(res);
        setFilteredProducts(res);
        
        // Extraer categorías únicas
        const categoryNames = [...new Set(res
          .filter(product => product.category && product.category.trim() !== '')
          .map(product => product.category.trim())
        )];
        
        const uniqueCategories = categoryNames.map((name, index) => ({
          id: name,
          name: name
        }));
        
        console.log('Categorías extraídas:', uniqueCategories);
        setCategories(uniqueCategories);
      }
    };
    loadProducts();
  }, [done]);

  // Aplicar filtros
  useEffect(() => {
    console.log('=== APLICANDO FILTROS ===');
    console.log('Search term:', searchTerm);
    console.log('Selected category:', selectedCategory);
    console.log('Price range:', priceRange);
    console.log('Total products:', products.length);

    let filtered = [...products];

    // Filtro por búsqueda
    if (searchTerm && searchTerm.trim() !== '') {
      const term = searchTerm.toLowerCase().trim();
      filtered = filtered.filter(product => {
        const nameMatch = product.name?.toLowerCase().includes(term);
        const descMatch = product.description?.toLowerCase().includes(term);
        return nameMatch || descMatch;
      });
      console.log('Después de búsqueda:', filtered.length);
    }

    // Filtro por categoría
    if (selectedCategory && selectedCategory.trim() !== '') {
      filtered = filtered.filter(product => 
        product.category?.trim() === selectedCategory
      );
      console.log('Después de categoría:', filtered.length);
    }

    // Filtro por precio
    filtered = filtered.filter(product => {
      const price = Number(product.price) || 0;
      return price <= priceRange;
    });
    console.log('Después de precio:', filtered.length);

    setFilteredProducts(filtered);
  }, [products, searchTerm, selectedCategory, priceRange]);

  const handleClearFilters = () => {
    console.log('Limpiando filtros');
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

  if (error) {
    return (
      <div className="products-page">
        <div className="error-container">
          <h2>Error al cargar productos</h2>
          <p>{error.message || "Ha ocurrido un error"}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="products-page">
      <div className="page-header">
        <h1>Nuestros Productos</h1>
        <p>Encuentra lo que buscas al mejor precio</p>
        
        {/* Solo mostrar botón de admin si es administrador */}
        {isAdmin && (
          <button 
            className="admin-button"
            onClick={() => window.location.href = '/admin/products'}
          >
            + Gestionar Productos
          </button>
        )}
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
            <div className="sort-options">
              <select className="sort-select">
                <option value="name">Ordenar por nombre</option>
                <option value="price-low">Precio: Menor a Mayor</option>
                <option value="price-high">Precio: Mayor a Menor</option>
              </select>
            </div>
          </div>

          <ProductGrid 
            products={transformProductsForGrid(filteredProducts)} 
            onAddToCart={onAddToCart}
            showAdminInfo={false} // Cambiar a false para usuarios normales
            statusMap={statusMap}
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