import React, { useState } from 'react'
import { computerData } from '../data/computers'
import Navbar from '../components/Navbar'
import { Link } from 'react-router-dom'
import { FaHeart, FaRegHeart } from 'react-icons/fa'
import { useCart } from '../context/CartContext'

const CompPage = () => {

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
        computerData : computerData.filter((orange)=>selectedProduct.includes(orange.company))

    const companies = [...new Set(computerData.map((item) => item.company))];

return (
<>
<Navbar />
<div className="fullpage">
    
<div className="pro-selected">
    {companies.map((company) => {
        return (
            <div className='pro-input' key={company}>
                <label>
                    <input type="checkbox"
                        checked={selectedProduct.includes(company)}
                        onChange={() => companyHandler(company)}
                    />
                    {company}
                </label>
            </div>
        )
    })}
</div>

<div className='pageSection'>
    {filteredProduct.map((item)=>{
        const isWishlisted = wishlistItems?.some((wItem) => wItem.id === item.id && wItem.type === 'computers');
        return(
            <div key={item.id}>

            <Link to={`/computers/${item.id}`}>
                <div className="pageImg">
                    <img src={item.image} alt="" />
                </div>
            </Link>
                <div className="proModel">
                    <div style={{ marginBottom: "5px" }}>{item.company}, {item.model}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <span style={{ fontWeight: 'bold' }}>₹{item.price}</span>
                        <span 
                            onClick={() => (isWishlisted ? removeFromWishlist : addToWishlist)({ ...item, type: 'computers' })}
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

export default CompPage