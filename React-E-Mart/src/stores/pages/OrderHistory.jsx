import React from 'react';
import Navbar from '../components/Navbar';
import { useCart } from '../context/CartContext';
import { useNavigate, Link } from 'react-router-dom';

const OrderHistory = () => {
  const { orders: contextHistory } = useCart() || {};
  const navigate = useNavigate();

  // Fallback to local storage to ensure history works even if Context isn't updated or after a page refresh
  const localHistory = JSON.parse(localStorage.getItem('orderHistory') || '[]');
  const orderHistory = (contextHistory && contextHistory.length > 0) ? contextHistory : localHistory;

  return (
    <div style={{ backgroundColor: '#f1f3f6', minHeight: '100vh', fontFamily: 'Roboto, Arial, sans-serif' }}>
      <Navbar />
      <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '24px 16px' }}>
        <div style={{ background: '#fff', padding: '16px 24px', boxShadow: '0 1px 2px 0 rgba(0,0,0,.2)', borderRadius: '2px', marginBottom: '20px' }}>
          <h2 style={{ fontSize: '22px', fontWeight: '600', margin: '0', color: '#212121', textAlign: 'center', textTransform: 'uppercase', letterSpacing: '1px' }}>My Orders</h2>
        </div>
        
        {(!Array.isArray(orderHistory) || orderHistory.length === 0) ? (
          <div style={{ background: '#fff', padding: '40px', textAlign: 'center', boxShadow: '0 1px 2px 0 rgba(0,0,0,.2)', borderRadius: '2px' }}>
            <img src="https://rukminim2.flixcart.com/www/800/800/promos/16/05/2019/d438a32e-765a-4d8b-b4a6-520b560971e8.png?q=90" alt="Empty Orders" style={{ width: '250px', marginBottom: '20px' }} />
            <h3 style={{ fontSize: '18px', color: '#212121', margin: '0 0 10px 0' }}>You haven't placed any orders yet!</h3>
            <button onClick={() => navigate('/emart')} style={{ padding: '12px 36px', background: '#2874f0', color: '#fff', border: 'none', borderRadius: '2px', cursor: 'pointer', fontWeight: '500', marginTop: '16px' }}>START SHOPPING</button>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {[...orderHistory].reverse().map((order, idx) => (
              <div key={idx} style={{ background: '#fff', boxShadow: '0 1px 2px 0 rgba(0,0,0,.2)', borderRadius: '2px', overflow: 'hidden' }}>
                
                {/* Order Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 24px', backgroundColor: '#f4f8ff', borderBottom: '1px solid #f0f0f0', flexWrap: 'wrap', gap: '10px' }}>
                  <div>
                    <span style={{ fontSize: '12px', color: '#878787' }}>ORDER PLACED</span>
                    <div style={{ fontSize: '14px', fontWeight: '500', color: '#212121', marginTop: '4px' }}>{order?.date || 'Unknown'}</div>
                  </div>
                  <div>
                    <span style={{ fontSize: '12px', color: '#878787' }}>TOTAL</span>
                    <div style={{ fontSize: '14px', fontWeight: '500', color: '#212121', marginTop: '4px' }}>₹{(order?.total || 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span style={{ fontSize: '12px', color: '#878787' }}>ORDER ID</span>
                    <div style={{ fontSize: '14px', fontWeight: '500', color: '#212121', marginTop: '4px' }}>{order?.id || 'N/A'}</div>
                  </div>
                </div>

                {/* Order Items */}
                <div style={{ padding: '8px 24px' }}>
                  {(order?.items || []).map((item, itemIdx) => (
                    <div key={itemIdx} style={{ display: 'flex', alignItems: 'center', gap: '20px', padding: '16px 0', borderBottom: itemIdx !== (order?.items?.length || 0) - 1 ? '1px solid #f0f0f0' : 'none' }}>
                      <div style={{ width: '80px', height: '80px', flexShrink: 0, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                         <img src={item?.image?.startsWith('http') || item?.image?.startsWith('/') ? item.image : `/${item?.image}`} alt={item?.model || 'Product'} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
                      </div>
                      <div style={{ flex: 1 }}>
                        <Link to={`/${item?.type || item?.category || 'mobiles'}/${item?.id}`} style={{ textDecoration: 'none', color: '#212121' }}>
                          <h4 style={{ margin: '0 0 8px 0', fontSize: '16px', fontWeight: '500', transition: 'color 0.2s' }} onMouseOver={(e) => e.target.style.color = '#2874f0'} onMouseOut={(e) => e.target.style.color = '#212121'}>
                            {item?.company || item?.brand || item?.title} {item?.model || item?.author}
                          </h4>
                        </Link>
                        <div style={{ fontSize: '14px', color: '#878787' }}>Qty: {item?.quantity || 1}</div>
                      </div>
                      <div style={{ fontSize: '16px', fontWeight: '500', color: '#212121', minWidth: '100px', textAlign: 'right' }}>
                        ₹{parseFloat(item?.price || 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </div>
                      <div style={{ minWidth: '150px', textAlign: 'right', color: '#388e3c', fontWeight: '500', fontSize: '14px' }}>
                        <span style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#388e3c', marginRight: '8px' }}></span>
                        Delivery Expected Soon
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderHistory;