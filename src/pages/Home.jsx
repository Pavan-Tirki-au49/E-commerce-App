import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { fetchCategories } from '../services/api';
import { useProducts } from '../context/ProductContext';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';
import Toast from '../components/Toast';
import '../styles/product.css';

const Home = () => {
  const { products, loading: productsLoading, error: productsError } = useProducts();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [sortOrder, setSortOrder] = useState('default');
  const [toastMessage, setToastMessage] = useState('');
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');

  // Debounce search input
  useEffect(() => {
    const timerId = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 300);

    return () => clearTimeout(timerId);
  }, [searchTerm]);

  // Fetch categories only
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const catData = await fetchCategories();
        setCategories(['all', ...catData]);
        setError(null);
      } catch (err) {
        setError('Failed to load categories.');
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const isLoading = loading || productsLoading;
  const isError = error || productsError;

  const showToast = useCallback((msg) => {
    setToastMessage(msg);
  }, []);

  // Filter products based on search and category
  const filteredProducts = useMemo(() => {
    let result = products.filter(product => {
      const matchesSearch = product.title.toLowerCase().includes(debouncedSearchTerm.toLowerCase());
      const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
      return matchesSearch && matchesCategory;
    });

    if (sortOrder === 'low-to-high') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortOrder === 'high-to-low') {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [products, debouncedSearchTerm, activeCategory, sortOrder]);

  return (
    <div>
      <div className="home-header">
        <h1>Welcome to Pavan Tirki Store</h1>
        <p style={{ color: 'var(--text-muted)' }}>Discover our latest collection of premium products</p>
      </div>

      <div className="filters-bar">
        <input
          type="text"
          placeholder="Search products..."
          className="search-input"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        
        <div className="category-filters">
          {categories.map(cat => (
            <button
              key={cat}
              className={`category-btn ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <select 
          className="search-input" 
          style={{ maxWidth: '200px' }}
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
        >
          <option value="default">Sort by</option>
          <option value="low-to-high">Price: Low to High</option>
          <option value="high-to-low">Price: High to Low</option>
        </select>
      </div>

      {isLoading ? (
        <Loader />
      ) : isError ? (
        <div className="empty-cart text-center">
          <p style={{ color: 'var(--error-color)' }}>{isError}</p>
          <button className="btn-primary" onClick={() => window.location.reload()}>Retry</button>
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="empty-cart text-center">
          <h2>No products found</h2>
          <p>Try adjusting your search or category filter</p>
        </div>
      ) : (
        <div className="products-grid">
          {filteredProducts.map(product => (
            <ProductCard 
              key={product.id} 
              product={product} 
              showToast={showToast} 
            />
          ))}
        </div>
      )}

      {toastMessage && (
        <Toast message={toastMessage} onClose={() => setToastMessage('')} />
      )}
    </div>
  );
};

export default Home;
