import React from "react";
import { speakerData } from "../data/speaker";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";

import { useCart } from "../context/CartContext";

const SpeakerSingle = () => {
  const { id } = useParams();

  const {addToCart, cartItems} = useCart()

  const product = speakerData.find((item) => String(item.id) === id);

  return (
    <>
      <Navbar />
      <div className="ind-section">
        <div className="ind-image">
          <img src={product.image?.startsWith('http') || product.image?.startsWith('/') ? product.image : `/${product.image}`} alt="" />
        </div>
        <div className="ind-details space" style={{ color: 'black' }}>
          <div className="ind-company">
            <h2>{product.brand}</h2>
          </div>
          <div className="ind-model space">
            <h3>{product.model}</h3>
          </div>
          <div className="ind-price space">
            <h2>₹{parseFloat(product.price).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</h2>
          </div>
          <div className="ind-desc space">
            <p>{product.description}</p>
          </div>
          <button onClick={()=>addToCart(product)}>Add to Cart</button>
        </div>
      </div>
    </>
  );
};

export default SpeakerSingle;
