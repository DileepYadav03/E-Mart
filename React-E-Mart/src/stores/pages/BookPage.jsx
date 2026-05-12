import React, { useState } from 'react'
import { booksData } from '../data/books'
import Navbar from '../components/Navbar'
import { Link } from 'react-router-dom'
import { FaHeart, FaRegHeart } from 'react-icons/fa'
import { useCart } from '../context/CartContext'

const BookPage = () => {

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
        booksData : booksData.filter((orange)=>selectedProduct.includes(orange.category))

     const categories = [...new Set(booksData.map(item => item.category))]
return (
<>
<Navbar />
<div className="fullpage">
    
<div className="pro-selected">
{categories.map((category)=>(
  <div className='pro-input' key={category}>
    <label>
      <input
        type="checkbox"
        checked={selectedProduct.includes(category)}
        onChange={()=>companyHandler(category)}
      />
      {category}
    </label>
  </div>
))}

</div>

<div className='pageSection'>
    {filteredProduct.map((item)=>{
        const isWishlisted = wishlistItems?.some((wItem) => wItem.id === item.id && wItem.type === 'books');
        return(
            <div key={item.id}>

            <Link to={`/books/${item.id}`}>
                <div className="pageImg">
                    <img src={item.image} alt="" />
                </div>
            </Link>
                <div className="proModel">
                    <div style={{ marginBottom: "5px" }}>{item.category}, {item.author}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <span style={{ fontWeight: 'bold' }}>₹{item.price}</span>
                        <span 
                            onClick={() => (isWishlisted ? removeFromWishlist : addToWishlist)({ ...item, type: 'books' })}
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

export default BookPage