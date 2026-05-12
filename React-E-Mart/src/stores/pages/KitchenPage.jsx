import React, { useState } from 'react'
import { kitchenData } from '../data/kitchen'
import Navbar from '../components/Navbar'
import { Link } from 'react-router-dom'
import { FaHeart, FaRegHeart } from 'react-icons/fa'
import { useCart } from '../context/CartContext'

const KitchenPage = () => {

    const [selectedProduct, setSelectedProduct] = useState([])
    const { wishlistItems, addToWishlist, removeFromWishlist } = useCart()

    const companyHandler=(mango)=>{
            if(selectedProduct.includes(mango)){
                setSelectedProduct(selectedProduct.filter(item => item !== mango))
            }else{
                setSelectedProduct([...selectedProduct, mango]) 
            }
    }


    const filteredProduct = selectedProduct.length===0?
        kitchenData : kitchenData.filter((orange)=>selectedProduct.includes(orange.brand))

    const brands = [...new Set(kitchenData.map((item) => item.brand))];

return (
<>
<Navbar />
<div className="fullpage">
    
<div className="pro-selected">
    {brands.map((brand) => {
        return (
            <div className='pro-input' key={brand}>
                <label>
                    <input type="checkbox"
                        checked={selectedProduct.includes(brand)}
                        onChange={() => companyHandler(brand)}
                    />
                    {brand}
                </label>
            </div>
        )
    })}
</div>

<div className='pageSection'>
    {filteredProduct.map((item)=>{
        const isWishlisted = wishlistItems?.some((wItem) => wItem.id === item.id && wItem.type === 'kitchen');
        return(
            <div key={item.id}>

            <Link to={`/kitchen/${item.id}`}>
                <div className="pageImg">
                    <img src={item.image} alt="" />
                </div>
            </Link>
                <div className="proModel">
                    <div style={{ marginBottom: "5px" }}>{item.brand}, {item.model}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <span style={{ fontWeight: 'bold' }}>₹{item.price}</span>
                        <span 
                            onClick={() => (isWishlisted ? removeFromWishlist : addToWishlist)({ ...item, type: 'kitchen' })}
                            style={{ color: isWishlisted ? "red" : "gray", cursor: "pointer" }}
                        >
                            {isWishlisted ? <FaHeart /> : <FaRegHeart />}
                        </span>
                    </div>
                </div>
            </div>
        )
    })}

 </div>
</div>
</>
  )
}

export default KitchenPage