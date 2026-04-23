import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import Toast from '../components/Toast';
import { CreditCard, Truck } from 'lucide-react';
import '../styles/checkout.css';

const Checkout = () => {
  const { cartItems, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [toastMessage, setToastMessage] = useState('');
  
  const [formData, setFormData] = useState({
    fullName: '',
    address: '',
    phone: '',
    paymentMethod: 'card'
  });
  
  const [errors, setErrors] = useState({});

  if (cartItems.length === 0) {
    navigate('/cart');
    return null;
  }

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full Name is required';
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone Number is required';
    } else if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))) {
      newErrors.phone = 'Enter a valid 10-digit phone number';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => {
        const newErrs = { ...prev };
        delete newErrs[name];
        return newErrs;
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      // Save order to history
      const newOrder = {
        id: `ORD-${Date.now()}`,
        items: cartItems,
        total: cartTotal * 1.05, // with tax
        user: user?.email || 'Guest',
        date: new Date().toISOString(),
        status: 'Processing'
      };
      
      const existingOrders = JSON.parse(localStorage.getItem('orders')) || [];
      localStorage.setItem('orders', JSON.stringify([newOrder, ...existingOrders]));

      setToastMessage('Order placed successfully!');
      setTimeout(() => {
        clearCart();
        navigate('/');
      }, 2000);
    }
  };

  return (
    <div className="checkout-container">
      <div className="checkout-form">
        <div className="checkout-header">
          <h1>Complete Your Order</h1>
        </div>

        <form onSubmit={handleSubmit}>
          <div className={`form-group ${errors.fullName ? 'error' : ''}`}>
            <label htmlFor="fullName">Full Name</label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              value={formData.fullName}
              onChange={handleInputChange}
              placeholder="John Doe"
            />
            {errors.fullName && <div className="error-message">{errors.fullName}</div>}
          </div>

          <div className={`form-group ${errors.address ? 'error' : ''}`}>
            <label htmlFor="address">Delivery Address</label>
            <textarea
              id="address"
              name="address"
              value={formData.address}
              onChange={handleInputChange}
              placeholder="123 Main St, Appt 4B..."
              rows="3"
            />
            {errors.address && <div className="error-message">{errors.address}</div>}
          </div>

          <div className={`form-group ${errors.phone ? 'error' : ''}`}>
            <label htmlFor="phone">Phone Number</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              placeholder="(123) 456-7890"
            />
            {errors.phone && <div className="error-message">{errors.phone}</div>}
          </div>

          <div className="form-group">
            <label>Payment Method</label>
            <div className="payment-methods">
              <div 
                className={`payment-method ${formData.paymentMethod === 'card' ? 'selected' : ''}`}
                onClick={() => handleInputChange({ target: { name: 'paymentMethod', value: 'card' }})}
              >
                <CreditCard size={24} style={{ marginBottom: '0.5rem', display: 'block', margin: '0 auto' }} />
                Credit/Debit Card
              </div>
              <div 
                className={`payment-method ${formData.paymentMethod === 'cod' ? 'selected' : ''}`}
                onClick={() => handleInputChange({ target: { name: 'paymentMethod', value: 'cod' }})}
              >
                <Truck size={24} style={{ marginBottom: '0.5rem', display: 'block', margin: '0 auto' }} />
                Cash on Delivery
              </div>
            </div>
          </div>

          <div className="checkout-summary">
            <div className="checkout-summary-row">
              <span>Total to Pay:</span>
              <span style={{ color: 'var(--primary-color)' }}>${(cartTotal * 1.05).toFixed(2)}</span>
            </div>
          </div>

          <button type="submit" className="btn-primary place-order-btn" disabled={!!toastMessage}>
            {toastMessage ? 'Processing...' : `Place Order • ${(cartTotal * 1.05).toFixed(2)}`}
          </button>
        </form>
      </div>

      {toastMessage && <Toast message={toastMessage} onClose={() => setToastMessage('')} />}
    </div>
  );
};

export default Checkout;
