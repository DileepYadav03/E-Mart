import React from 'react'
import { useCart } from './context/CartContext'
import Navbar from './components/Navbar';

const wishlistStyles = {
    color: 'black',
}

const UserWishlist = () => {
    const { wishlistItems, removeFromWishlist, addToCart } = useCart()

    return (
        <>
            <Navbar />
            <div>
                <h2 className='y-cart' style={wishlistStyles}>Your Wishlist</h2>
                {wishlistItems?.length === 0 ?
                    (<p className='empty'>Your Wishlist is Empty</p>) :
                    <div>
                        {wishlistItems?.map((item) => {
                            return (
                                <div className='cart-section' key={`${item.id}-${item.image}`}>
                                    <div className="cart-img">
                                        <img src={item.image} alt="" />
                                    </div>
                                    <div className="cart-details">
                                        <h3>{item.company || item.brand}</h3>
                                        <h2>₹{item.price}</h2>
                                        <h3>{item.model}</h3>
                                    </div>
                                    <div className="cart-actions" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '10px' }}>
                                        <button className='addBtn' style={{ padding: '8px 16px', backgroundColor: '#fb641b', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold', width: '100%', fontSize: '14px', marginTop: '5px' }} onClick={() => {
                                            addToCart(item);
                                            removeFromWishlist(item);
                                        }}>Add to Cart</button>
                                        <button className='removeBtn' onClick={() => removeFromWishlist(item)}>Remove</button>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                }
            </div>
        </>
    )
}

export default UserWishlist