import React, { useState, useEffect } from 'react';
import { useProducts } from '../context/ProductContext';
import { useAuth } from '../context/AuthContext';
import { Package, DollarSign, ShoppingCart, Plus, Edit2, Trash2 } from 'lucide-react';

const AdminDashboard = () => {
  const { products, addProduct, editProduct, deleteProduct } = useProducts();
  const { user } = useAuth();
  
  const [orders, setOrders] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [currentProduct, setCurrentProduct] = useState(null);

  const [formData, setFormData] = useState({
    title: '',
    price: '',
    category: '',
    description: '',
    image: ''
  });

  useEffect(() => {
    const savedOrders = JSON.parse(localStorage.getItem('orders')) || [];
    setOrders(savedOrders);
  }, []);

  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const productPayload = {
      ...formData,
      price: parseFloat(formData.price) || 0
    };

    if (isEditing) {
      editProduct(currentProduct.id, productPayload);
    } else {
      addProduct({
        ...productPayload,
        image: formData.image || 'https://via.placeholder.com/150'
      });
    }
    resetForm();
  };

  const handleEditClick = (product) => {
    setIsEditing(true);
    setCurrentProduct(product);
    setFormData({
      title: product.title,
      price: product.price,
      category: product.category,
      description: product.description,
      image: product.image
    });
  };

  const resetForm = () => {
    setIsEditing(false);
    setCurrentProduct(null);
    setFormData({ title: '', price: '', category: '', description: '', image: '' });
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h1 style={{ color: 'var(--primary-color)', marginBottom: '2rem' }}>Admin Dashboard</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Welcome back, Admin {user?.userName}</p>

      {/* Stats Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
        <div style={{ background: 'var(--card-bg)', padding: '1.5rem', borderRadius: '12px', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'rgba(79, 70, 229, 0.1)', padding: '1rem', borderRadius: '50%', color: 'var(--primary-color)' }}><Package size={24} /></div>
          <div>
            <p style={{ color: 'var(--text-muted)' }}>Total Products</p>
            <h2 style={{ fontSize: '1.5rem', color: 'var(--text-main)' }}>{products.length}</h2>
          </div>
        </div>

        <div style={{ background: 'var(--card-bg)', padding: '1.5rem', borderRadius: '12px', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'rgba(34, 197, 94, 0.1)', padding: '1rem', borderRadius: '50%', color: 'var(--secondary-color)' }}><ShoppingCart size={24} /></div>
          <div>
            <p style={{ color: 'var(--text-muted)' }}>Total Orders</p>
            <h2 style={{ fontSize: '1.5rem', color: 'var(--text-main)' }}>{orders.length}</h2>
          </div>
        </div>

        <div style={{ background: 'var(--card-bg)', padding: '1.5rem', borderRadius: '12px', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'rgba(234, 179, 8, 0.1)', padding: '1rem', borderRadius: '50%', color: '#eab308' }}><DollarSign size={24} /></div>
          <div>
            <p style={{ color: 'var(--text-muted)' }}>Total Revenue</p>
            <h2 style={{ fontSize: '1.5rem', color: 'var(--text-main)' }}>${totalRevenue.toFixed(2)}</h2>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
        {/* Add/Edit Product Form */}
        <div style={{ background: 'var(--card-bg)', padding: '1.5rem', borderRadius: '12px', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-color)', height: 'fit-content' }}>
          <h2 style={{ marginBottom: '1.5rem', color: 'var(--text-main)' }}>{isEditing ? 'Edit Product' : 'Add New Product'}</h2>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <input type="text" name="title" value={formData.title} onChange={handleInputChange} placeholder="Product Title" required style={inputStyle} />
            <input type="number" name="price" value={formData.price} onChange={handleInputChange} placeholder="Price" step="0.01" required style={inputStyle} />
            <input type="text" name="category" value={formData.category} onChange={handleInputChange} placeholder="Category" required style={inputStyle} />
            <input type="url" name="image" value={formData.image} onChange={handleInputChange} placeholder="Image URL (Optional)" style={inputStyle} />
            <textarea name="description" value={formData.description} onChange={handleInputChange} placeholder="Description" rows="3" required style={inputStyle} />
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button type="submit" className="btn-primary" style={{ flex: 1, padding: '0.75rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem' }}>
                {isEditing ? <Edit2 size={16}/> : <Plus size={16}/>} {isEditing ? 'Update' : 'Add'} Product
              </button>
              {isEditing && (
                <button type="button" onClick={resetForm} style={{ padding: '0.75rem 1rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'transparent', color: 'var(--text-main)', cursor: 'pointer' }}>Cancel</button>
              )}
            </div>
          </form>
        </div>

        {/* Products List */}
        <div style={{ background: 'var(--card-bg)', padding: '1.5rem', borderRadius: '12px', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-color)' }}>
          <h2 style={{ marginBottom: '1.5rem', color: 'var(--text-main)' }}>Product Inventory</h2>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <th style={{ padding: '1rem', color: 'var(--text-muted)' }}>Image</th>
                  <th style={{ padding: '1rem', color: 'var(--text-muted)' }}>Title</th>
                  <th style={{ padding: '1rem', color: 'var(--text-muted)' }}>Price</th>
                  <th style={{ padding: '1rem', color: 'var(--text-muted)' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {products.map(product => (
                  <tr key={product.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                    <td style={{ padding: '1rem' }}><img src={product.image} alt={product.title} style={{ width: '40px', height: '40px', objectFit: 'contain', background: '#fff' }} /></td>
                    <td style={{ padding: '1rem', color: 'var(--text-main)' }}>{product.title.substring(0, 30)}...</td>
                    <td style={{ padding: '1rem', color: 'var(--text-main)' }}>${parseFloat(product.price).toFixed(2)}</td>
                    <td style={{ padding: '1rem' }}>
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button onClick={() => handleEditClick(product)} style={{ padding: '0.5rem', background: 'rgba(79, 70, 229, 0.1)', color: 'var(--primary-color)', borderRadius: '6px' }}><Edit2 size={16} /></button>
                        <button onClick={() => deleteProduct(product.id)} style={{ padding: '0.5rem', background: 'rgba(239, 68, 68, 0.1)', color: 'var(--error-color)', borderRadius: '6px' }}><Trash2 size={16} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Orders List */}
      <div style={{ background: 'var(--card-bg)', padding: '1.5rem', borderRadius: '12px', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-color)', marginTop: '2rem' }}>
        <h2 style={{ marginBottom: '1.5rem', color: 'var(--text-main)' }}>Recent Orders</h2>
        {orders.length === 0 ? <p style={{ color: 'var(--text-muted)' }}>No orders found.</p> : (
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                <th style={{ padding: '1rem', color: 'var(--text-muted)' }}>Order ID</th>
                <th style={{ padding: '1rem', color: 'var(--text-muted)' }}>User</th>
                <th style={{ padding: '1rem', color: 'var(--text-muted)' }}>Items</th>
                <th style={{ padding: '1rem', color: 'var(--text-muted)' }}>Total</th>
                <th style={{ padding: '1rem', color: 'var(--text-muted)' }}>Date</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(order => (
                <tr key={order.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '1rem', color: 'var(--text-main)' }}>{order.id}</td>
                  <td style={{ padding: '1rem', color: 'var(--text-main)' }}>{order.user}</td>
                  <td style={{ padding: '1rem', color: 'var(--text-main)' }}>{order.items.length} items</td>
                  <td style={{ padding: '1rem', color: 'var(--text-main)' }}>${order.total.toFixed(2)}</td>
                  <td style={{ padding: '1rem', color: 'var(--text-main)' }}>{new Date(order.date).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

const inputStyle = {
  padding: '0.75rem',
  borderRadius: '8px',
  border: '1px solid var(--border-color)',
  background: 'var(--bg-color)',
  color: 'var(--text-main)',
  fontFamily: 'inherit'
};

export default AdminDashboard;
