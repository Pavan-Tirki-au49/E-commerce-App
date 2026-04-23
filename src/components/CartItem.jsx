import React from 'react';
import { Trash2, Plus, Minus } from 'lucide-react';
import { useCart } from '../context/CartContext';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  const handleDecrease = () => {
    if (item.quantity > 1) {
      updateQuantity(item.id, item.quantity - 1);
    }
  };

  const handleIncrease = () => {
    updateQuantity(item.id, item.quantity + 1);
  };

  return (
    <div className="cart-item">
      <img src={item.image} alt={item.title} className="cart-item-image" />
      
      <div className="cart-item-details">
        <h3 className="cart-item-title">{item.title}</h3>
        <span className="cart-item-price">${(item.price * item.quantity).toFixed(2)}</span>
        
        <div className="cart-item-actions">
          <div className="quantity-controls">
            <button className="qty-btn" onClick={handleDecrease} disabled={item.quantity <= 1}>
              <Minus size={16} />
            </button>
            <span style={{ margin: '0 8px', fontWeight: '500' }}>{item.quantity}</span>
            <button className="qty-btn" onClick={handleIncrease}>
              <Plus size={16} />
            </button>
          </div>
          
          <button className="remove-btn" onClick={() => removeFromCart(item.id)} aria-label="Remove item">
            <Trash2 size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
