import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { fetchProducts as fetchBaseProducts } from '../services/api';

const ProductContext = createContext();

export const useProducts = () => useContext(ProductContext);

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadProducts = useCallback(async () => {
    try {
      setLoading(true);
      // Fallback strategy: 1. check localStorage, 2. fetch API
      const savedAdminProducts = localStorage.getItem('adminProducts');
      const localProducts = savedAdminProducts ? JSON.parse(savedAdminProducts) : [];

      let apiProducts = [];
      try {
        apiProducts = await fetchBaseProducts();
      } catch (err) {
        console.warn("API fetch failed, proceeding with local products only.");
      }

      // Merge. Let localProducts override if they modify existing ones, else append.
      // Easiest is to combine. If admin edits, we update the merged list in localStorage?
      // Better strategy: API is base. If localProducts exist they override/add.
      
      const localMap = new Map(localProducts.map(p => [p.id, p]));
      
      const merged = apiProducts.map(p => localMap.has(p.id) ? localMap.get(p.id) : p);
      
      // Add ones that are entirely new
      const apiIds = new Set(apiProducts.map(p => p.id));
      const newlyAdded = localProducts.filter(p => !apiIds.has(p.id));
      
      setProducts([...newlyAdded, ...merged]);
      setError(null);
    } catch (err) {
      setError('Failed to load products');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  // Save all custom ops back to local storage
  const syncToLocal = (newProdList) => {
    // Save only modifications or the entire list? The prompt says "Override API data".
    // Saving the entire list is easier for frontend persistence of deletes/edits.
    localStorage.setItem('adminProducts', JSON.stringify(newProdList));
    setProducts(newProdList);
  };

  const addProduct = (product) => {
    const newProduct = { ...product, id: Date.now(), rating: { rate: 0, count: 0 } };
    syncToLocal([newProduct, ...products]);
  };

  const editProduct = (id, updatedProduct) => {
    const updated = products.map(p => p.id === id ? { ...p, ...updatedProduct } : p);
    syncToLocal(updated);
  };

  const deleteProduct = (id) => {
    const filtered = products.filter(p => p.id !== id);
    syncToLocal(filtered);
  };

  return (
    <ProductContext.Provider
      value={{
        products,
        loading,
        error,
        addProduct,
        editProduct,
        deleteProduct,
        reloadProducts: loadProducts
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};
