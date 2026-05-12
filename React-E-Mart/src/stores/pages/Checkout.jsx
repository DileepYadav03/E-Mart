import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import { useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
  
const Checkout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { placeOrder, removeFromCart, cartItems, addOrderToHistory } = useCart();
  
  const [activeStep, setActiveStep] = useState(1);
  const [address, setAddress] = useState({ name: '', phone: '', pincode: '', locality: '', address: '', city: '', state: '' });
  const [paymentMode, setPaymentMode] = useState('Cash on Delivery');
  const [isOrderPlaced, setIsOrderPlaced] = useState(false);
  const [orderSummary, setOrderSummary] = useState(null);

  const singleItem = location.state?.item;
  const checkoutItems = singleItem ? [{ ...singleItem, quantity: 1 }] : (cartItems || []);
  
  const totalAmount = checkoutItems.reduce((acc, item) => acc + parseFloat(item.price || 0) * (item.quantity || 1), 0);

  const handlePlaceOrder = (e) => {
    if (e && e.preventDefault) e.preventDefault();

    const summary = {
      id: 'OD' + Math.floor(Math.random() * 1000000000),
      date: new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' }),
      total: totalAmount,
      method: paymentMode,
      itemCount: checkoutItems.length,
      items: checkoutItems,
      deliveryAddress: address
    };

    if (singleItem) {
      removeFromCart(singleItem); 
      setOrderSummary(summary);
      if (addOrderToHistory) addOrderToHistory(summary);
      setIsOrderPlaced(true);
    } else {
      const success = placeOrder();
      if (success) {
        setOrderSummary(summary);
        if (addOrderToHistory) addOrderToHistory(summary);
        setIsOrderPlaced(true);
      }
    }
  };

  const handleAddressSubmit = () => {
    if (address.name && address.phone && address.pincode && address.address && address.city && address.state) {
      setActiveStep(2);
    } else {
      alert('Please fill out all mandatory address fields.');
    }
  };

  const inputStyle = {
    width: '100%', padding: '14px', border: '1px solid #e0e0e0', borderRadius: '2px', outline: 'none', fontSize: '14px', boxSizing: 'border-box'
  };

  const actionBtnStyle = {
    background: '#fb641b', color: '#fff', padding: '16px 36px', border: 'none', borderRadius: '2px', fontWeight: 'bold', fontSize: '16px', cursor: 'pointer', boxShadow: '0 1px 2px 0 rgba(0,0,0,.2)', marginTop: '16px'
  };

  const stepHeaderStyle = (stepNumber) => ({
    padding: '16px 24px', background: activeStep === stepNumber ? '#2874f0' : '#fff', color: activeStep === stepNumber ? '#fff' : '#878787', display: 'flex', alignItems: 'center', transition: 'all 0.3s ease'
  });

  const stepNumberStyle = (stepNumber) => ({
    background: activeStep === stepNumber ? '#fff' : '#f0f0f0', color: activeStep === stepNumber ? '#2874f0' : '#878787', padding: '2px 8px', borderRadius: '2px', marginRight: '16px', fontSize: '12px', fontWeight: 'bold'
  });

  if (isOrderPlaced && orderSummary) {
    return (
      <>
        <Navbar />
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: 'calc(100vh - 80px)', backgroundColor: '#f1f3f6', fontFamily: 'Roboto, Arial, sans-serif' }}>
          <div style={{ backgroundColor: '#fff', padding: '40px 50px', borderRadius: '4px', boxShadow: '0 2px 4px 0 rgba(0,0,0,.1)', textAlign: 'center', maxWidth: '500px', width: '100%', boxSizing: 'border-box' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '80px', height: '80px', borderRadius: '50%', backgroundColor: '#28a745', marginBottom: '24px', boxShadow: '0 4px 10px rgba(40, 167, 69, 0.3)' }}>
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </div>
            <h2 style={{ margin: '0 0 12px 0', color: '#212121', fontSize: '24px', fontWeight: '500' }}>Order Placed Successfully!</h2>
            <p style={{ color: '#878787', fontSize: '15px', marginBottom: '24px', lineHeight: '1.5' }}>
              Thank you for shopping with E-Mart. Your order for {orderSummary.itemCount} item(s) has been confirmed.
            </p>
            <div style={{ backgroundColor: '#f4f8ff', padding: '16px', borderRadius: '4px', marginBottom: '32px', textAlign: 'left' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ color: '#878787' }}>Total Amount:</span>
                <span style={{ fontWeight: '500', color: '#212121' }}>₹{orderSummary.total.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#878787' }}>Payment Mode:</span>
                <span style={{ fontWeight: '500', color: '#212121' }}>{orderSummary.method}</span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '16px' }}>
              <button 
                onClick={() => navigate('/orders')} 
                onMouseOver={(e) => { e.currentTarget.style.background = '#2874f0'; e.currentTarget.style.color = '#fff'; }}
                onMouseOut={(e) => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.color = '#2874f0'; }}
                style={{ flex: 1, background: '#fff', color: '#2874f0', border: '1px solid #2874f0', padding: '14px 20px', fontSize: '16px', fontWeight: '500', borderRadius: '2px', cursor: 'pointer', boxShadow: '0 1px 2px 0 rgba(0,0,0,.1)', transition: 'all 0.3s ease' }}
              >
                VIEW ORDERS
              </button>
              <button onClick={() => navigate('/emart')} style={{ flex: 1, background: '#2874f0', color: '#fff', border: 'none', padding: '14px 20px', fontSize: '16px', fontWeight: '500', borderRadius: '2px', cursor: 'pointer', boxShadow: '0 1px 2px 0 rgba(0,0,0,.2)' }}>
                CONTINUE SHOPPING
              </button>
            </div>
          </div>
        </div>
      </>
    );
  }

  if (checkoutItems.length === 0) {
    return (
      <>
        <Navbar />
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh', flexDirection: 'column', backgroundColor: '#f1f3f6' }}>
          <h2 style={{ color: '#000' }}>Your Checkout has no items</h2>
          <button onClick={() => navigate('/emart')} style={{ ...actionBtnStyle, background: '#2874f0' }}>Shop Now</button>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div style={{ backgroundColor: '#f1f3f6', height: 'calc(100vh - 80px)', padding: '30px 0', boxSizing: 'border-box', fontFamily: 'Roboto, Arial, sans-serif', overflow: 'hidden' }}>
        <div style={{ display: 'flex', gap: '24px', maxWidth: '1400px', width: '100%', margin: '0 auto', padding: '0 20px', alignItems: 'flex-start', height: '100%', color: '#212121' }}>
        
        {/* Left Column - Steps */}
        <div style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '16px', height: '100%', overflowY: 'auto', paddingRight: '8px' }}>
          
          {/* STEP 1: Delivery Address */}
          <div style={{ background: '#fff', boxShadow: '0 1px 1px 0 rgba(0,0,0,.2)', borderRadius: '2px' }}>
             <div style={stepHeaderStyle(1)}>
               <span style={stepNumberStyle(1)}>1</span>
               <h3 style={{ margin: 0, fontSize: '16px', fontWeight: '500', textTransform: 'uppercase' }}>Delivery Address</h3>
               {activeStep > 1 && (
                 <button onClick={() => setActiveStep(1)} style={{ marginLeft: 'auto', background: 'none', border: '1px solid #e0e0e0', color: '#2874f0', padding: '4px 16px', cursor: 'pointer', fontWeight: '500', borderRadius: '2px' }}>
                   CHANGE
                 </button>
               )}
             </div>
             
             {activeStep === 1 && (
               <div style={{ padding: '24px 32px' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px', marginBottom: '16px' }}>
                    <input type="text" placeholder="Name" value={address.name} onChange={e => setAddress({...address, name: e.target.value})} style={inputStyle} />
                    <input type="text" placeholder="10-digit mobile number" value={address.phone} onChange={e => setAddress({...address, phone: e.target.value})} style={inputStyle} />
                    <input type="text" placeholder="Pincode" value={address.pincode} onChange={e => setAddress({...address, pincode: e.target.value})} style={inputStyle} />
                    <input type="text" placeholder="Locality" value={address.locality} onChange={e => setAddress({...address, locality: e.target.value})} style={inputStyle} />
                  </div>
                  <textarea placeholder="Address (Area and Street)" value={address.address} onChange={e => setAddress({...address, address: e.target.value})} style={{ ...inputStyle, width: '100%', height: '80px', marginBottom: '16px', resize: 'none' }} />
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px', marginBottom: '16px' }}>
                    <input type="text" placeholder="City/District/Town" value={address.city} onChange={e => setAddress({...address, city: e.target.value})} style={inputStyle} />
                    <input type="text" placeholder="State" value={address.state} onChange={e => setAddress({...address, state: e.target.value})} style={inputStyle} />
                  </div>
                  <button onClick={handleAddressSubmit} style={actionBtnStyle}>SAVE AND DELIVER HERE</button>
               </div>
             )}

             {activeStep > 1 && (
               <div style={{ padding: '0 32px 24px 56px', fontSize: '14px' }}>
                 <span style={{ fontWeight: '500' }}>{address.name}</span> <span style={{ marginLeft: '10px', fontWeight: '500' }}>{address.phone}</span> <br/>
                 <span style={{ marginTop: '8px', display: 'inline-block', color: '#212121' }}>
                   {address.address}, {address.locality && `${address.locality},`} {address.city}, {address.state} - <span style={{ fontWeight: '500' }}>{address.pincode}</span>
                 </span>
               </div>
             )}
          </div>

          {/* STEP 2: Order Summary */}
          <div style={{ background: '#fff', boxShadow: '0 1px 1px 0 rgba(0,0,0,.2)', borderRadius: '2px' }}>
             <div style={stepHeaderStyle(2)}>
               <span style={stepNumberStyle(2)}>2</span>
               <h3 style={{ margin: 0, fontSize: '16px', fontWeight: '500', textTransform: 'uppercase' }}>Order Summary</h3>
               {activeStep > 2 && (
                 <button onClick={() => setActiveStep(2)} style={{ marginLeft: 'auto', background: 'none', border: '1px solid #e0e0e0', color: '#2874f0', padding: '4px 16px', cursor: 'pointer', fontWeight: '500', borderRadius: '2px' }}>
                   CHANGE
                 </button>
               )}
             </div>
             
             {activeStep === 2 && (
               <div>
                 {checkoutItems.map((item, idx) => (
                   <div key={idx} style={{ display: 'flex', gap: '20px', padding: '24px 32px', borderBottom: '1px solid #f0f0f0' }}>
                     <div style={{ width: '100px', height: '100px', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                       <img src={item.image?.startsWith('http') || item.image?.startsWith('/') ? item.image : `/${item.image}`} alt={item.model} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
                     </div>
                     <div style={{ flex: 1 }}>
                       <h4 style={{ margin: '0 0 8px 0', fontSize: '16px', fontWeight: '400' }}>{item.company || item.brand} {item.model}</h4>
                       <p style={{ margin: '0 0 12px 0', color: '#878787', fontSize: '14px' }}>
                         {item.description ? (item.description.length > 80 ? item.description.substring(0, 80) + '...' : item.description) : 'Standard Product details'}
                       </p>
                       <div style={{ fontSize: '18px', fontWeight: '500', marginTop: '12px' }}>
                         ₹{parseFloat(item.price).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                       </div>
                     </div>
                   </div>
                 ))}
                 <div style={{ padding: '16px 32px', borderTop: '1px solid #f0f0f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#fff', boxShadow: '0 -2px 10px 0 rgba(0,0,0,.05)' }}>
                    <span style={{ fontSize: '14px', color: '#878787' }}>Order confirmation email will be sent to your registered contact.</span>
                    <button onClick={() => setActiveStep(3)} style={actionBtnStyle}>CONTINUE</button>
                 </div>
               </div>
             )}

             {activeStep > 2 && (
               <div style={{ padding: '0 32px 24px 56px', fontSize: '14px', fontWeight: '500' }}>
                 {checkoutItems.length} Item(s) Selected
               </div>
             )}
          </div>

          {/* STEP 3: Payment Options */}
          <div style={{ background: '#fff', boxShadow: '0 1px 1px 0 rgba(0,0,0,.2)', borderRadius: '2px' }}>
             <div style={stepHeaderStyle(3)}>
               <span style={stepNumberStyle(3)}>3</span>
               <h3 style={{ margin: 0, fontSize: '16px', fontWeight: '500', textTransform: 'uppercase' }}>Payment Options</h3>
             </div>
             
             {activeStep === 3 && (
               <div style={{ padding: '16px 32px' }}>
                 {['UPI', 'Credit / Debit / ATM Card', 'Net Banking', 'Cash on Delivery'].map(method => (
                    <label key={method} style={{ display: 'flex', alignItems: 'center', gap: '16px', cursor: 'pointer', padding: '16px 0', borderBottom: '1px solid #f0f0f0', fontSize: '16px' }}>
                      <input 
                        type="radio" 
                        name="paymentMode" 
                        value={method} 
                        checked={paymentMode === method} 
                        onChange={() => setPaymentMode(method)} 
                        style={{ transform: 'scale(1.3)', accentColor: '#2874f0' }} 
                      />
                      {method}
                    </label>
                 ))}
                 
                 <div style={{ marginTop: '24px', display: 'flex', justifyContent: 'flex-end' }}>
                   <button onClick={handlePlaceOrder} style={actionBtnStyle}>
                     {paymentMode === 'Cash on Delivery' ? 'CONFIRM ORDER' : `PAY ₹${totalAmount.toLocaleString('en-IN')}`}
                   </button>
                 </div>
               </div>
             )}
          </div>
          
        </div>

        {/* Right Column - Price Details */}
        <div style={{ width: '350px', flexShrink: 0, background: '#fff', boxShadow: '0 1px 2px 0 rgba(0,0,0,.2)', borderRadius: '2px' }}>
           <div style={{ padding: '16px 24px', borderBottom: '1px solid #f0f0f0' }}>
             <h3 style={{ margin: 0, fontSize: '16px', color: '#878787', fontWeight: '500', textTransform: 'uppercase' }}>Price Details</h3>
           </div>
           <div style={{ padding: '24px' }}>
             <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px', fontSize: '16px' }}>
               <span>Price ({checkoutItems.length} item{checkoutItems.length > 1 ? 's' : ''})</span>
               <span>₹{totalAmount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
             </div>
             <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px', fontSize: '16px' }}>
               <span>Delivery Charges</span>
               <span style={{ color: '#388e3c', fontWeight: '500' }}>FREE</span>
             </div>
             <div style={{ display: 'flex', justifyContent: 'space-between', padding: '20px 0', borderTop: '1px dashed #e0e0e0', borderBottom: '1px dashed #e0e0e0', fontWeight: '500', fontSize: '18px' }}>
               <span>Total Payable</span>
               <span>₹{totalAmount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
             </div>
             <div style={{ marginTop: '20px', color: '#388e3c', fontSize: '16px', fontWeight: '500' }}>
               Your Total Savings on this order is ₹0.00
             </div>
           </div>
           <div style={{ padding: '16px 24px', borderTop: '1px solid #f0f0f0', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <svg width="28" height="34" viewBox="0 0 28 34" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
                 <path d="M14 0C6.268 0 0 6.268 0 14c0 7.732 6.268 14 14 14s14-6.268 14-14C28 6.268 21.732 0 14 0zm6.293 10.293l-8.586 8.586c-.39.39-1.024.39-1.414 0l-4.293-4.293c-.39-.39-.39-1.024 0-1.414s1.024-.39 1.414 0l3.586 3.586 7.879-7.879c.39-.39 1.024-.39 1.414 0s.39 1.024 0 1.414z" fill="#878787" fillRule="nonzero"/>
              </svg>
              <span style={{ fontSize: '14px', color: '#878787' }}>Safe and Secure Payments. Easy returns. 100% Authentic products.</span>
           </div>
        </div>

      </div>
    </div>
  </>

  );
};

export default Checkout;