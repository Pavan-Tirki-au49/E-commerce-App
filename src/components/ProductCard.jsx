import React from 'react';
import { Star, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product, showToast }) => {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product);
    showToast(`Added ${product.title.substring(0, 20)}... to cart!`);
  };

  return (
    <div className="product-card">
      <div className="product-image-container">
        <img src={product.image} alt={product.title} className="product-image" loading="lazy" />
      </div>
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h3 className="product-title" title={product.title}>{product.title}</h3>
        
        <div className="product-meta">
          <span className="product-price">${product.price.toFixed(2)}</span>
          <div className="product-rating">
            <Star size={16} fill="currentColor" />
            <span>{product.rating?.rate} ({product.rating?.count})</span>
          </div>
        </div>

        <button className="add-to-cart-btn" onClick={handleAddToCart}>
          <ShoppingCart size={18} />
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
