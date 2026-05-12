import React, { useState } from 'react'
import { furnitureData } from '../data/furniture'
import Navbar from '../components/Navbar'
import { Link } from 'react-router-dom'
import { FaHeart, FaRegHeart } from 'react-icons/fa'
import { useCart } from '../context/CartContext'

const FurniturePage = () => {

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
        furnitureData : furnitureData.filter((orange)=>selectedProduct.includes(orange.brand))

    const brands = [...new Set(furnitureData.map((item) => item.brand))];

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
        const isWishlisted = wishlistItems?.some((wItem) => wItem.id === item.id && wItem.type === 'furniture');
        return(
            <div key={item.id}>

            <Link to={`/furniture/${item.id}`}>
                <div className="pageImg">
                    <img src={item.image} alt="" />
                </div>
            </Link>
                <div className="proModel">
                    <div style={{ marginBottom: "5px" }}>{item.brand}, {item.model}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <span style={{ fontWeight: 'bold' }}>₹{item.price}</span>
                        <span 
                            onClick={() => (isWishlisted ? removeFromWishlist : addToWishlist)({ ...item, type: 'furniture' })}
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

export default FurniturePage