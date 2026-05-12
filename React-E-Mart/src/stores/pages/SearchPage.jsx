import React, { useState, useEffect } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { FaHeart, FaRegHeart } from 'react-icons/fa'
import { useCart } from '../context/CartContext'
import { mobileData } from '../data/mobiles'
import { computerData } from '../data/computers'
import { watchData } from '../data/watch'
import { menData } from '../data/men'
import { womanData } from '../data/woman'
import { furnitureData } from '../data/furniture'
import { acData } from '../data/ac'
import { kitchenData } from '../data/kitchen'
import { booksData } from '../data/books'
import { speakerData } from '../data/speaker'
import { tvData } from '../data/tv'
import { fridgeData } from '../data/fridge'

const SearchPage = () => {
    const [searchParams] = useSearchParams();
    const [filteredData, setFilteredData] = useState([]);
    const { wishlistItems, addToWishlist, removeFromWishlist } = useCart()
    
    useEffect(() => {
        const query = searchParams.get('query')?.toLowerCase();
        if (!query) {
            setFilteredData([]);
            return;
        }

        // Combine all data with a 'type' tag so we can link to the correct Single product page
        const allProducts = [
            ...mobileData.map(item => ({ ...item, type: 'mobiles' })),
            ...computerData.map(item => ({ ...item, type: 'computers' })),
            ...watchData.map(item => ({ ...item, type: 'watch' })),
            ...menData.map(item => ({ ...item, type: 'men' })),
            ...womanData.map(item => ({ ...item, type: 'woman' })),
            ...furnitureData.map(item => ({ ...item, type: 'furniture' })),
            ...acData.map(item => ({ ...item, type: 'ac' })),
            ...kitchenData.map(item => ({ ...item, type: 'kitchen' })),
            ...booksData.map(item => ({ ...item, type: 'books' })),
            ...speakerData.map(item => ({ ...item, type: 'speaker' })),
            ...tvData.map(item => ({ ...item, type: 'tv' })),
            ...fridgeData.map(item => ({ ...item, type: 'fridge' })),
        ];

        // Filter products based on search query matching any of their typical fields
        const results = allProducts.filter(item => {
            return (
                item.company?.toLowerCase().includes(query) ||
                item.brand?.toLowerCase().includes(query) ||
                item.model?.toLowerCase().includes(query) ||
                item.type?.toLowerCase().includes(query) ||
                item.category?.toLowerCase().includes(query) ||
                item.title?.toLowerCase().includes(query) ||
                item.author?.toLowerCase().includes(query)
            );
        });

        setFilteredData(results);
    }, [searchParams]);

    return (
        <>
            <Navbar />
            <div className="fullpage">
                    {filteredData.length === 0 ? (
                        <div className="empty-search">
                            <h2>No products found for "{searchParams.get('query')}"</h2>
                        </div>
                    ) : (
                        <div className='pageSection'>
                            {filteredData.map((item) => {
                                const isWishlisted = wishlistItems?.some((wItem) => wItem.id === item.id && wItem.type === item.type)
                                return (
                                    <div key={item.id + item.type}>
                                        <Link to={`/${item.type}/${item.id}`}>
                                            <div className="pageImg">
                                                <img src={item.image} alt="" style={{ maxWidth: '300px', height: 'auto' }} />
                                            </div>
                                        </Link>
                                        <div className="proModel">
                                            <div style={{ marginBottom: "5px" }}>{item.company || item.brand || item.title || item.category}, {item.model || item.author}</div>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                                <span style={{ fontWeight: 'bold' }}>₹{item.price}</span>
                                                <span 
                                                    onClick={() => isWishlisted ? removeFromWishlist(item) : addToWishlist(item)}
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
                    )}
            </div>
        </>
    )
}
export default SearchPage;