
import React from 'react'
import { useCart } from './context/CartContext'
import Navbar from './components/Navbar';
import { useNavigate } from 'react-router-dom';



const UserCart = () => {

    const {cartItems, addToCart, removeFromCart, incrementQuantity, decrementQuantity} = useCart()
    const navigate = useNavigate();

    // Calculate the total price and total items considering the quantity
    const totalAmount = cartItems.reduce((acc, item) => acc + (parseFloat(item.price) * (item.quantity || 1)), 0);
    const totalItems = cartItems.reduce((acc, item) => acc + (item.quantity || 1), 0);

    console.log(cartItems);

  return (
<>
<Navbar />
<div style={{ backgroundColor: '#f1f3f6', height: 'calc(100vh - 80px)', padding: '30px 0', boxSizing: 'border-box', fontFamily: 'Roboto, Arial, sans-serif', overflow: 'hidden' }}>
  {cartItems.length === 0 ? (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flexDirection: 'column', marginTop: '20px', backgroundColor: '#fff', padding: '40px', maxWidth: '1200px', margin: '0 auto', boxShadow: '0 1px 2px 0 rgba(0,0,0,.2)', borderRadius: '2px' }}>
          <img src="https://rukminim2.flixcart.com/www/800/800/promos/16/05/2019/d438a32e-765a-4d8b-b4a6-520b560971e8.png?q=90" alt="Empty Cart" style={{ width: '250px' }} />
          <h3 style={{ marginTop: '24px', fontSize: '18px', color: '#212121', fontWeight: '500' }}>Your cart is empty!</h3>
          <p style={{ color: '#878787', fontSize: '14px', marginTop: '10px' }}>Add items to it now.</p>
          <button onClick={() => navigate('/emart')} style={{ marginTop: '20px', padding: '12px 72px', backgroundColor: '#2874f0', color: '#fff', border: 'none', cursor: 'pointer', fontSize: '14px', fontWeight: '500', boxShadow: '0 2px 4px 0 rgba(0,0,0,.2)', borderRadius: '2px' }}>Shop now</button>
      </div>
  ) : (
    <div style={{ display: 'flex', gap: '24px', maxWidth: '1400px', width: '100%', margin: '0 auto', padding: '0 20px', alignItems: 'flex-start', height: '100%' }}>
        
        {/* Left Column - Cart Items */}
        <div className="cart-items-section" style={{ flex: '1', backgroundColor: '#fff', boxShadow: '0 1px 2px 0 rgba(0,0,0,.2)', borderRadius: '2px', height: '100%', overflowY: 'auto' }}>
            <div style={{ padding: '15px 24px', borderBottom: '1px solid #f0f0f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ margin: 0, fontSize: '18px', fontWeight: '500', color: '#212121' }}>My Cart ({totalItems})</h3>
            </div>

            {cartItems.map((item) => {
                const imageUrl = item.image?.startsWith('http') || item.image?.startsWith('/') ? item.image : `/${item.image}`;
                return (
                    <div key={`${item.id}-${item.image}`} style={{ display: 'flex', padding: '24px', borderBottom: '1px solid #f0f0f0' }}>
                        <div style={{ width: '112px', flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '15px' }}>
                            <img src={imageUrl} alt={item.model || item.title || item.brand} style={{ maxWidth: '100%', maxHeight: '112px', objectFit: 'contain' }} />
                            
                            {/* Quantity Controls */}
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '10px' }}>
                                <button onClick={() => decrementQuantity(item)} style={{ width: '28px', height: '28px', borderRadius: '50%', border: '1px solid #c2c2c2', backgroundColor: '#fff', cursor: (item.quantity || 1) <= 1 ? 'not-allowed' : 'pointer', fontSize: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: (item.quantity || 1) <= 1 ? '#c2c2c2' : '#212121' }} disabled={(item.quantity || 1) <= 1}>-</button>
                                <span style={{ border: '1px solid #c2c2c2', padding: '2px 12px', borderRadius: '2px', fontSize: '14px', fontWeight: '500' }}>{item.quantity || 1}</span>
                                <button onClick={() => incrementQuantity(item)} style={{ width: '28px', height: '28px', borderRadius: '50%', border: '1px solid #c2c2c2', backgroundColor: '#fff', cursor: 'pointer', fontSize: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#212121' }}>+</button>
                            </div>
                        </div>
                        
                        <div style={{ flex: 1, paddingLeft: '24px', display: 'flex', flexDirection: 'column' }}>
                            <h3 style={{ margin: '0 0 8px 0', fontSize: '16px', color: '#212121', fontWeight: '500', lineHeight: '1.4' }}>{item.company || item.brand || item.title || item.category} {item.model || item.author}</h3>
                            <p style={{ margin: '0 0 12px 0', fontSize: '14px', color: '#878787' }}>Seller: E-Mart Verified</p>
                            <h2 style={{ margin: '0 0 20px 0', fontSize: '18px', color: '#212121', fontWeight: '500' }}>
                                ₹{parseFloat(item.price).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                            </h2>
                            
                            <div style={{ display: 'flex', gap: '25px', marginTop: 'auto' }}>
                                <button className='removeBtn' onClick={() => removeFromCart(item)}>REMOVE</button>
                            </div>
                        </div>
                    </div>
                );
            })}
            
            {/* Place Order Bar */}
            <div style={{ padding: '16px 24px', display: 'flex', justifyContent: 'flex-end', borderTop: '1px solid #f0f0f0', backgroundColor: '#fff', boxShadow: '0 -2px 10px 0 rgba(0,0,0,.1)', position: 'sticky', bottom: 0 }}>
                <button onClick={() => navigate('/checkout')} style={{ padding: '16px 30px', background: '#28a745', color: '#fff', border: 'none', borderRadius: '2px', cursor: 'pointer', fontWeight: 'bold', fontSize: '16px', letterSpacing: '0.5px', boxShadow: '0 1px 2px 0 rgba(0,0,0,.2)' }}>
                    PLACE ORDER
                </button>
            </div>
        </div>

        {/* Right Column - Price Details */}
        <div style={{ width: '350px', flexShrink: 0, backgroundColor: '#fff', boxShadow: '0 1px 2px 0 rgba(0,0,0,.2)', borderRadius: '2px' }}>
            <h3 style={{ margin: 0, padding: '13px 24px', borderBottom: '1px solid #f0f0f0', color: '#ef0a30e9', textTransform: 'uppercase', fontSize: '16px', fontWeight: '500' }}>Price Details</h3>
            <div style={{ padding: '24px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px', fontSize: '16px', color: '#212121' }}>
                    <span>Price ({totalItems} item{totalItems !== 1 ? 's' : ''})</span>
                    <span>₹{totalAmount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px', fontSize: '16px', color: '#212121' }}>
                    <span>Delivery Charges</span>
                    <span style={{ color: '#388e3c' }}>Free</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px dashed #e0e0e0', borderBottom: '1px dashed #e0e0e0', padding: '20px 0', marginBottom: '20px', fontWeight: '500', fontSize: '18px', color: '#212121' }}>
                    <span>Total Amount</span>
                    <span>₹{totalAmount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                </div>
                <p style={{ color: '#388e3c', margin: '0', fontWeight: '500', fontSize: '16px' }}>You will save delivery charges on this order</p>
            </div>
        </div>

    </div>
  )}
</div>
</>
  )
}

export default UserCart