import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Package } from 'lucide-react';

const Orders = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const savedOrders = JSON.parse(localStorage.getItem('orders')) || [];
    // Filter to only show the customer's specific orders based on email
    const myOrders = savedOrders.filter(o => o.user === user?.email);
    setOrders(myOrders);
  }, [user]);

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem 1rem' }}>
      <h1 style={{ color: 'var(--text-main)', marginBottom: '2rem' }}>My Orders</h1>
      
      {orders.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem 1rem', background: 'var(--card-bg)', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
          <Package size={48} style={{ color: 'var(--text-muted)', marginBottom: '1rem', display: 'inline-block' }} />
          <h2>No orders yet</h2>
          <p style={{ color: 'var(--text-muted)' }}>When you place orders, they will appear here.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {orders.map(order => (
            <div key={order.id} style={{ background: 'var(--card-bg)', padding: '1.5rem', borderRadius: '12px', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem', marginBottom: '1rem' }}>
                <div>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Order ID:</span>
                  <p style={{ fontWeight: '600', color: 'var(--text-main)' }}>{order.id}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Date:</span>
                  <p style={{ fontWeight: '600', color: 'var(--text-main)' }}>{new Date(order.date).toLocaleDateString()}</p>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(60px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
                {order.items.slice(0, 5).map(item => (
                  <img key={item.id} src={item.image} alt={item.title} style={{ width: '60px', height: '60px', objectFit: 'contain', background: '#fff', borderRadius: '4px', border: '1px solid var(--border-color)' }} title={item.title} />
                ))}
                {order.items.length > 5 && (
                  <div style={{ width: '60px', height: '60px', background: 'var(--bg-color)', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                    +{order.items.length - 5}
                  </div>
                )}
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', fontSize: '1.25rem', fontWeight: '700', color: 'var(--primary-color)' }}>
                Total: ${order.total.toFixed(2)}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
